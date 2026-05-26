<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Admin');
$currentUser = getCurrentUser();

$db = DB::getInstance();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Enforce Super Admin access for write operations
    if (!($currentUser['user_details']['isSuperAdmin'] ?? 0)) {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }

    // Add Course
    $stmt = $db->prepare("INSERT INTO Course (courseID, courseName, departmentID, credits, courseType) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$_POST['id'], $_POST['name'], $_POST['dept'], $_POST['credits'], $_POST['type']]);
    echo json_encode(['success' => true]);
} else {
    // List Courses
    $stmt = $db->query("SELECT * FROM Course");
    echo json_encode($stmt->fetchAll());
}
?>
