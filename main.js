document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  // Simple login check
  if (username === "markzzz" && password === "BSCPE4101") {
    message.style.color = "green";
    message.textContent = "Login successful!";
    setTimeout(() => {
      window.location.href = "home.html"; // Go to second page
    }, 2000);
  } else {
    message.style.color = "red";
    message.textContent = "Invalid username or password.";
  }
});