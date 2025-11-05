# Creative Calling Server

Secure backend server for handling prayer requests with privacy and security protections.

## 🔒 Security Features

- **Rate Limiting**: Prevents spam (10 requests per 15 minutes per IP)
- **Input Validation**: Sanitizes all form data
- **CORS Protection**: Only allows requests from your frontend
- **Helmet Security**: Adds security headers
- **Honeypot Protection**: Detects spam bots
- **No Data Storage**: Prayer requests are only emailed, not stored

## 📧 Email Setup

1. **Copy environment file:**
   ```bash
   cp .env.example .env
   ```

2. **Configure your email in `.env`:**
   ```
   EMAIL_USER=your.email@gmail.com
   EMAIL_PASS=your_app_specific_password
   EMAIL_TO=your.email@gmail.com
   ```

3. **For Gmail Users:**
   - Enable 2-factor authentication
   - Generate an "App Specific Password"
   - Use that password in EMAIL_PASS

## 🚀 Installation & Setup

1. **Install dependencies:**
   ```bash
   cd server
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your email settings
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Production start:**
   ```bash
   npm start
   ```

## 🛡️ Privacy & Security

- **No Database**: Prayer requests are not stored anywhere
- **Email Only**: Requests are immediately sent to your email
- **Rate Limited**: Prevents abuse and spam
- **Input Sanitized**: All text is cleaned and validated
- **HTTPS Ready**: Secure for production deployment

## 🔧 Configuration Options

### Rate Limiting
```env
RATE_LIMIT_MAX=10        # Max requests per window
RATE_LIMIT_WINDOW=15     # Window in minutes
```

### CORS Settings
```env
CORS_ORIGIN=http://localhost:5177  # Your frontend URL
```

## 📊 API Endpoints

### POST `/api/prayer`
Submits a prayer request

**Body:**
```json
{
  "name": "Optional name",
  "email": "optional@email.com", 
  "request": "Prayer request text",
  "type": "Optional category"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Prayer request received successfully"
}
```

### GET `/health`
Health check endpoint

## 🌐 Production Deployment

1. **Set NODE_ENV=production**
2. **Use HTTPS in production**
3. **Update CORS_ORIGIN to your domain**
4. **Consider using a service like SendGrid for email**

## 📧 Email Service Options

### Gmail (Recommended for testing)
- Free and easy to set up
- Use App Specific Password
- Good for personal use

### SendGrid (Recommended for production)
- Reliable delivery
- Better for high volume
- Professional email handling

### Outlook/Office 365
- Good alternative to Gmail
- Works with personal and business accounts