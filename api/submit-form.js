/* eslint-env node */
import nodemailer from 'nodemailer';

// Required environment variables (set them in Vercel → Project → Settings → Environment Variables):
//   RECAPTCHA_SECRET_KEY  reCAPTCHA v3 secret key
//   GMAIL_USER            Gmail address the email is sent from
//   GMAIL_APP_PASSWORD    16-character Google App Password for GMAIL_USER
// Optional:
//   CONTACT_TO_EMAIL      where messages are delivered (defaults to GMAIL_USER)

const MIN_RECAPTCHA_SCORE = 0.5;

async function verifyRecaptcha(token) {
    if (!token) return false;
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ secret: process.env.RECAPTCHA_SECRET_KEY, response: token }),
    });
    const data = await response.json();
    return data.success && data.action === 'contact_form' && data.score >= MIN_RECAPTCHA_SCORE;
}

function isNonEmptyString(value, maxLength) {
    return typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength;
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).send('Method Not Allowed');
    }

    const { name, email, subject, message, recaptchaToken } = req.body ?? {};

    if (
        !isNonEmptyString(name, 200) ||
        !isNonEmptyString(email, 320) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !isNonEmptyString(subject, 300) ||
        !isNonEmptyString(message, 10000)
    ) {
        return res.status(400).send('Invalid form data');
    }

    try {
        if (!(await verifyRecaptcha(recaptchaToken))) {
            return res.status(400).send('reCAPTCHA verification failed');
        }

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
        });

        await transporter.sendMail({
            from: `"apikounis.com contact form" <${process.env.GMAIL_USER}>`,
            to: process.env.CONTACT_TO_EMAIL || process.env.GMAIL_USER,
            replyTo: { name, address: email },
            subject: `[apikounis.com] ${subject}`,
            text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        });

        return res.status(200).send('Email sent successfully');
    } catch (error) {
        console.error('Contact form error:', error);
        return res.status(500).send('Error sending email');
    }
}
