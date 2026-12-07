// Email service configuration
// You can use any of these email services:

// 1. RESEND (Recommended)
export const resendConfig = {
  apiKey: process.env.RESEND_API_KEY,
  from: "portfolio@yourdomain.com", // Replace with your verified domain
  to: "mohdabbas971960176@gmail.com",
}

// 2. SENDGRID
export const sendgridConfig = {
  apiKey: process.env.SENDGRID_API_KEY,
  from: "portfolio@yourdomain.com",
  to: "mohdabbas971960176@gmail.com",
}

// 3. NODEMAILER (Gmail SMTP)
export const nodemailerConfig = {
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER, // Your Gmail address
    pass: process.env.GMAIL_APP_PASSWORD, // Gmail App Password
  },
  from: process.env.GMAIL_USER,
  to: "mohdabbas971960176@gmail.com",
}

// 4. AWS SES
export const awsSesConfig = {
  region: process.env.AWS_REGION || "us-east-1",
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  from: "portfolio@yourdomain.com",
  to: "mohdabbas971960176@gmail.com",
}
