# Faithandlifetech Web Application

Official web platform for Faithandlifetech, built with React, Vite, and Vercel Serverless Functions.

---

## Email Integration Architecture (Nodemailer + Vercel Serverless Functions)

The website features an automated, secure serverless email dispatch system for:
1. **Contact Page Form**: Dispatches to `POST /api/send-contact` with subject `New Contact Form Submission – Faithandlifetech`.
2. **Request a Consultation Page Form**: Dispatches to `POST /api/send-consultation` with subject `New Consultation Request – Faithandlifetech`.

### Security Architecture
- Credentials are **never** exposed to client-side bundles or browser JavaScript.
- No `VITE_` prefix is used for sensitive credentials.
- All SMTP authentication is handled on the server side via Vercel Serverless Functions (`/api/send-contact.js` and `/api/send-consultation.js`).
- Sender email: `info@faithandlifetech.com`
- Receiver email: `sampleemailengineer01@gmail.com`
- The user's submitted email address is used solely as the `Reply-To` header after server-side validation.

---

## Environment Variables Configuration

Create a `.env` file in the project root based on `.env.example`:

```env
GMAIL_USER=info@faithandlifetech.com
GMAIL_APP_PASSWORD=your_16_character_gmail_app_password_here
MAIL_RECEIVER=sampleemailengineer01@gmail.com
```

> **Note:** `.env` is ignored by Git in `.gitignore` to prevent secret leakage. Never commit `.env` to GitHub.

### How to Generate a Gmail App Password
1. Log in to the Google Account for `info@faithandlifetech.com`.
2. Navigate to **Google Account Settings → Security**.
3. Ensure **2-Step Verification** is enabled.
4. Under "How you sign in to Google", select **App passwords** (or search for "App passwords" in the settings search bar).
5. Name the app password (e.g. `Faithandlifetech Web Vercel`) and click **Create**.
6. Copy the generated 16-character password and paste it as `GMAIL_APP_PASSWORD` in your `.env` file (without spaces).

---

## Vercel Deployment Instructions

When deploying this project to Vercel, the local `.env` file is **not** automatically transferred (as it is excluded by `.gitignore`).

You must configure the environment variables manually in the Vercel Dashboard:

1. Open your project in the [Vercel Dashboard](https://vercel.com/dashboard).
2. Go to **Settings → Environment Variables**.
3. Add the following three variables for `Production`, `Preview`, and `Development`:

| Variable Name | Value | Description |
| :--- | :--- | :--- |
| `GMAIL_USER` | `info@faithandlifetech.com` | Authenticated Gmail SMTP user |
| `GMAIL_APP_PASSWORD` | `your_16_character_app_password` | Google 16-character App Password |
| `MAIL_RECEIVER` | `sampleemailengineer01@gmail.com` | Notification inbox for submissions |

4. Trigger a redeployment in Vercel to activate the new environment variables.

---

## Local Development & Testing

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Start the local development server:
   ```bash
   pnpm dev
   ```

3. Build for production:
   ```bash
   pnpm run build
   ```
