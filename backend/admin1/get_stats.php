<?php
// Temporarily enable error reporting to debug if needed
ini_set('display_errors', 1);
error_reporting(E_ALL);

include '../db.php';
header('Content-Type: application/json');

$stats = [
    'users' => 0,
    'jobs' => 0,
    'applications' => 0,
    'questionnaires' => 0, // Added new key for the count
    'verifications' => 0,
    'messages' => 0
];

if ($conn) {
    // Get total users
    if ($result = $conn->query("SELECT COUNT(*) as count FROM users")) {
        $stats['users'] = $result->fetch_assoc()['count'];
    }

    // Get total jobs
    if ($result = $conn->query("SELECT COUNT(*) as count FROM jobs")) {
        $stats['jobs'] = $result->fetch_assoc()['count'];
    }

    // Get total job applications
    if ($result = $conn->query("SELECT COUNT(*) as count FROM job_applications")) {
        $stats['applications'] = $result->fetch_assoc()['count'];
    }

    // Get total questionnaires
    if ($result = $conn->query("SELECT COUNT(*) as count FROM job_questionnaires")) {
        $stats['questionnaires'] = $result->fetch_assoc()['count'];
    }

    // Get total verifications
    if ($result = $conn->query("SELECT COUNT(*) as count FROM verifications")) {
        $stats['verifications'] = $result->fetch_assoc()['count'];
    }

    // Get total contact messages
    if ($result = $conn->query("SELECT COUNT(*) as count FROM contact_submissions")) {
        $stats['messages'] = $result->fetch_assoc()['count'];
    }
}

echo json_encode($stats);
$conn->close();
?>