<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Admin');
$currentUser = getCurrentUser();

$db = DB::getInstance();
$action = $_GET['action'] ?? '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Enforce Super Admin access for write operations
    if (!($currentUser['user_details']['isSuperAdmin'] ?? 0)) {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }

    if ($action === 'add-user') {
        $stmt = $db->prepare("INSERT INTO Login (email, password, userType) VALUES (?, ?, ?)");
        $stmt->execute([$_POST['email'], password_hash($_POST['password'], PASSWORD_DEFAULT), $_POST['type']]);
        echo json_encode(['success' => true]);
    }
} else {
    // Fetch users for list
    $stmt = $db->query("SELECT userID, email, userType FROM Login");
    echo json_encode($stmt->fetchAll());
}
?>
