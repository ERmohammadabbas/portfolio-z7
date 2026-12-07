# Email Setup Guide

## Quick Setup Options

### Option 1: Resend (Recommended - Easiest)
1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Add to `.env.local`: `RESEND_API_KEY=your_key_here`
4. Verify your domain or use their test domain

### Option 2: Gmail SMTP (Free)
1. Enable 2-factor authentication on your Gmail
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
3. Add to `.env.local`:
   \`\`\`
   GMAIL_USER=your_gmail@gmail.com
   GMAIL_APP_PASSWORD=your_16_digit_app_password
   \`\`\`

### Option 3: SendGrid
1. Sign up at [sendgrid.com](https://sendgrid.com)
2. Create API key
3. Add to `.env.local`: `SENDGRID_API_KEY=your_key_here`

## Implementation

Update `app/actions/contact.ts` with your chosen service:

\`\`\`typescript
// For Resend
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: 'portfolio@yourdomain.com',
  to: 'mohdabbas971960176@gmail.com',
  subject: `New Contact Form Submission from ${name}`,
  html: emailContent.replace(/\n/g, '<br>')
});
\`\`\`

## Testing
1. Fill out the contact form
2. Check your email: mohdabbas971960176@gmail.com
3. Verify all form data is received correctly

## Security Notes
- Never commit `.env.local` to version control
- Use environment variables for all sensitive data
- Consider rate limiting for production
- Add CAPTCHA for spam protection
