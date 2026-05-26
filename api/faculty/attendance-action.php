<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Faculty');

$db = DB::getInstance();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $enrollmentID = $_POST['enrollmentID'];
    $classDate = $_POST['classDate'];
    $status = $_POST['status'];
    $recordedBy = $_SESSION['user_id'];

    $stmt = $db->prepare("
        INSERT INTO Attendance (enrollmentID, classDate, status, recordedBy) 
        VALUES (?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE status = ?, updated_at = CURRENT_TIMESTAMP
    ");
    $stmt->execute([$enrollmentID, $classDate, $status, $recordedBy, $status]);
    
    echo json_encode(['success' => true]);
} else {
    // GET: Fetch attendance for a specific CRN
    $crn = $_GET['crn'];
    $stmt = $db->prepare("
        SELECT a.*, s.firstName, s.lastName 
        FROM Attendance a
        JOIN Enrollment e ON a.enrollmentID = e.enrollmentID
        JOIN Student s ON e.studentID = s.studentID
        WHERE e.CRN = ?
    ");
    $stmt->execute([$crn]);
    echo json_encode($stmt->fetchAll());
}
?>
