
/* =========================================
   SYNTRIX - SETTINGS & USER PROFILE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");

    let toastTimer;
    let profileImageData = "";

    // TOAST MESSAGE
    function showToast(message) {
        toastMessage.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2800);
    }

    // ICON REFRESH
    function refreshIcons() {
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    refreshIcons();

    // SETTINGS TAB NAVIGATION
    const tabs = document.querySelectorAll(".settings-tab");
    const panels = document.querySelectorAll(".tab-panel");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {

            const selectedTab = tab.dataset.tab;

            tabs.forEach(item => item.classList.remove("active"));
            panels.forEach(panel => panel.classList.remove("active"));

            tab.classList.add("active");

            const selectedPanel = document.getElementById(
                selectedTab + "Panel"
            );

            if (selectedPanel) {
                selectedPanel.classList.add("active");
            }
        });
    });

    // PROFILE INFORMATION
    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const email = document.getElementById("email");

    function updateProfileDisplay() {

        const first = firstName.value.trim();
        const last = lastName.value.trim();
        const fullName = (first + " " + last).trim();

        const initials = (
            (first.charAt(0) || "") +
            (last.charAt(0) || "")
        ).toUpperCase() || "JD";

        document.getElementById("bannerName").textContent =
            fullName || "User";

        document.getElementById("bannerEmail").textContent =
            email.value.trim();

        if (!profileImageData) {
            document.getElementById("profileAvatar").textContent = initials;
            document.getElementById("editAvatar").textContent = initials;
            document.querySelector(".top-avatar").textContent = initials;
        }
    }

    // PROFILE PHOTO UPLOAD
    const avatarUpload = document.getElementById("avatarUpload");

    avatarUpload.addEventListener("change", event => {

        const file = event.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            showToast("Please select a valid image file.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            showToast("Image size must be less than 5 MB.");
            avatarUpload.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {

            profileImageData = reader.result;

            document.getElementById("profileAvatar").style.backgroundImage =
                `url("${profileImageData}")`;

            document.getElementById("editAvatar").style.backgroundImage =
                `url("${profileImageData}")`;

            document.getElementById("profileAvatar").textContent = "";
            document.getElementById("editAvatar").textContent = "";

            document.querySelector(".top-avatar").style.backgroundImage =
                `url("${profileImageData}")`;

            document.querySelector(".top-avatar").textContent = "";

            showToast("Profile picture updated.");
        };

        reader.readAsDataURL(file);
    });

    // REMOVE PROFILE PHOTO
    document.getElementById("removeAvatarBtn").addEventListener("click", () => {

        profileImageData = "";

        [
            "profileAvatar",
            "editAvatar"
        ].forEach(id => {
            const element = document.getElementById(id);
            element.style.backgroundImage = "";
        });

        document.querySelector(".top-avatar").style.backgroundImage = "";

        updateProfileDisplay();

        showToast("Profile picture removed.");
    });

    // SAVE PROFILE
    function saveProfile() {

        if (!firstName.value.trim() || !lastName.value.trim()) {
            showToast("Please enter your first and last name.");
            return false;
        }

        if (!email.value.trim() || !email.checkValidity()) {
            showToast("Please enter a valid email address.");
            return false;
        }

        updateProfileDisplay();

        showToast("Profile information saved successfully.");
        return true;
    }

    // SAVE BUTTONS
    document.querySelectorAll(".save-tab-btn").forEach(button => {
        button.addEventListener("click", () => {

            const activePanel = document.querySelector(".tab-panel.active");

            if (activePanel && activePanel.id === "profilePanel") {
                saveProfile();
            } else {
                showToast("Settings saved successfully.");
            }
        });
    });

    document.getElementById("saveAllBtn").addEventListener("click", () => {
        const activePanel = document.querySelector(".tab-panel.active");

        if (activePanel && activePanel.id === "profilePanel") {
            saveProfile();
        } else {
            showToast("Current settings saved successfully.");
        }
    });

    // PASSWORD VISIBILITY
    document.querySelectorAll(".password-toggle").forEach(button => {

        button.addEventListener("click", () => {

            const target = document.getElementById(button.dataset.target);

            if (!target) return;

            const showPassword = target.type === "password";

            target.type = showPassword ? "text" : "password";

            button.innerHTML = showPassword
                ? '<i data-lucide="eye-off"></i>'
                : '<i data-lucide="eye"></i>';

            refreshIcons();
        });
    });

    // PASSWORD VALIDATION
    document.getElementById("passwordForm").addEventListener("submit", event => {

        event.preventDefault();

        const currentPassword =
            document.getElementById("currentPassword").value;

        const newPassword =
            document.getElementById("newPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (!currentPassword || !newPassword || !confirmPassword) {
            showToast("Please complete all password fields.");
            return;
        }

        if (newPassword.length < 8) {
            showToast("New password must contain at least 8 characters.");
            return;
        }

        if (!/[A-Z]/.test(newPassword) ||
            !/[a-z]/.test(newPassword) ||
            !/[0-9]/.test(newPassword)) {

            showToast("Use uppercase, lowercase and a number.");
            return;
        }

        if (newPassword !== confirmPassword) {
            showToast("New passwords do not match.");
            return;
        }

        if (currentPassword === newPassword) {
            showToast("Choose a password different from the current one.");
            return;
        }

        showToast("Password validation successful. Backend authentication is required to change it.");

        event.target.reset();
    });

    // TWO FACTOR AUTHENTICATION
    document.getElementById("twoFactorToggle").addEventListener("change", event => {

        const message = event.target.checked
            ? "Two-factor authentication preference enabled."
            : "Two-factor authentication preference disabled.";

        showToast(message);
    });

    // THEME SELECTION
    const themeOptions = document.querySelectorAll(".theme-option");

    themeOptions.forEach(option => {

        option.addEventListener("click", () => {

            themeOptions.forEach(item => item.classList.remove("selected"));

            option.classList.add("selected");

            const radio = option.querySelector("input[type='radio']");

            if (radio) {
                radio.checked = true;
            }

            const theme = radio ? radio.value : "dark";

            showToast(
                theme === "dark"
                    ? "Dark mode selected."
                    : "Light mode selected. Full light theme is not connected yet."
            );
        });
    });

    // GENERIC SWITCH FEEDBACK
    document.querySelectorAll(
        ".settings-content .switch input"
    ).forEach(toggle => {

        toggle.addEventListener("change", () => {

            const label = toggle.closest(".setting-row")
                ?.querySelector("strong");

            const name = label ? label.textContent : "Setting";

            showToast(
                name + (toggle.checked ? " enabled." : " disabled.")
            );
        });
    });

    // SAVE PREFERENCES FEEDBACK
    const language = document.getElementById("language");
    const timezone = document.getElementById("timezone");
    const dateFormat = document.getElementById("dateFormat");
    const currency = document.getElementById("currency");

    [language, timezone, dateFormat, currency].forEach(element => {
        element.addEventListener("change", () => {
            // Changes are reflected in the selected controls.
        });
    });

    // LOGOUT MODAL
    const logoutModal = document.getElementById("logoutModal");

    document.getElementById("logoutBtn").addEventListener("click", () => {
        logoutModal.classList.add("show");
    });

    document.getElementById("cancelLogout").addEventListener("click", () => {
        logoutModal.classList.remove("show");
    });

    document.getElementById("confirmLogout").addEventListener("click", () => {

        logoutModal.classList.remove("show");

        showToast("Demo sign-out selected. Connect your authentication system to log out.");

    });

    logoutModal.addEventListener("click", event => {
        if (event.target === logoutModal) {
            logoutModal.classList.remove("show");
        }
    });

    // NOTIFICATION BUTTON
    document.getElementById("topNotificationBtn").addEventListener("click", () => {
        window.location.href = "notifications.html";
    });

    // INITIAL PROFILE DISPLAY
    updateProfileDisplay();

});
