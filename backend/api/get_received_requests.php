
<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Content-Type: application/json");

include 'db.php';

$owner_id = 2;

$sql = "SELECT
            br.request_id,
            br.request_status,
            br.created_at,
            b.book_id,
            b.title,
            b.book_type,
            u.name AS requester_name,
            u.email AS requester_email
        FROM book_requests br
        INNER JOIN books b ON br.book_id = b.book_id
        INNER JOIN users u ON br.requester_id = u.user_id
        WHERE b.user_id = ?
        ORDER BY br.created_at DESC";

$stmt = mysqli_prepare($conn, $sql);

mysqli_stmt_bind_param($stmt, "i", $owner_id);

mysqli_stmt_execute($stmt);

$result = mysqli_stmt_get_result($stmt);

$requests = [];

while ($row = mysqli_fetch_assoc($result)) {
    $requests[] = $row;
}

echo json_encode($requests);

mysqli_stmt_close($stmt);
mysqli_close($conn);

?>
