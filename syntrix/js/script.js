
/* ==========================================
   SYNTRIX LOGIN - JAVASCRIPT V2
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // HTML ELEMENTS

    const loginForm = document.getElementById("loginForm");

    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");

    const togglePassword = document.getElementById("togglePassword");

    const loginButton = document.getElementById("loginButton");
    const formMessage = document.getElementById("formMessage");

    const forgotPassword = document.getElementById("forgotPassword");


    // SHOW / HIDE PASSWORD

    togglePassword.addEventListener("click", function () {

        const showingPassword = passwordInput.type === "password";

        passwordInput.type = showingPassword ? "text" : "password";

        togglePassword.setAttribute(
            "aria-label",
            showingPassword ? "Hide password" : "Show password"
        );

    });


    // CLEAR ERRORS

    function clearErrors() {

        emailError.textContent = "";
        passwordError.textContent = "";

        formMessage.textContent = "";
        formMessage.className = "form-message";

        emailInput.closest(".field-container").classList.remove("invalid");

        passwordInput.closest(".field-container").classList.remove("invalid");

    }


    // VALIDATE EMAIL

    function validateEmail(email) {

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(email);

    }


    // LOGIN FORM

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        clearErrors();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        let isValid = true;


        // EMAIL CHECK

        if (email === "") {

            emailError.textContent = "Please enter your email address.";

            emailInput.closest(".field-container").classList.add("invalid");

            isValid = false;

        } else if (!validateEmail(email)) {

            emailError.textContent = "Please enter a valid email address.";

            emailInput.closest(".field-container").classList.add("invalid");

            isValid = false;

        }


        // PASSWORD CHECK

        if (password.trim() === "") {

            passwordError.textContent = "Please enter your password.";

            passwordInput.closest(".field-container").classList.add("invalid");

            isValid = false;

        }


        if (!isValid) {
            return;
        }


        // FRONTEND DEMO

        loginButton.disabled = true;

        loginButton.querySelector(".button-text").textContent =
            "Verifying credentials...";


        setTimeout(function () {

            loginButton.disabled = false;

            loginButton.querySelector(".button-text").textContent =
                "Access Workspace";

            formMessage.textContent =
                "Interface working successfully. Backend authentication is not connected yet.";

            formMessage.classList.add("success");

        }, 1000);

    });


    // CLEAR ERRORS WHILE TYPING

    emailInput.addEventListener("input", function () {

        emailError.textContent = "";

        emailInput.closest(".field-container").classList.remove("invalid");

    });


    passwordInput.addEventListener("input", function () {

        passwordError.textContent = "";

        passwordInput.closest(".field-container").classList.remove("invalid");

    });


    // FORGOT PASSWORD

    forgotPassword.addEventListener("click", function (event) {

        event.preventDefault();

        clearErrors();

        formMessage.textContent =
            "Password recovery will be available after backend integration.";

        formMessage.classList.add("success");

    });

});
