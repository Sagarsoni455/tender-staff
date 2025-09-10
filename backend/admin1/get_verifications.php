<?php
// Enable error reporting to find any hidden issues
ini_set('display_errors', 1);
error_reporting(E_ALL);

include '../db.php';
header('Content-Type: application/json');

$verifications = [];
// UPDATED: This SQL query now selects all columns to match your database structure
$sql = "SELECT 
            id, candidate_first_name, candidate_last_name, father_first_name, father_last_name, 
            gender, dob, permanent_address, present_address, phone, email, police_station, 
            birth_place, uan_number, esic_number, aadhar_number, pan_number, 
            aadhar_upload_path, pan_upload_path, bank_upload_path, education_upload_path, 
            submission_date 
        FROM verifications ORDER BY submission_date DESC";

$result = $conn->query($sql);

if ($result && $result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        // This cleans up the file paths so the links work correctly from the admin folder
        $row['aadhar_upload_path'] = str_replace('../../', '../', $row['aadhar_upload_path']);
        $row['pan_upload_path'] = str_replace('../../', '../', $row['pan_upload_path']);
        $row['bank_upload_path'] = str_replace('../../', '../', $row['bank_upload_path']);
        $row['education_upload_path'] = str_replace('../../', '../', $row['education_upload_path']);
        $verifications[] = $row;
    }
}

echo json_encode($verifications);
$conn->close();
?>