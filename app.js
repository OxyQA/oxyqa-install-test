document.getElementById("signup").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  document.getElementById("message").textContent = `Thanks, ${email}!`;
});
