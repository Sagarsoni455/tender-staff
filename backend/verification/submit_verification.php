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

include '../db.php'; // Your database connection file

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

// --- File Upload Handling ---
$upload_dir = '../../uploads/verifications/'; // Adjusted path: up from 'verification', up from 'backend', then into 'uploads'
if (!is_dir($upload_dir)) {
    mkdir($upload_dir, 0777, true);
}

$uploaded_paths = [];
$file_fields = ['aadhar_upload', 'pan_upload', 'bank_upload', 'education_upload'];

foreach ($file_fields as $field) {
    if (isset($_FILES[$field]) && $_FILES[$field]['error'] == 0) {
        $file_name = uniqid($field . '_', true) . '-' . basename($_FILES[$field]['name']);
        $target_file = $upload_dir . $file_name;
        if (move_uploaded_file($_FILES[$field]['tmp_name'], $target_file)) {
            $uploaded_paths[$field] = $target_file; // Store the full server path for now
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to upload ' . $field]);
            exit;
        }
    } else {
        $uploaded_paths[$field] = null; // Set to null if file is not uploaded
    }
}

// --- Database Insertion ---
try {
    $sql = "INSERT INTO verifications (
                candidate_first_name, candidate_last_name, father_first_name, father_last_name,
                gender, dob, permanent_address, present_address, phone, email,
                police_station, birth_place, uan_number, esic_number,
                aadhar_number, pan_number,
                aadhar_upload_path, pan_upload_path, bank_upload_path, education_upload_path
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    $stmt = $conn->prepare($sql);
    
    // Bind parameters from $_POST and the file paths
    $stmt->bind_param("ssssssssssssssssssss",
        $_POST['candidate_first_name'], $_POST['candidate_last_name'], $_POST['father_first_name'], $_POST['father_last_name'],
        $_POST['gender'], $_POST['dob'], $_POST['permanent_address'], $_POST['present_address'], $_POST['phone'], $_POST['email'],
        $_POST['police_station'], $_POST['birth_place'], $_POST['uan_number'], $_POST['esic_number'],
        $_POST['aadhar_number'], $_POST['pan_number'],
        $uploaded_paths['aadhar_upload'], $uploaded_paths['pan_upload'], $uploaded_paths['bank_upload'], $uploaded_paths['education_upload']
    );

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Verification form submitted successfully!']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Database error: ' . $stmt->error]);
    }

} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'An exception occurred: ' . $e->getMessage()]);
}

$stmt->close();
$conn->close();
?>