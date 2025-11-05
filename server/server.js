const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const slowDown = require('express-slow-down');
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// CORS Configuration
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5177',
  credentials: true,
  optionsSuccessStatus: 200
}));

// Body Parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate Limiting - Protect against spam/abuse
const limiter = rateLimit({
  windowMs: (process.env.RATE_LIMIT_WINDOW || 15) * 60 * 1000, // 15 minutes default
  max: process.env.RATE_LIMIT_MAX || 10, // limit each IP to 10 requests per windowMs
  message: {
    error: 'Too many prayer requests from this IP, please try again later.',
    retryAfter: '15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Speed Limiting - Slow down repeat requests
const speedLimiter = slowDown({
  windowMs: 15 * 60 * 1000, // 15 minutes
  delayAfter: 2, // allow 2 requests per 15 minutes at full speed
  delayMs: () => 500, // slow down subsequent requests by 500ms per request
  validate: { delayMs: false }, // disable warning message
});

// Email Configuration
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify email configuration on startup
transporter.verify((error, success) => {
  if (error) {
    console.log('❌ Email configuration error:', error.message);
    console.log('📧 Please check your .env email settings');
  } else {
    console.log('✅ Email server ready');
  }
});

// Input Validation Rules
const prayerRequestValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .escape()
    .withMessage('Name must be between 1 and 100 characters'),
  
  body('email')
    .optional()
    .trim()
    .isEmail()
    .normalizeEmail()
    .isLength({ max: 254 })
    .withMessage('Please provide a valid email address'),
  
  body('request')
    .trim()
    .notEmpty()
    .isLength({ min: 10, max: 2000 })
    .escape()
    .withMessage('Prayer request must be between 10 and 2000 characters'),
  
  body('type')
    .optional()
    .trim()
    .isIn(['Healing', 'Guidance', 'Relationship', 'Provision', 'Spiritual', 'Other'])
    .withMessage('Invalid prayer request type'),
  
  // Honeypot field - should be empty
  body('website')
    .isEmpty()
    .withMessage('Spam detected'),
];

// Story Submission Validation Rules
const storyValidation = [
  body('author')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .escape()
    .withMessage('Author name must be between 1 and 100 characters'),
  
  body('title')
    .trim()
    .notEmpty()
    .isLength({ min: 5, max: 200 })
    .escape()
    .withMessage('Title must be between 5 and 200 characters'),
  
  body('body')
    .trim()
    .notEmpty()
    .isLength({ min: 50, max: 5000 })
    .escape()
    .withMessage('Story must be between 50 and 5000 characters'),
  
  body('scripture')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .escape()
    .withMessage('Scripture reference must be under 100 characters'),
  
  // Honeypot field - should be empty
  body('website')
    .isEmpty()
    .withMessage('Spam detected'),
];

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'Creative Calling Prayer API' 
  });
});

// Prayer Request Endpoint
app.post('/api/prayer', 
  limiter, 
  speedLimiter, 
  prayerRequestValidation, 
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { name, email, request, type } = req.body;
      
      // Additional spam protection
      if (req.body.website) {
        return res.status(400).json({
          success: false,
          message: 'Invalid submission detected'
        });
      }

      // Prepare email content
      const emailSubject = `🙏 New Prayer Request - Creative Calling`;
      const emailBody = `
        <h2>New Prayer Request Received</h2>
        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
          <p><strong>Name:</strong> ${name || 'Anonymous'}</p>
          <p><strong>Email:</strong> ${email || 'Not provided'}</p>
          <p><strong>Type:</strong> ${type || 'Not specified'}</p>
        </div>
        
        <h3>Prayer Request:</h3>
        <div style="background: white; padding: 15px; border-left: 4px solid #8aa7a1; margin: 10px 0;">
          <p style="white-space: pre-wrap; line-height: 1.6;">${request}</p>
        </div>
        
        <hr style="margin: 30px 0;">
        <p style="color: #666; font-size: 12px;">
          This prayer request was submitted through the Creative Calling website.
          Please respond with care and confidentiality.
        </p>
      `;

      // Send email
      const mailOptions = {
        from: process.env.EMAIL_FROM,
        to: process.env.EMAIL_TO,
        subject: emailSubject,
        html: emailBody,
        replyTo: email || process.env.EMAIL_FROM,
      };

      await transporter.sendMail(mailOptions);

      // Log success (without sensitive data)
      console.log(`✅ Prayer request sent successfully at ${new Date().toISOString()}`);

      // Send success response
      res.status(200).json({
        success: true,
        message: 'Prayer request received successfully. You will be in our prayers.'
      });

    } catch (error) {
      console.error('❌ Prayer request error:', error.message);
      
      res.status(500).json({
        success: false,
        message: 'Unable to process your prayer request at this time. Please try again later.'
      });
    }
  }
);

