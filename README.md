# NoOnes Login — Node.js/Express Email Notification Demo

This project is an educational implementation of the login UI from the screenshot.

## Important security behavior

When the form is submitted:

- The email/phone identifier is sent to the Express backend.
- The password is sent over HTTPS in a real deployment, but is **never emailed, logged, stored, or returned** by this project.
- The backend sends an email notification containing the identifier and login metadata.
- The password is cleared from the browser after the request.
- A basic rate limiter protects the endpoint.

This is intentionally not a credential-collection system.

## 1. Install Node.js

Check:

```bash
node -v
npm -v
```

## 2. Install dependencies

Inside this folder:

```bash
npm install
```

## 3. Configure email

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Then replace the SMTP values with credentials from an SMTP provider you control.

Do NOT commit `.env` to Git.

## 4. Start the server

```bash
npm start
```

Then open:

http://localhost:3000

## 5. Test

Enter a test email/phone and any test password.

The backend will send a notification containing:

- Email/phone
- Time
- IP address
- User-Agent

The email will explicitly show:

`Password: [REDACTED]`

## Production authentication

For a real application, do not treat this notification endpoint as authentication.

A production system should have:

Browser -> HTTPS -> Express -> User database

Passwords should be hashed with a password hashing algorithm such as Argon2id or bcrypt. The application should compare the submitted password with the stored hash and then issue a secure session or token.

Never email users' passwords.
