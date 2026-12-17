
<?php
session_start();
require_once __DIR__ . "/db.php";

$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $username = trim($_POST["name"] ?? "");
    $password = $_POST["password"] ?? "";
    $role_name = strtolower(trim($_POST["role"] ?? ""));

    if ($username === "" || $password === "") {

        $error = "Please complete all login fields.";

    } elseif (!in_array($role_name, ["student", "lecturer", "admin"], true)) {

        $error = "Invalid role selected.";

    } else {

        try {

            // Find user and check selected role
            $sql = "SELECT
                        users.user_id,
                        users.username,
                        users.full_name,
                        users.password_hash,
                        roles.role_name
                    FROM users
                    INNER JOIN roles
                        ON users.role_id = roles.role_id
                    WHERE
                        (users.username = :username
                         OR users.email = :email)
                        AND LOWER(roles.role_name) = :role
                    LIMIT 1";

            $stmt = $pdo->prepare($sql);

            $stmt->execute([
                ":username" => $username,
                ":email" => $username,
                ":role" => $role_name
            ]);

            $user = $stmt->fetch();

            // Check whether user exists and password is correct
            if ($user && password_verify($password, $user["password_hash"])) {

                // Regenerate session ID after successful login
                session_regenerate_id(true);

                // Record admin login time
              
// Record successful login for all user roles
$logSQL = "INSERT INTO login_logs (user_id)
           VALUES (:user_id)";

$logStmt = $pdo->prepare($logSQL);

$logStmt->execute([
    ":user_id" => $user["user_id"]
]);


                // Store user information in session
                $_SESSION["user_id"] = $user["user_id"];
                $_SESSION["username"] = $user["username"];
                $_SESSION["full_name"] = $user["full_name"];
                $_SESSION["role"] = $role_name;

                // Store additional student information
                if ($role_name === "student") {

                    $_SESSION["student_id"] = $user["user_id"];
                    $_SESSION["student_name"] = $user["full_name"];
                    $_SESSION["student_username"] = $user["username"];
                }

                // Prepare user's name for redirect
                $name = rawurlencode($user["full_name"]);

                // Redirect according to user role
                if ($role_name === "student") {

                    header("Location: student/home.html?role=student&name=" . $name);

                } elseif ($role_name === "lecturer") {

                    header("Location: lecturer/home.html?role=lecturer&name=" . $name);

                } else {

                    header("Location: admin/home.html?role=admin&name=" . $name);
                }

                exit();

            } else {

                $error = "Invalid username, password or selected role.";
            }

        } catch (PDOException $e) {

            error_log("Login error: " . $e->getMessage());
            $error = "Login is temporarily unavailable.";
        }
    }
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Login — JavaQuest</title>

    <link rel="stylesheet" href="css/style.css">
</head>

<body>

<header class="topbar">

    <a href="index.html" class="brand">
        Java<span>Quest</span>
    </a>

    <div id="topActions" class="nav-actions"></div>

</header>

<main class="auth-wrap">

    <form class="auth-card"
          id="authForm"
          data-mode="login"
          method="POST"
          action="login.php">

        <div class="eyebrow">LOGIN PAGE</div>

        <h1>JavaQuest Login</h1>

        <p class="muted">
            Select your role to enter your dedicated house.
        </p>

        <?php if (isset($_GET["registered"])): ?>

            <p class="muted">
                Registration successful! Please log in.
            </p>

        <?php endif; ?>

        <?php if ($error !== ""): ?>

            <p class="muted">
                <?= htmlspecialchars($error) ?>
            </p>

        <?php endif; ?>

        <div class="field">

            <label for="uName">Username / Name</label>

            <input
                id="uName"
                name="name"
                type="text"
                required
                placeholder="Enter your username"
            >

        </div>

        <div class="field">

            <label for="uPass">Password</label>

            <input
                id="uPass"
                name="password"
                type="password"
                required
                placeholder="Enter password"
            >

        </div>

        <div class="field">

            <label for="uRole">Role</label>

            <select id="uRole" name="role">

                <option value="student">Student</option>
                <option value="lecturer">Lecturer</option>
                <option value="admin">Admin</option>

            </select>

        </div>

        <button type="submit" class="btn btn-primary full">
            Enter House
        </button>

        <p class="small">

            No account yet?

            <a class="card-link" href="register.php">
                Register here
            </a>

        </p>

        <p class="small">

            <a class="card-link" href="index.html">
                ← Back to Home
            </a>

        </p>

    </form>

</main>

<div id="toast" class="toast"></div>

<script src="js/app.js"></script>

</body>
</html>
