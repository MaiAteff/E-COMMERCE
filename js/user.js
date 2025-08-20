// Selectors
const userInfo = document.querySelector("#userInfo");
const user = document.querySelector("#user");
const links = document.querySelector("#links");
const logOutBtn = document.querySelector("#logOut");

// Get saved userName
const savedUserName = localStorage.getItem("userName");

// Show user info if logged in
if (savedUserName) {
    links?.remove();
    user.style.display = 'block';
    userInfo.style.display = "flex";
    user.innerHTML = `Welcome ${savedUserName}`;
}

// Logout handler
const logOut = () => {
    localStorage.clear();
    setTimeout(() => window.location.href = "index.html", 500);
};

// Event Listener
logOutBtn.addEventListener("click",logOut);