<?php
require 'db.php';

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $password_raw = $_POST['password'] ?? '';

    if ($username === '' || $email === '' || $password_raw === '') {
        $error = "Sila isi semua maklumat.";
    } else {
        $password = password_hash($password_raw, PASSWORD_DEFAULT);
        $check = $pdo->prepare("SELECT id FROM users WHERE email = ? OR username = ?");
        $check->execute([$email, $username]);

        if ($check->fetch()) {
            $error = "Username atau emel sudah didaftarkan!";
        } else {
            $stmt = $pdo->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
            if ($stmt->execute([$username, $email, $password])) {
                header("Location: login.php?registered=1");
                exit;
            } else {
                $error = "Ralat semasa mendaftar.";
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="ms">
<head>
    <meta charset="UTF-8">
    <title>Daftar - JavaQuest</title>
</head>
<body>
    <h2>Daftar Akaun JavaQuest</h2>
    <?php if ($error): ?>
        <p style="color:red;"><?= htmlspecialchars($error) ?></p>
    <?php endif; ?>
    <form method="POST">
        <input type="text" name="username" placeholder="Username" required><br><br>
        <input type="email" name="email" placeholder="Emel" required><br><br>
        <input type="password" name="password" placeholder="Kata Laluan" required><br><br>
        <button type="submit">Daftar</button>
    </form>
    <p>Sudah ada akaun? <a href="login.php">Log Masuk</a></p>
</body>
</html>
