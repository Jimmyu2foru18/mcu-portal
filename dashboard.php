<?php
require_once __DIR__ . \'/../includes/Auth.php\';

// Check if user is logged in
if (!isLoggedIn()) {
    header(\'Location: ../index.php?error=Please login to continue\');
    exit;
}

// Check for session timeout
if (auth()->checkSessionTimeout()) {
    header(\'Location: ../index.php?error=Session expired, please login again\');
    exit;
}

// Get current user information
$currentUser = getCurrentUser();

// Redirect based on user type
$redirectUrl = auth()->getRedirectUrl($currentUser[\'user_type\']);
header(\'Location: \' . $redirectUrl);
exit;
?>