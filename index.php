<?php
// Instagram Phishing Simulation - Main Entry Point
// FOR EDUCATIONAL PURPOSES ONLY

// Disable error display for production
error_reporting(0);

// Start session for tracking
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Set session tracking
if (!isset($_SESSION['visit_count'])) {
    $_SESSION['visit_count'] = 1;
} else {
    $_SESSION['visit_count']++;
}

// Log the visit (for admin tracking)
$log_entry = date('Y-m-d H:i:s') . " | IP: " . $_SERVER['REMOTE_ADDR'] . 
             " | User-Agent: " . substr($_SERVER['HTTP_USER_AGENT'], 0, 100) . 
             " | Visit #" . $_SESSION['visit_count'] . PHP_EOL;
@file_put_contents('visits.log', $log_entry, FILE_APPEND);

// Immediate redirect to Instagram login page
header("Location: login.php");
exit();

// If redirect fails, show minimal page
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Instagram</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            background-color: #fafafa;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        }
        .loader {
            text-align: center;
        }
        .spinner {
            border: 3px solid #f3f3f3;
            border-top: 3px solid #3897f0;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            animation: spin 1s linear infinite;
            margin: 0 auto 20px;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        .text {
            color: #262626;
            font-size: 14px;
        }
        .instagram-logo {
            font-size: 40px;
            margin-bottom: 20px;
            background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: 600;
        }
    </style>
    <script>
        // Backup redirect in case PHP redirect fails
        setTimeout(function() {
            window.location.href = 'login.php';
        }, 2000);
    </script>
</head>
<body>
    <div class="loader">
        <div class="instagram-logo">Instagram</div>
        <div class="spinner"></div>
        <div class="text">Loading Instagram...</div>
    </div>
</body>
</html>