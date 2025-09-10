<?php
// Enable error reporting for debugging
ini_set('display_errors', 1);
error_reporting(E_ALL);

include '../db.php'; // Connect to the database

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

// --- Form Data (Now matches database keys) ---
$job_title = $_POST['job_title'] ?? 'Not Specified';
$full_name = $_POST['full_name'] ?? ''; // CORRECTED KEY
$email = $_POST['email'] ?? '';
$phone = $_POST['phone'] ?? '';

// --- Resume Upload Handling ---
$upload_dir = '../../uploads/resumes/';
if (!is_dir($upload_dir)) {
    mkdir($upload_dir, 0777, true);
}

if (isset($_FILES['resume']) && $_FILES['resume']['error'] == 0) {
    $resume_name = uniqid('resume_', true) . '-' . basename($_FILES['resume']['name']);
    $target_file = $upload_dir . $resume_name;
    
    if (move_uploaded_file($_FILES['resume']['tmp_name'], $target_file)) {
        $resume_path = $target_file;
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to upload resume.']);
        exit;
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Resume is required.']);
    exit;
}

// --- Database Insertion ---
try {
    $sql = "INSERT INTO job_applications (job_title, full_name, email, phone, resume_path) VALUES (?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sssss", $job_title, $full_name, $email, $phone, $resume_path);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Application submitted successfully!']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Database error: ' . $stmt->error]);
    }

} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'An exception occurred: ' . $e->getMessage()]);
}

$stmt->close();
$conn->close();
?>