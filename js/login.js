// Selectors
const userNameInput = document.querySelector("#userName");
const passwordInput = document.querySelector("#password");
const signInBtn   = document.querySelector("#signIn");

// Get saved credentials
const savedUserName = localStorage.getItem("userName");
const savedPassword = localStorage.getItem("password");

// Focus on username input when page loads
window.addEventListener("load", () => userNameInput.focus());

// Check credentials
const isValidCredentials = (username, password) => {
  return username.trim() === savedUserName && password.trim() === savedPassword;
};

// Event Listener
signInBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (isEmpty(userNameInput, passwordInput)) {
    return alert("Please fill in all fields.");
  }

  if (isValidCredentials(userNameInput.value, passwordInput.value)) {
    setTimeout(() => window.location.href = "index.html", 500);
  } else {
    alert("Invalid username or password.");
  }
});




