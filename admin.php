<?php
// Instagram Phishing Simulation - Admin Dashboard
// FOR EDUCATIONAL PURPOSES ONLY

// Disable error display
error_reporting(0);

// Configuration
$admin_password = "khan123";  // Plain text password for demo
$credentials_file = "credentials.txt";
$access_log_file = "access_log.txt";
$visits_log_file = "visits.log";

// Initialize variables
$credentials_data = "";
$access_logs = "";
$visits_data = "";
$total_credentials = 0;
$unique_ips = [];
$stats = [
    'total_captures' => 0,
    'today_captures' => 0,
    'unique_visitors' => 0,
    'most_common_password' => '',
    'most_active_hour' => ''
];

// Function to read and parse credentials
function readCredentials($file) {
    if (!file_exists($file)) {
        return ["", 0];
    }
    
    $content = file_get_contents($file);
    $entries = explode("=================================", $content);
    $total = count($entries) - 1; // Minus empty entries
    
    return [$content, $total];
}

// Function to get unique IPs from credentials
function getUniqueIPs($content) {
    preg_match_all('/IP ADDRESS: (.+)/', $content, $matches);
    return array_unique($matches[1] ?? []);
}

// Function to get password frequency
function getPasswordFrequency($content) {
    preg_match_all('/PASSWORD: (.+)/', $content, $matches);
    $passwords = $matches[1] ?? [];
    $frequency = array_count_values($passwords);
    arsort($frequency);
    return $frequency;
}

// Function to get hourly activity
function getHourlyActivity($content) {
    preg_match_all('/TIME: (\d{4}-\d{2}-\d{2}) (\d{2}):/', $content, $matches);
    $hours = $matches[2] ?? [];
    $frequency = array_count_values($hours);
    arsort($frequency);
    return $frequency;
}

// Read all data files
if (file_exists($credentials_file)) {
    list($credentials_data, $total_credentials) = readCredentials($credentials_file);
    $stats['total_captures'] = $total_credentials;
    
    // Get today's captures
    $today = date('Y-m-d');
    preg_match_all("/TIME: $today/", $credentials_data, $today_matches);
    $stats['today_captures'] = count($today_matches[0]);
    
    // Get unique IPs
    $unique_ips = getUniqueIPs($credentials_data);
    $stats['unique_visitors'] = count($unique_ips);
    
    // Get most common password
    $password_freq = getPasswordFrequency($credentials_data);
    $stats['most_common_password'] = key($password_freq) ?: 'None';
    
    // Get most active hour
    $hourly_freq = getHourlyActivity($credentials_data);
    $stats['most_active_hour'] = key($hourly_freq) ?: 'N/A';
}

if (file_exists($access_log_file)) {
    $access_logs = file_get_contents($access_log_file);
}

if (file_exists($visits_log_file)) {
    $visits_data = file_get_contents($visits_log_file);
    $total_visits = count(explode("\n", trim($visits_data)));
}

// Handle actions
$action = $_GET['action'] ?? '';
$message = '';

if ($action === 'clear') {
    if (file_put_contents($credentials_file, '') !== false) {
        $message = '<div class="success">✓ All credentials cleared successfully!</div>';
        $credentials_data = '';
        $total_credentials = 0;
        $stats['total_captures'] = 0;
        $stats['today_captures'] = 0;
        $stats['unique_visitors'] = 0;
        $stats['most_common_password'] = 'None';
        $stats['most_active_hour'] = 'N/A';
    } else {
        $message = '<div class="error">✗ Failed to clear credentials. Check file permissions.</div>';
    }
}

if ($action === 'export') {
    header('Content-Type: text/plain');
    header('Content-Disposition: attachment; filename="instagram_credentials.txt"');
    echo $credentials_data;
    exit;
}

