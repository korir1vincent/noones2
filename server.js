// require("dotenv").config();

// const express = require("express");
// const nodemailer = require("nodemailer");
// const path = require("path");

// const app = express();
// const PORT = process.env.PORT || 3000;

// app.use(express.json({ limit: "10kb" }));
// app.use(express.static(path.join(__dirname, "public")));

// // Simple in-memory rate limiter for this learning project.
// // For production, use a proper shared rate limiter such as Redis.
// const attempts = new Map();
// const WINDOW_MS = 60 * 1000;
// const MAX_ATTEMPTS = 10;

// function rateLimit(req, res, next) {
//   const key = req.ip;
//   const now = Date.now();
//   const existing = attempts.get(key) || { count: 0, start: now };

//   if (now - existing.start > WINDOW_MS) {
//     existing.count = 0;
//     existing.start = now;
//   }

//   existing.count += 1;
//   attempts.set(key, existing);

//   if (existing.count > MAX_ATTEMPTS) {
//     return res.status(429).json({
//       message: "Too many login attempts. Please wait a minute."
//     });
//   }

//   next();
// }

// function createTransporter() {
//   if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
//     throw new Error("SMTP configuration is missing.");
//   }

//   return nodemailer.createTransport({
//     host: process.env.SMTP_HOST,
//     port: Number(process.env.SMTP_PORT || 587),
//     secure: String(process.env.SMTP_SECURE).toLowerCase() === "true",
//     auth: {
//       user: process.env.SMTP_USER,
//       pass: process.env.SMTP_PASS
//     }
//   });
// }

// app.post("/api/login", rateLimit, async (req, res) => {
//   const { identifier, password } = req.body;

//   if (typeof identifier !== "string" || typeof password !== "string" ||
//       !identifier.trim() || !password) {
//     return res.status(400).json({
//       message: "Email/phone number and password are required."
//     });
//   }

//   /*
//     IMPORTANT:
//     The password is intentionally NOT logged, emailed, stored, or returned.
//     It exists only long enough for this HTTP request.

//     In a real authentication system, you would compare a password against
//     a securely hashed password (e.g. Argon2/bcrypt) in your user database.
//   */

//   try {
//     const transporter = createTransporter();

//     const submittedAt = new Date().toISOString();
//     const safeIdentifier = identifier.trim();

//     await transporter.sendMail({
//       from: process.env.MAIL_FROM || process.env.SMTP_USER,
//       to: process.env.NOTIFY_EMAIL,
//       subject: "Login attempt notification",
//       text:
// `A login attempt was submitted.

// Email/Phone: ${safeIdentifier}
// Time (UTC): ${submittedAt}
// IP: ${req.ip}
// User-Agent: ${req.get("user-agent") || "Unknown"}

// Password: [REDACTED]

// This notification intentionally does not contain the password.`
//     });

//     return res.json({
//       ok: true,
//       message: "Login request received. Notification sent."
//     });
//   } catch (error) {
//     console.error("Email notification failed:", error.message);

//     return res.status(500).json({
//       message: "The server could not send the login notification."
//     });
//   }
// });

// app.get("/api/health", (req, res) => {
//   res.json({ ok: true });
// });

// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });



require("dotenv").config();

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ],
  })
);

app.use(express.json());

// Serve the old Public directory if needed
app.use(express.static(path.join(__dirname, "Public")));

// -----------------------------
// Email transporter
// -----------------------------

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});

// -----------------------------
// Login attempt notification
// -----------------------------

app.post("/api/login", async (req, res) => {
  try {
    const { identifier } = req.body;

    if (!identifier || !identifier.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email/Phone number is required.",
      });
    }

    // IMPORTANT:
    // The password is intentionally NOT accepted from the request.
    // This endpoint only records a non-sensitive login attempt.

    const loginTime = new Date().toLocaleString("en-KE", {
      timeZone: "Africa/Nairobi",
    });

    const ip =
      req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
      req.socket.remoteAddress ||
      "Unknown";

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.NOTIFICATION_EMAIL,
      subject: "New NoOnes Login Attempt",
      text: `
New login attempt

Email/Phone: ${identifier}

Time: ${loginTime}

IP Address: ${ip}

Password: [REDACTED]
      `,
      html: `
        <h2>New Login Attempt</h2>

        <p><strong>Email/Phone:</strong> ${escapeHtml(identifier)}</p>

        <p><strong>Time:</strong> ${escapeHtml(loginTime)}</p>

        <p><strong>IP Address:</strong> ${escapeHtml(ip)}</p>

        <p><strong>Password:</strong> [REDACTED]</p>

        <hr>

        <p>
          This notification intentionally does not contain the user's password.
        </p>
      `,
    });

    return res.json({
      success: true,
      message: "Login attempt notification sent.",
    });
  } catch (error) {
    console.error("Login notification error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process login attempt.",
    });
  }
});

// Basic HTML escaping for email content
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});