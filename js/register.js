// Selectors
const userNameInput = document.querySelector("#userName")
const passwordInput = document.querySelector("#password")
const emailInput = document.querySelector("#email")
const signUPBtn = document.querySelector("#signUP")

// Focus on username input when page loads
window.addEventListener("load", () => userNameInput.focus());

// Event Listener
signUPBtn.addEventListener("click", function (e) {
    e.preventDefault();
    if (isEmpty(userNameInput, passwordInput, emailInput)) {
        return alert("Please fill in all fields.");
    }else {
        localStorage.setItem("userName", userNameInput.value.trim());
        localStorage.setItem("password", passwordInput.value.trim());
        localStorage.setItem("email", emailInput.value.trim());

        setTimeout(() => window.location.href = "login.html", 500);
    }
})