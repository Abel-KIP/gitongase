<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input || !isset($input['currentPassword']) || !isset($input['newPassword'])) {
        echo json_encode(['success' => false, 'error' => 'Missing required fields']);
        exit;
    }
    
    $configFile = 'admin-config.json';
    
    // Load current config
    if (file_exists($configFile)) {
        $config = json_decode(file_get_contents($configFile), true);
    } else {
        $config = ['passwordHash' => hash('sha256', 'admin123')];
    }
    
    // Verify current password
    if (hash('sha256', $input['currentPassword']) !== $config['passwordHash']) {
        echo json_encode(['success' => false, 'error' => 'Current password is incorrect']);
        exit;
    }
    
    // Update password
    $config['passwordHash'] = hash('sha256', $input['newPassword']);
    $config['lastUpdated'] = date('c');
    
    if (file_put_contents($configFile, json_encode($config, JSON_PRETTY_PRINT))) {
        echo json_encode(['success' => true, 'message' => 'Password updated successfully']);
    } else {
        echo json_encode(['success' => false, 'error' => 'Failed to save new password']);
    }
} else {
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
}
?>