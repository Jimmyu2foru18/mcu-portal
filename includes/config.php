<?php
// Database configuration
define('DB_HOST', 'localhost');
define('DB_NAME', 'university_portal');
define('DB_USER', 'root');
define('DB_PASS', '');

// Application configuration
define('SITE_URL', 'http://localhost/university-portal/');
define('SESSION_TIMEOUT', 1800); // 30 minutes

// Email configuration (for password reset)
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_USER', 'your-email@gmail.com');
define('SMTP_PASS', 'your-app-password');

// Security settings
define('MAX_LOGIN_ATTEMPTS', 5);
define('LOCKOUT_DURATION', 1800); // 30 minutes in seconds
define('PASSWORD_RESET_EXPIRY', 3600); // 1 hour in seconds

// Error reporting (set to 0 in production)
error_reporting(E_ALL);
ini_set('display_errors', 1);
?>