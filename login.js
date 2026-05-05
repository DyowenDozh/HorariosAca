const USER_DB = "admin@horariosaca.com";
const PASSWORD_DB = "admin";
const USER_NAME = "Admin Admin"; 

const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const globalMessage = document.getElementById("globalMessage");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

loginForm.addEventListener("submit", function(e) {
    e.preventDefault(); 

    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();
    let isValid = true;

    clearErrors();

    if (!emailRegex.test(emailValue)) {
        showError("email", "Invalid email address format");
        isValid = false;
    }

    if (passwordValue.length < 1) {
        showError("password", "Password is required");
        isValid = false;
    }

    if (isValid) {
        if (emailValue === USER_DB && passwordValue === PASSWORD_DB) {
            localStorage.setItem("user_name", USER_NAME);

            globalMessage.innerText = "Authenticating...";
            globalMessage.style.color = "green";

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1500);
        } else {
            alert("Invalid email or password. Please try again.");
        }
    }
});


function showError(fieldId, message) { 
    const errorSpan = document.getElementById(`${fieldId}-error`);
    const inputField = document.getElementById(fieldId);
    
    if (errorSpan) {
        errorSpan.innerText = message;
        errorSpan.classList.add("visible");
    }
    if (inputField) {
        inputField.classList.add("input-error");
    }
}

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-msg');
    const inputs = document.querySelectorAll('input');
    
    errorMessages.forEach(msg => msg.classList.remove('visible'));
    inputs.forEach(input => input.classList.remove('input-error'));
    globalMessage.innerText = "";
}