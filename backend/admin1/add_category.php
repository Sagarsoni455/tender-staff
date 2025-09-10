<?php
// Enable error reporting to find any hidden issues
ini_set('display_errors', 1);
error_reporting(E_ALL);

include '../db.php';
header('Content-Type: application/json');

if (!isset($_POST['category_name']) || empty($_POST['category_name'])) {
    echo json_encode(['success' => false, 'message' => 'Category name is required.']);
    exit();
}

$category_name = $_POST['category_name'];

try {
    // Check if the category already exists
    $stmt_check = $conn->prepare("SELECT category_name FROM categories WHERE category_name = ?");
    $stmt_check->bind_param("s", $category_name);
    $stmt_check->execute();
    $stmt_check->store_result();

    if ($stmt_check->num_rows > 0) {
        echo json_encode(['success' => false, 'message' => 'Category already exists.']);
    } else {
        // Insert the new category
        $stmt_insert = $conn->prepare("INSERT INTO categories (category_name) VALUES (?)");
        $stmt_insert->bind_param("s", $category_name);

        if ($stmt_insert->execute()) {
            echo json_encode(['success' => true, 'message' => 'Category added successfully!']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error adding category: ' . $stmt_insert->error]);
        }
    }
    $stmt_check->close();
    $conn->close();
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
}
?>