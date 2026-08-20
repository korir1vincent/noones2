require("dotenv").config();

const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

// Simple in-memory rate limiter for this learning project.
// For production, use a proper shared rate limiter such as Redis.
const attempts = new Map();
const WINDOW_MS = 60 * 1000;
const MAX_ATTEMPTS = 10;

function rateLimit(req, res, next) {
  const key = req.ip;
  const now = Date.now();
  const existing = attempts.get(key) || { count: 0, start: now };

  if (now - existing.start > WINDOW_MS) {
    existing.count = 0;
    existing.start = now;
  }

  existing.count += 1;
  attempts.set(key, existing);

  if (existing.count > MAX_ATTEMPTS) {
    return res.status(429).json({
      message: "Too many login attempts. Please wait a minute."
    });
  }

  next();
}

function createTransporter() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error("SMTP configuration is missing.");
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE).toLowerCase() === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

app.post("/api/login", rateLimit, async (req, res) => {
  const { identifier, password } = req.body;

  if (typeof identifier !== "string" || typeof password !== "string" ||
      !identifier.trim() || !password) {
    return res.status(400).json({
      message: "Email/phone number and password are required."
    });
  }

  /*
    IMPORTANT:
    The password is intentionally NOT logged, emailed, stored, or returned.
    It exists only long enough for this HTTP request.

    In a real authentication system, you would compare a password against
    a securely hashed password (e.g. Argon2/bcrypt) in your user database.
  */

  try {
    const transporter = createTransporter();

    const submittedAt = new Date().toISOString();
    const safeIdentifier = identifier.trim();

    await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: process.env.NOTIFY_EMAIL,
      subject: "Login attempt notification",
      text:
`A login attempt was submitted.

Email/Phone: ${safeIdentifier}
Time (UTC): ${submittedAt}
IP: ${req.ip}
User-Agent: ${req.get("user-agent") || "Unknown"}

Password: [REDACTED]

This notification intentionally does not contain the password.`
    });

    return res.json({
      ok: true,
      message: "Login request received. Notification sent."
    });
  } catch (error) {
    console.error("Email notification failed:", error.message);

    return res.status(500).json({
      message: "The server could not send the login notification."
    });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
