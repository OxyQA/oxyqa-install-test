const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

document.getElementById("signup").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("email");
  const message = document.getElementById("message");
  const email = input.value.trim();
  if (!email) {
    message.textContent = "Please enter your email";
    return;
  }
  if (!EMAIL_RE.test(email)) {
    message.textContent = "Please enter a valid email address";
    return;
  }
  message.textContent = `Thanks, ${email}!`;
  input.value = "";
});
