document.getElementById("signup").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  if (!email) {
    document.getElementById("message").textContent = "Please enter your email.";
    return;
  }
  document.getElementById("message").textContent = `Thanks, ${email}!`;
});
