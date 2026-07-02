<?php
session_start();
header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);
$username = $data['username'] ?? '';
$password = $data['password'] ?? '';

// Demo credentials
if ($username === 'admin' && $password === 'password') {
    $_SESSION['user'] = [
        'id' => 1,
        'username' => 'admin',
        'role' => 'PROGRAM_HEAD',
        'name' => 'Program Head'
    ];
    echo json_encode(['success' => true, 'user' => $_SESSION['user']]);
} else if ($username === 'teacher1' && $password === 'password') {
    $_SESSION['user'] = [
        'id' => 2,
        'username' => 'teacher1',
        'role' => 'TEACHER',
        'name' => 'Alice Johnson' // Matches a dummy teacher name
    ];
    echo json_encode(['success' => true, 'user' => $_SESSION['user']]);
} else {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Invalid credentials']);
}
?>
