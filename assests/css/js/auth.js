function login() {
    var u = document.getElementById("username").value
    var p = document.getElementById("password").value

    if (u === "admin" && p === "admin") {
        window.location.href = "dashboard.html"
    } else {
        document.getElementById("status").innerText = "Authentication Failed"
    }
}
