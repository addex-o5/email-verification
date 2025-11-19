# Email Verification Login System

A simple email verification system that verifies users via link or code before allowing login.

## Features

- User registration with email verification
- Login with email verification requirement
- Verification via 6-digit code or clickable link
- Resend verification code functionality
- JWT-based authentication

## Setup Instructions

### 1. Clone and Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=YOUR_GITHUB_REPO_URL)

### 2. Environment Variables

Set these environment variables in Vercel:

- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Random secret for JWT tokens
- `SMTP_HOST`: SMTP server host (e.g., smtp.gmail.com)
- `SMTP_PORT`: SMTP port (e.g., 587)
- `SMTP_USER`: Your email address
- `SMTP_PASS`: Your email app password
- `SMTP_FROM`: Sender email address
- `BASE_URL`: Your Vercel app URL

### 3. MongoDB Setup

Use MongoDB Atlas (cloud) or any MongoDB provider.

### 4. Email Setup

For Gmail:
- Enable 2-factor authentication
- Generate an App Password
- Use that password for `SMTP_PASS`

## Local Development

```bash
# Install Vercel CLI
npm install -g vercel

# Link your project
vercel link

# Pull environment variables
vercel env pull

# Run development server
vercel dev