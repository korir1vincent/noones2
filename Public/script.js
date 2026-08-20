const form = document.getElementById("loginForm");
const password = document.getElementById("password");
const toggle = document.getElementById("togglePassword");
const button = document.getElementById("loginButton");
const message = document.getElementById("message");
const themeToggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  const hidden = password.type === "password";
  password.type = hidden ? "text" : "password";
  toggle.textContent = hidden ? "◉" : "⌁";
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  message.textContent = "";
  message.className = "message";

  const identifier = document.getElementById("identifier").value.trim();
  const passwordValue = password.value;

  if (!identifier || !passwordValue) {
    message.textContent = "Please enter your email/phone number and password.";
    message.classList.add("error");
    return;
  }

  button.disabled = true;
  button.textContent = "Logging in...";

  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        identifier,
        password: passwordValue
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login request failed.");
    }

    message.textContent = data.message;
    message.classList.add("success");

    // Clear the password immediately after the request.
    password.value = "";
  } catch (error) {
    message.textContent = error.message;
    message.classList.add("error");
  } finally {
    button.disabled = false;
    button.textContent = "Log in";
  }
});
