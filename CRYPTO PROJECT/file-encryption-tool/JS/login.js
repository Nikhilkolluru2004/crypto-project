function login() {
    const enteredPassword = document.getElementById("password").value;

    // FIXED PASSWORD
    const FIXED_PASSWORD = "NIKHIL";

    if (enteredPassword === FIXED_PASSWORD) {
        // Store password for encryption/decryption use
        sessionStorage.setItem("secret", enteredPassword);
        window.location.href = "encrypt.html";
    } else {
        document.getElementById("msg").innerText =
            "Invalid password! Access denied.";
    }
}
