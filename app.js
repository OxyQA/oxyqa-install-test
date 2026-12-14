let count = 0;
document.getElementById("signup").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("email");
  const email = input.value.trim();
  if (!email) {
    document.getElementById("message").textContent = "Please enter your email.";
    return;
  }
  count += 1;
  document.getElementById("message").textContent = `Thanks, ${email}!`;
  document.getElementById("count").textContent = `Subscribers this visit: ${count}`;
  input.value = "";
});
