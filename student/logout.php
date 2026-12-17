
<?php

session_start();

// Clear all session data
$_SESSION = [];

// Destroy the session
session_destroy();

// Return to student login
header("Location: login.php");
exit();

?>
