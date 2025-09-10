<?php
// --- START: ADD THIS DEBUGGING CODE ---
ini_set('display_errors', 1);
error_reporting(E_ALL);

set_error_handler(function ($severity, $message, $file, $line) {
    header('Content-Type: application/json');
    http_response_code(500); // Internal Server Error
    echo json_encode([
        "success" => false,
        "message" => "Server Error: " . $message,
        "file" => $file,
        "line" => $line
    ]);
    exit;
});
// --- END: ADD THIS DEBUGGING CODE ---

// Include the database connection file
include '../db.php';
header('Content-Type: application/json');

// Define a response array
$response = ['success' => false, 'message' => 'An unknown error occurred.'];

// Check if the request method is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response['message'] = 'Invalid request method.';
    echo json_encode($response);
    exit();
}

// Check for required fields
$required_fields = ['first_name', 'last_name', 'email', 'phone', 'age', 'employment_status', 'address', 'city', 'region'];
foreach ($required_fields as $field) {
    if (!isset($_POST[$field]) || empty(trim($_POST[$field]))) {
        $response['message'] = "Required field '{$field}' is missing.";
        echo json_encode($response);
        exit();
    }
}

// --- Resume Upload Handling ---
$resume_path = '';
if (isset($_FILES['resume']) && $_FILES['resume']['error'] === UPLOAD_ERR_OK) {
    $upload_dir = '../../uploads/resumes/';
    
    if (!is_dir($upload_dir)) {
        if (!mkdir($upload_dir, 0777, true)) {
            $response['message'] = 'Failed to create upload directory. Check file permissions.';
            echo json_encode($response);
            exit();
        }
    }

    $file_extension = pathinfo($_FILES['resume']['name'], PATHINFO_EXTENSION);
    $new_file_name = uniqid('resume_', true) . '.' . $file_extension;
    $target_file = $upload_dir . $new_file_name;

    if (move_uploaded_file($_FILES['resume']['tmp_name'], $target_file)) {
        $resume_path = 'uploads/resumes/' . $new_file_name;
    } else {
        $response['message'] = 'Failed to move uploaded resume file.';
        echo json_encode($response);
        exit();
    }
} else {
    $response['message'] = 'Resume file upload failed or was not provided.';
    echo json_encode($response);
    exit();
}

// Sanitize and get form data
$first_name = trim($_POST['first_name']);
$last_name = trim($_POST['last_name']);
$email = trim($_POST['email']);
$phone = trim($_POST['phone']);
$age = (int)$_POST['age'];
$employment_status = trim($_POST['employment_status']);
$expected_package = isset($_POST['expected_package']) ? trim($_POST['expected_package']) : null;
$about_yourself = isset($_POST['about_yourself']) ? trim($_POST['about_yourself']) : null;
$address = trim($_POST['address']);
$city = trim($_POST['city']);
$region = trim($_POST['region']);

// --- Insert data into the database ---
if ($conn === false) {
    $response['message'] = 'Database connection failed.';
    echo json_encode($response);
    exit();
}

$sql = "INSERT INTO job_questionnaires (first_name, last_name, email, phone, age, employment_status, expected_package, about_yourself, address, city, region, resume_path) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);

if ($stmt === false) {
    $response['message'] = "SQL prepare failed: " . $conn->error;
    echo json_encode($response);
    $conn->close();
    exit();
}

$stmt->bind_param("sssissssssss", $first_name, $last_name, $email, $phone, $age, $employment_status, $expected_package, $about_yourself, $address, $city, $region, $resume_path);

if ($stmt->execute()) {
    $response['success'] = true;
    $response['message'] = 'Application submitted successfully!';
} else {
    $response['message'] = 'Error executing statement: ' . $stmt->error;
}

$stmt->close();
$conn->close();

echo json_encode($response);
?>