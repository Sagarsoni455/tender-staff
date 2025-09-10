<?php
// Enable error reporting to find any hidden issues
ini_set('display_errors', 1);
error_reporting(E_ALL);

include '../db.php';
header('Content-Type: application/json');

$title = $_POST['title'];
$company = $_POST['company'];
$location = $_POST['location'];
$description = $_POST['description'];
$category = $_POST['category'];
$Date = $_POST['Date'];

// The SQL query is now correct, but let's add robust error handling.
$sql = "INSERT INTO jobs (title, company, location, description, category, Date) VALUES (?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);

if ($stmt === false) {
    // This will output a detailed error if the prepare statement fails
    echo json_encode(['success' => false, 'message' => 'SQL Prepare failed: ' . $conn->error]);
    $conn->close();
    exit();
}

$stmt->bind_param("ssssss", $title, $company, $location, $description, $category, $Date);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Job added successfully!']);
} else {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $stmt->error]);
}

$stmt->close();
$conn->close();
?>