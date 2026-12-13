document.getElementById("signup").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("email");
  const button = document.querySelector("#signup button[type=submit]");
  const email = input.value;
  document.getElementById("message").textContent = `Thanks, ${email}!`;
  input.value = "";
  button.disabled = true;
  button.textContent = "Subscribed";
});