// Story Submission Endpoint
app.post('/api/story', 
  limiter, 
  speedLimiter, 
  storyValidation, 
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { author, title, body, scripture } = req.body;
      
      // Additional spam protection
      if (req.body.website) {
        return res.status(400).json({
          success: false,
          message: 'Invalid submission detected'
        });
      }

      // Prepare email content for story review
      const emailSubject = `📖 New Story Submission - Creative Calling`;
      const emailBody = `
        <h2>New Story Submission for Review</h2>
        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Submission Date:</strong> ${new Date().toLocaleString()}</p>
          <p><strong>Author:</strong> ${author || 'Anonymous'}</p>
          <p><strong>Title:</strong> ${title}</p>
          ${scripture ? `<p><strong>Scripture Reference:</strong> ${scripture}</p>` : ''}
        </div>
        
        <h3>Story Content:</h3>
        <div style="background: white; padding: 15px; border-left: 4px solid #8aa7a1; margin: 10px 0;">
          <p style="white-space: pre-wrap; line-height: 1.6;">${body}</p>
        </div>
        
        <div style="background: #fff3cd; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #ffc107;">
          <h4 style="margin-top: 0; color: #856404;">Review Guidelines:</h4>
          <ul style="color: #856404; margin-bottom: 0;">
            <li>Check for biblical accuracy and appropriate content</li>
            <li>Verify story aligns with Christian values</li>
            <li>Edit for clarity and length if needed</li>
            <li>Add to StoryViewer.jsx component once approved</li>
          </ul>
        </div>
        
        <hr style="margin: 30px 0;">
        <p style="color: #666; font-size: 12px;">
          This story was submitted through the Creative Calling website and requires review before publication.
        </p>
        
        <div style="background: #e8f4f3; padding: 15px; border-radius: 5px; margin-top: 20px;">
          <p style="margin: 0; font-style: italic; color: #555; text-align: center;">
            "Let the redeemed of the Lord tell their story—those he redeemed from the lands of the enemy." - Psalm 107:2
          </p>
        </div>
      `;

      // Send email notification
      const mailOptions = {
        from: process.env.EMAIL_FROM,
        to: process.env.EMAIL_TO,
        subject: emailSubject,
        html: emailBody,
      };

      await transporter.sendMail(mailOptions);

      // Log success (without sensitive data)
      console.log(`✅ Story submission sent for review at ${new Date().toISOString()}`);

      // Send success response
      res.status(200).json({
        success: true,
        message: 'Story submitted successfully for review. It will be published after approval.'
      });

    } catch (error) {
      console.error('❌ Story submission error:', error.message);
      
      res.status(500).json({
        success: false,
        message: 'Unable to process your story submission at this time. Please try again later.'
      });
    }
  }
);

// 404 Handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error('Server Error:', err.message);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Creative Calling server running on port ${PORT}`);
  console.log(`🌐 CORS enabled for: ${process.env.CORS_ORIGIN || 'http://localhost:5177'}`);
  console.log(`🛡️  Security features enabled`);
  console.log(`⏰ Rate limit: ${process.env.RATE_LIMIT_MAX || 10} requests per ${process.env.RATE_LIMIT_WINDOW || 15} minutes`);
});

module.exports = app;