if ($action === 'clearlogs') {
    $cleared = true;
    if (file_exists($access_log_file)) {
        $cleared = $cleared && (file_put_contents($access_log_file, '') !== false);
    }
    if (file_exists($visits_log_file)) {
        $cleared = $cleared && (file_put_contents($visits_log_file, '') !== false);
    }
    
    if ($cleared) {
        $message = '<div class="success">✓ All logs cleared successfully!</div>';
        $access_logs = '';
        $visits_data = '';
    } else {
        $message = '<div class="error">✗ Failed to clear logs. Check file permissions.</div>';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard • Instagram Phishing Simulation</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            color: #333;
        }
        
        .admin-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }
        
        .admin-header {
            background: white;
            border-radius: 10px;
            padding: 25px;
            margin-bottom: 25px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .header-left h1 {
            font-size: 28px;
            color: #262626;
            margin-bottom: 5px;
        }
        
        .header-left p {
            color: #8e8e8e;
            font-size: 14px;
        }
        
        .admin-badge {
            background: linear-gradient(135deg, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%);
            color: white;
            padding: 8px 20px;
            border-radius: 20px;
            font-weight: 600;
            font-size: 14px;
        }
        
        .admin-actions {
            display: flex;
            gap: 15px;
            margin-bottom: 25px;
            flex-wrap: wrap;
        }
        
        .action-btn {
            padding: 12px 25px;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s ease;
            text-decoration: none;
            font-size: 14px;
        }
        
        .action-btn i {
            font-size: 16px;
        }
        
        .btn-primary {
            background: #3897f0;
            color: white;
        }
        
        .btn-primary:hover {
            background: #2684f0;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(56, 151, 240, 0.3);
        }
        
        .btn-danger {
            background: #ed4956;
            color: white;
        }
        
        .btn-danger:hover {
            background: #db3a4a;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(237, 73, 86, 0.3);
        }
        
        .btn-success {
            background: #10b981;
            color: white;
        }
        
        .btn-success:hover {
            background: #0da271;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3);
        }
        
        .btn-secondary {
            background: #8e8e8e;
            color: white;
        }
        
        .btn-secondary:hover {
            background: #7a7a7a;
            transform: translateY(-2px);
        }
        
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        
        .stat-card {
            background: white;
            border-radius: 10px;
            padding: 25px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.05);
            transition: transform 0.3s ease;
        }
        
        .stat-card:hover {
            transform: translateY(-5px);
        }
        
        .stat-icon {
            width: 50px;
            height: 50px;
            background: #f0f8ff;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 15px;
            font-size: 24px;
        }
        
        .stat-value {
            font-size: 32px;
            font-weight: 700;
            color: #262626;
            margin-bottom: 5px;
        }
        
        .stat-label {
            font-size: 14px;
            color: #8e8e8e;
        }
        
        .data-section {
            background: white;
            border-radius: 10px;
            padding: 25px;
            margin-bottom: 25px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.05);
        }
        
        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 2px solid #f0f0f0;
        }
        
        .section-title {
            font-size: 20px;
            color: #262626;
            font-weight: 600;
        }
        
        .section-count {
            background: #3897f0;
            color: white;
            padding: 5px 15px;
            border-radius: 15px;
            font-size: 14px;
            font-weight: 600;
        }
        
        .data-content {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 20px;
            max-height: 400px;
            overflow-y: auto;
            font-family: 'Courier New', monospace;
            font-size: 13px;
            line-height: 1.6;
            white-space: pre-wrap;
            word-wrap: break-word;
        }
        
        .empty-data {
            text-align: center;
            color: #8e8e8e;
            padding: 40px;
            font-style: italic;
        }
        
        .credential-entry {
            background: white;
            border-left: 4px solid #3897f0;
            padding: 15px;
            margin-bottom: 15px;
            border-radius: 0 8px 8px 0;
        }
        
        .credential-field {
            margin-bottom: 5px;
        }
        
        .credential-label {
            font-weight: 600;
            color: #262626;
            display: inline-block;
            width: 120px;
        }
        
        .credential-value {
            color: #ed4956;
            font-weight: 500;
        }
        
        .password-reveal {
            background: #fff5f5;
            padding: 10px;
            border-radius: 5px;
            margin-top: 5px;
            border: 1px dashed #ed4956;
        }
        
        .success {
            background: #d1fae5;
            color: #065f46;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
            border-left: 4px solid #10b981;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .error {
            background: #fee2e2;
            color: #7f1d1d;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
            border-left: 4px solid #ef4444;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .warning-box {
            background: #fef3c7;
            color: #92400e;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
            border-left: 4px solid #f59e0b;
        }
        
        .admin-info {
            background: white;
            border-radius: 10px;
            padding: 20px;
            margin-top: 20px;
            font-size: 13px;
            color: #8e8e8e;
            border-top: 4px solid #f59e0b;
        }
        
        .info-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
        }
        
        .info-label {
            font-weight: 600;
        }
        
        .info-value {
            font-family: 'Courier New', monospace;
        }
        
        @media (max-width: 768px) {
            .admin-header {
                flex-direction: column;
                gap: 15px;
                text-align: center;
            }
            
            .admin-actions {
                justify-content: center;
            }
            
            .action-btn {
                flex: 1;
                min-width: 150px;
                justify-content: center;
            }
            
            .stats-grid {
                grid-template-columns: 1fr;
            }
        }
        
        /* Scrollbar styling */
        .data-content::-webkit-scrollbar {
            width: 8px;
        }
        
        .data-content::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 4px;
        }
        
        .data-content::-webkit-scrollbar-thumb {
            background: #c1c1c1;
            border-radius: 4px;
        }
        
        .data-content::-webkit-scrollbar-thumb:hover {
            background: #a1a1a1;
        }
    </style>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <div class="admin-container">
        <!-- Header -->
        <div class="admin-header">
            <div class="header-left">
                <h1>Instagram Phishing Simulation Dashboard</h1>
                <p>Real-time monitoring of captured credentials • FOR EDUCATIONAL PURPOSES ONLY</p>
            </div>
            <div class="admin-badge">
                <i class="fas fa-user-shield"></i> ADMIN ACCESS
            </div>
        </div>
        
        <!-- Message Display -->
        <?php echo $message; ?>
        
        <!-- Warning Box -->
        <div class="warning-box">
            <i class="fas fa-exclamation-triangle"></i>
            <strong>IMPORTANT:</strong> This dashboard shows plain text passwords captured during the simulation. 
            This demonstrates how real phishing attacks work. Never use for actual credential harvesting.
        </div>
        
        <!-- Action Buttons -->
        <div class="admin-actions">
            <a href="admin.php?action=export" class="action-btn btn-primary">
                <i class="fas fa-file-export"></i> Export Credentials
            </a>
            <a href="admin.php?action=clear" class="action-btn btn-danger" 
               onclick="return confirm('⚠️ Are you sure you want to delete ALL captured credentials? This cannot be undone!')">
                <i class="fas fa-trash"></i> Clear All Credentials
            </a>
            <a href="admin.php?action=clearlogs" class="action-btn btn-secondary">
                <i class="fas fa-broom"></i> Clear Logs
            </a>
            <a href="login.php" class="action-btn btn-success">
                <i class="fas fa-eye"></i> View Login Page
            </a>
            <a href="index.php" class="action-btn btn-secondary">
                <i class="fas fa-home"></i> Home Page
            </a>
        </div>
        
        <!-- Statistics -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon" style="background: #f0f8ff; color: #3897f0;">
                    <i class="fas fa-key"></i>
                </div>
                <div class="stat-value"><?php echo $stats['total_captures']; ?></div>
                <div class="stat-label">Total Credentials Captured</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-icon" style="background: #f0fff4; color: #10b981;">
                    <i class="fas fa-calendar-day"></i>
                </div>
                <div class="stat-value"><?php echo $stats['today_captures']; ?></div>
                <div class="stat-label">Captured Today</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-icon" style="background: #fff0f0; color: #ed4956;">
                    <i class="fas fa-users"></i>
                </div>
                <div class="stat-value"><?php echo $stats['unique_visitors']; ?></div>
                <div class="stat-label">Unique Visitors</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-icon" style="background: #fff7ed; color: #f59e0b;">
                    <i class="fas fa-clock"></i>
                </div>
                <div class="stat-value"><?php echo $stats['most_active_hour']; ?>:00</div>
                <div class="stat-label">Most Active Hour</div>
            </div>
        </div>
        
        <!-- Credentials Section -->
        <div class="data-section">
            <div class="section-header">
                <div class="section-title">
                    <i class="fas fa-lock" style="color: #ed4956; margin-right: 10px;"></i>
                    Captured Credentials
                </div>
                <div class="section-count"><?php echo $total_credentials; ?> entries</div>
            </div>
            
            <div class="data-content">
                <?php if (!empty($credentials_data)): ?>
                    <?php 
                    // Parse and display credentials nicely
                    $entries = explode("=================================", $credentials_data);
                    foreach ($entries as $entry):
                        if (trim($entry) === '') continue;
                        
                        $lines = explode("\n", trim($entry));
                        ?>
                        <div class="credential-entry">
                            <?php foreach ($lines as $line): 
                                if (trim($line) === '') continue;
                                $parts = explode(": ", $line, 2);
                                if (count($parts) === 2):
                                    $label = $parts[0];
                                    $value = $parts[1];
                            ?>
                                <div class="credential-field">
                                    <span class="credential-label"><?php echo htmlspecialchars($label); ?>:</span>
                                    <span class="credential-value <?php echo $label === 'PASSWORD' ? 'password-reveal' : ''; ?>">
                                        <?php echo htmlspecialchars($value); ?>
                                    </span>
                                </div>
                            <?php endif; endforeach; ?>
                        </div>
                    <?php endforeach; ?>
                <?php else: ?>
                    <div class="empty-data">
                        <i class="fas fa-database" style="font-size: 48px; margin-bottom: 15px; opacity: 0.3;"></i>
                        <h3>No Credentials Captured Yet</h3>
                        <p>Visit the login page and submit the form to see captured credentials here.</p>
                    </div>
                <?php endif; ?>
            </div>
        </div>
        
        <!-- Access Logs Section -->
        <?php if (!empty($access_logs)): ?>
        <div class="data-section">
            <div class="section-header">
                <div class="section-title">
                    <i class="fas fa-clipboard-list" style="color: #3897f0; margin-right: 10px;"></i>
                    Access Logs
                </div>
                <div class="section-count"><?php echo count(explode("\n", trim($access_logs))); ?> logs</div>
            </div>
            <div class="data-content">
                <?php echo htmlspecialchars($access_logs); ?>
            </div>
        </div>
        <?php endif; ?>
        
        <!-- Admin Information -->
        <div class="admin-info">
            <h3 style="color: #f59e0b; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                <i class="fas fa-info-circle"></i> Dashboard Information
            </h3>
            <div class="info-row">
                <span class="info-label">Admin Password:</span>
                <span class="info-value" style="color: #ed4956; font-weight: bold;"><?php echo $admin_password; ?></span>
            </div>
            <div class="info-row">
                <span class="info-label">Credentials File:</span>
                <span class="info-value"><?php echo realpath($credentials_file) ?: $credentials_file; ?></span>
            </div>
            <div class="info-row">
                <span class="info-label">File Size:</span>
                <span class="info-value">
                    <?php echo file_exists($credentials_file) ? round(filesize($credentials_file) / 1024, 2) . ' KB' : 'File not found'; ?>
                </span>
            </div>
            <div class="info-row">
                <span class="info-label">Most Common Password:</span>
                <span class="info-value" style="color: #ed4956;"><?php echo htmlspecialchars($stats['most_common_password']); ?></span>
            </div>
            <div class="info-row">
                <span class="info-label">Server Time:</span>
                <span class="info-value"><?php echo date('Y-m-d H:i:s'); ?></span>
            </div>
            <div class="info-row">
                <span class="info-label">Unique IP Addresses:</span>
                <span class="info-value">
                    <?php 
                    if (!empty($unique_ips)) {
                        echo count($unique_ips) . ' (' . implode(', ', array_slice($unique_ips, 0, 3)) . 
                              (count($unique_ips) > 3 ? '...' : '') . ')';
                    } else {
                        echo 'None';
                    }
                    ?>
                </span>
            </div>
        </div>
        
        <!-- Quick Actions Footer -->
        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
            <p style="color: #8e8e8e; font-size: 12px;">
                <i class="fas fa-shield-alt"></i> Educational Phishing Simulation Dashboard • 
                <i class="fas fa-exclamation-triangle"></i> FOR DEMONSTRATION PURPOSES ONLY •
                <i class="fas fa-clock"></i> Last Updated: <?php echo date('H:i:s'); ?>
            </p>
            <div style="margin-top: 10px;">
                <a href="admin.php" class="action-btn btn-secondary" style="padding: 8px 15px; font-size: 12px;">
                    <i class="fas fa-sync-alt"></i> Refresh Dashboard
                </a>
            </div>
        </div>
    </div>
    
    <script>
        // Auto-refresh dashboard every 30 seconds
        setTimeout(function() {
            window.location.href = 'admin.php';
        }, 30000);
        
        // Highlight new entries
        document.addEventListener('DOMContentLoaded', function() {
            const entries = document.querySelectorAll('.credential-entry');
            if (entries.length > 0) {
                // Highlight the most recent entry
                entries[0].style.background = '#fff5f5';
                entries[0].style.borderLeft = '4px solid #ed4956';
                
                // Add timestamp to page title
                const firstPass = entries[0].querySelector('.credential-value.password-reveal');
                if (firstPass) {
                    document.title = `[${entries.length}] Admin Dashboard • Instagram Sim`;
                }
            }
            
            // Add click to copy password functionality
            document.querySelectorAll('.password-reveal').forEach(function(element) {
                element.style.cursor = 'pointer';
                element.title = 'Click to copy password';
                element.addEventListener('click', function() {
                    const password = this.textContent.trim();
                    navigator.clipboard.writeText(password).then(function() {
                        const originalText = element.textContent;
                        element.textContent = '✓ Copied!';
                        element.style.background = '#d1fae5';
                        setTimeout(function() {
                            element.textContent = originalText;
                            element.style.background = '#fff5f5';
                        }, 1500);
                    });
                });
            });
        });
        
        // Show confirmation before clearing
        function confirmClear() {
            return confirm('⚠️ WARNING: This will delete ALL captured credentials!\n\nThis action cannot be undone. Are you absolutely sure?');
        }
    </script>
</body>
</html>