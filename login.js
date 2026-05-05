// Datos simulados de usuario registrados en el sistema, NO TENMOS DB UNIDA AL FRONT AUN
const USER_DB = "admin@horariosaca.com";
const PASSWORD_DB = "admin";
const USER_NAME = "Admin Admin"; 

// Referencias a elementos del formulario en el HTML
const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const globalMessage = document.getElementById("globalMessage");

//  regular para validar formato de correo electrónico
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Evento que se ejecuta al enviar el formulario de login
loginForm.addEventListener("submit", function(e) {
    e.preventDefault(); 

    // Obtiene y limpia los valores ingresados por el usuario
    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();
    let isValid = true;

    // Limpia errores anteriores antes de validar nuevamente
    clearErrors();

    // Valida que el correo tenga un formato correcto
    if (!emailRegex.test(emailValue)) {
        showError("email", "Invalid email address format");
        isValid = false;
    }

    // Valida que la contraseña no esté vacía
    if (passwordValue.length < 1) {
        showError("password", "Password is required");
        isValid = false;
    }

    // Verifica credenciales si todas las validaciones son correctas
    if (isValid) {
             // Comprueba si el usuario y contraseña coinciden con la base de datos simulada
        if (emailValue === USER_DB && passwordValue === PASSWORD_DB) {
            // Guarda el nombre del usuario en localStorage
            localStorage.setItem("user_name", USER_NAME);
            globalMessage.innerText = "Authenticating...";
            globalMessage.style.color = "green";

            // Redirecciona al dashboard después de 1.5 segundos
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1500);
        } else {
            alert("Invalid email or password. Please try again.");
        }
    }
});

// Muestra mensajes de error y resalta el input correspondiente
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

// Limpia todos los mensajes de error y estilos de validación
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-msg');
    const inputs = document.querySelectorAll('input');
    
    errorMessages.forEach(msg => msg.classList.remove('visible'));
    inputs.forEach(input => input.classList.remove('input-error'));
    globalMessage.innerText = "";
}