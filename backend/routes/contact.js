import express from 'express';
import nodemailer from 'nodemailer';

const router = express.Router();

// @route   POST /api/contact
// @desc    Process contact form message & dispatch email
router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      status: 'error',
      message: 'Please provide name, email, and message content.'
    });
  }

  try {
    // Configure Nodemailer Transporter
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER || '',
        pass: process.env.EMAIL_PASS || '',
      },
    });

    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: process.env.EMAIL_USER || 'mohit@example.com',
      subject: subject ? `Portfolio Inquiry: ${subject}` : `New Portfolio Inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    };

    // If email credentials configured, send real email; else mock success for development
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail(mailOptions);
    }

    res.status(200).json({
      status: 'success',
      message: 'Thank you! Your message has been sent successfully.'
    });
  } catch (error) {
    console.error('Contact email error:', error.message);
    res.status(500).json({
      status: 'error',
      message: 'Server error while sending message. Please try again later.'
    });
  }
});

export default router;
