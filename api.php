<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

$dataFile = 'requests.json';

// Initialize file if it doesn't exist
if (!file_exists($dataFile)) {
    file_put_contents($dataFile, json_encode([]));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Save new request
    $input = json_decode(file_get_contents('php://input'), true);
    
    if ($input) {
        $requests = json_decode(file_get_contents($dataFile), true) ?: [];
        
        $newRequest = array_merge($input, [
            'id' => time() . rand(100, 999),
            'timestamp' => date('c'),
            'status' => 'new'
        ]);
        
        array_unshift($requests, $newRequest);
        
        // Keep only last 1000 requests
        $requests = array_slice($requests, 0, 1000);
        
        file_put_contents($dataFile, json_encode($requests, JSON_PRETTY_PRINT));
        
        echo json_encode(['success' => true, 'id' => $newRequest['id']]);
    } else {
        echo json_encode(['success' => false, 'error' => 'Invalid data']);
    }
} else {
    // Get all requests
    $requests = json_decode(file_get_contents($dataFile), true) ?: [];
    echo json_encode($requests);
}
?>