import nodemailer from 'nodemailer';

interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Create transporter with your email provider settings
function createTransporter(): nodemailer.Transporter | null {
  const emailHost = process.env.EMAIL_HOST;
  const emailPort = process.env.EMAIL_PORT ? parseInt(process.env.EMAIL_PORT) : 587;
  const emailUser = process.env.EMAIL_USER;
  const emailPassword = process.env.EMAIL_PASSWORD;
  const emailSecure = process.env.EMAIL_SECURE === 'true';

  if (!emailHost || !emailUser || !emailPassword) {
    console.log('Email configuration missing. Required: EMAIL_HOST, EMAIL_USER, EMAIL_PASSWORD');
    return null;
  }

  const config: EmailConfig = {
    host: emailHost,
    port: emailPort,
    secure: emailSecure, // true for 465, false for other ports
    auth: {
      user: emailUser,
      pass: emailPassword,
    },
  };

  return nodemailer.createTransporter(config);
}

export async function sendContactEmail(data: ContactFormData, recipientEmail: string): Promise<boolean> {
  const transporter = createTransporter();
  
  if (!transporter) {
    console.log('Email transporter not configured');
    return false;
  }

  try {
    const mailOptions = {
      from: process.env.EMAIL_USER, // sender address
      to: recipientEmail, // your email address
      subject: `Tesla Rental Contact: ${data.subject}`,
      text: `
New contact form submission from Tesla rental website:

Name: ${data.name}
Email: ${data.email}
Subject: ${data.subject}

Message:
${data.message}

---
This message was sent from the contact form on teslak.eu
      `,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>From:</strong> Tesla Rental Website (teslak.eu)</p>
        
        <h3>Contact Details:</h3>
        <ul>
          <li><strong>Name:</strong> ${data.name}</li>
          <li><strong>Email:</strong> ${data.email}</li>
          <li><strong>Subject:</strong> ${data.subject}</li>
        </ul>
        
        <h3>Message:</h3>
        <div style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #000; margin: 10px 0;">
          ${data.message.replace(/\n/g, '<br>')}
        </div>
        
        <hr>
        <p style="color: #666; font-size: 12px;">
          This message was sent from the contact form on <a href="https://teslak.eu">teslak.eu</a>
        </p>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Contact email sent successfully:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending contact email:', error);
    return false;
  }
}

// Common SMTP configurations for popular email providers
export const EMAIL_PROVIDERS = {
  gmail: {
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    note: 'Use App Password instead of regular password'
  },
  outlook: {
    host: 'smtp-mail.outlook.com',
    port: 587,
    secure: false,
    note: 'Works with Outlook.com and Hotmail'
  },
  yahoo: {
    host: 'smtp.mail.yahoo.com',
    port: 587,
    secure: false,
    note: 'Requires App Password'
  },
  custom: {
    note: 'Use your hosting provider SMTP settings'
  }
};