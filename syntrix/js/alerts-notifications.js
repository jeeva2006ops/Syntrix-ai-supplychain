
/* ==========================================
   SYNTRIX - ALERTS & NOTIFICATIONS
   Notification Management System
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // --------------------------------------
    // SAMPLE NOTIFICATION DATA
    // --------------------------------------

    let notifications = [
        {
            id: 1,
            title: "Critical Shipment Delay Detected",
            description: "Shipment SHP-2048 from Mumbai to Chennai is experiencing an unexpected transportation delay. Estimated arrival may be affected.",
            category: "shipment",
            priority: "critical",
            status: "unread",
            time: "2 minutes ago",
            reference: "SHP-2048",
            icon: "package"
        },
        {
            id: 2,
            title: "Supplier Failure Risk Identified",
            description: "AI analysis detected declining performance from Global Components Ltd. A potential supplier disruption requires attention.",
            category: "supplier",
            priority: "critical",
            status: "unread",
            time: "12 minutes ago",
            reference: "SUP-102",
            icon: "truck"
        },
        {
            id: 3,
            title: "Severe Weather Warning",
            description: "Heavy rainfall is predicted along the Chennai logistics corridor. Transportation schedules may be affected.",
            category: "weather",
            priority: "high",
            status: "unread",
            time: "28 minutes ago",
            reference: "WTH-308",
            icon: "cloud-lightning"
        },
        {
            id: 4,
            title: "Low Inventory Level Detected",
            description: "Product INV-450 has reached its reorder threshold. Immediate replenishment is recommended to avoid stockouts.",
            category: "inventory",
            priority: "high",
            status: "unread",
            time: "45 minutes ago",
            reference: "INV-450",
            icon: "warehouse"
        },
        {
            id: 5,
            title: "Potential Supply Chain Disruption",
            description: "AI prediction engine identified an increased disruption probability on the northern distribution route.",
            category: "ai",
            priority: "high",
            status: "unread",
            time: "1 hour ago",
            reference: "AI-501",
            icon: "brain-circuit"
        },
        {
            id: 6,
            title: "Delivery Route Optimization Available",
            description: "An alternative transportation route has been identified that may reduce estimated delivery time.",
            category: "shipment",
            priority: "medium",
            status: "unread",
            time: "2 hours ago",
            reference: "SHP-2031",
            icon: "route"
        },
        {
            id: 7,
            title: "Supplier Performance Improved",
            description: "Supplier SUP-108 has demonstrated improved delivery consistency during the latest performance evaluation.",
            category: "supplier",
            priority: "low",
            status: "resolved",
            time: "3 hours ago",
            reference: "SUP-108",
            icon: "truck"
        },
        {
            id: 8,
            title: "Weather Risk Assessment Completed",
            description: "The latest weather analysis indicates normal operating conditions for the western distribution corridor.",
            category: "weather",
            priority: "low",
            status: "resolved",
            time: "5 hours ago",
            reference: "WTH-302",
            icon: "cloud-sun"
        },
        {
            id: 9,
            title: "Inventory Replenishment Completed",
            description: "The inventory shortage for product INV-215 has been addressed through a successful replenishment.",
            category: "inventory",
            priority: "medium",
            status: "resolved",
            time: "Yesterday",
            reference: "INV-215",
            icon: "package-check"
        },
        {
            id: 10,
            title: "AI Risk Assessment Updated",
            description: "The AI risk scoring engine completed its latest evaluation. The previously identified route risk has been reduced.",
            category: "ai",
            priority: "medium",
            status: "resolved",
            time: "Yesterday",
            reference: "AI-490",
            icon: "brain-circuit"
        }
    ];

    // --------------------------------------
    // ELEMENT REFERENCES
    // --------------------------------------

    const notificationList =
        document.getElementById("notificationList");

    const searchInput =
        document.getElementById("searchInput");

    const priorityFilter =
        document.getElementById("priorityFilter");

    const statusFilter =
        document.getElementById("statusFilter");

    const emptyState =
        document.getElementById("emptyState");

    const categoryTabs =
        document.getElementById("categoryTabs");

    let activeCategory = "all";
    let toastTimer = null;
    let modalAction = null;

    // --------------------------------------
    // CATEGORY INFORMATION
    // --------------------------------------

    const categoryNames = {
        shipment: "Shipment",
        supplier: "Supplier",
        weather: "Weather",
        inventory: "Inventory",
        ai: "AI Prediction"
    };

    const categoryIcons = {
        shipment: "package",
        supplier: "truck",
        weather: "cloud-lightning",
        inventory: "warehouse",
        ai: "brain-circuit"
    };

    // --------------------------------------
    // SAFE HTML TEXT
    // --------------------------------------

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });

    }

    // --------------------------------------
    // TOAST NOTIFICATION
    // --------------------------------------

    function showToast(message) {

        const toast = document.getElementById("toast");
        const messageElement = document.getElementById("toastMessage");

        messageElement.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 3000);

    }

    // --------------------------------------
    // REFRESH ICONS
    // --------------------------------------

    function refreshIcons() {

        if (window.lucide) {
            lucide.createIcons();
        }

    }

    // --------------------------------------
    // UPDATE DASHBOARD STATISTICS
    // --------------------------------------

    function updateStatistics() {

        const total = notifications.length;

        const unread = notifications.filter(function (item) {
            return item.status === "unread";
        }).length;

        const critical = notifications.filter(function (item) {
            return item.priority === "critical" &&
                item.status !== "resolved";
        }).length;

        const resolved = notifications.filter(function (item) {
            return item.status === "resolved";
        }).length;

        document.getElementById("totalAlerts").textContent = total;

        document.getElementById("unreadAlerts").textContent = unread;

        document.getElementById("criticalAlerts").textContent = critical;

        document.getElementById("resolvedAlerts").textContent = resolved;

        const sidebarCount = document.getElementById("sidebarCount");
        sidebarCount.textContent = unread;
        sidebarCount.hidden = unread === 0;

        // Priority summary

        const activeNotifications = notifications.filter(function (item) {
            return item.status !== "resolved";
        });

        const priorities = {
            critical: 0,
            high: 0,
            medium: 0,
            low: 0
        };

        activeNotifications.forEach(function (item) {
            priorities[item.priority]++;
        });

        const activeTotal = activeNotifications.length;

        document.getElementById("priorityCritical").textContent =
            priorities.critical;

        document.getElementById("priorityHigh").textContent =
            priorities.high;

        document.getElementById("priorityMedium").textContent =
            priorities.medium;

        document.getElementById("priorityLow").textContent =
            priorities.low;

        const priorityTypes = [
            "critical",
            "high",
            "medium",
            "low"
        ];

        priorityTypes.forEach(function (priority) {

            const percentage = activeTotal > 0
                ? (priorities[priority] / activeTotal) * 100
                : 0;

            document.getElementById(priority + "Bar").style.width =
                percentage + "%";

        });

        // Category summary

        const categories = {
            shipment: 0,
            supplier: 0,
            weather: 0,
            inventory: 0,
            ai: 0
        };

        notifications.forEach(function (item) {
            categories[item.category]++;
        });

        Object.keys(categories).forEach(function (category) {

            document.getElementById(category + "Count").textContent =
                categories[category];

        });

        // All tab count

        document.getElementById("allTabCount").textContent = total;

    }

    // --------------------------------------
    // CREATE NOTIFICATION HTML
    // --------------------------------------

    function createNotification(item) {

        const isUnread = item.status === "unread";
        const isResolved = item.status === "resolved";

        const readLabel = isResolved
            ? '<span class="read-badge">Resolved</span>'
            : isUnread
                ? '<span class="read-badge">Unread</span>'
                : '<span class="read-badge">Read</span>';

        const actions = isResolved
            ? `
                <span class="resolved-label">RESOLVED</span>
                <button class="alert-action delete"
                    data-action="delete"
                    data-id="${item.id}"
                    title="Delete notification">
                    <i data-lucide="trash-2"></i>
                </button>
            `
            : `
                <button class="alert-action"
                    data-action="read"
                    data-id="${item.id}"
                    title="${isUnread ? "Mark as read" : "Mark as unread"}">
                    <i data-lucide="${isUnread ? "mail-open" : "mail"}"></i>
                </button>

                <button class="alert-action resolve"
                    data-action="resolve"
                    data-id="${item.id}"
                    title="Resolve notification">
                    <i data-lucide="check"></i>
                </button>

                <button class="alert-action delete"
                    data-action="delete"
                    data-id="${item.id}"
                    title="Delete notification">
                    <i data-lucide="trash-2"></i>
                </button>
            `;

        return `
            <article class="notification-item ${isUnread ? "unread" : ""}">

                <div class="alert-icon ${escapeHTML(item.priority)}">
                    <i data-lucide="${categoryIcons[item.category]}"></i>
                </div>

                <div class="alert-content">

                    <div class="alert-title-row">

                        <span class="alert-title">
                            ${escapeHTML(item.title)}
                        </span>

                        <span class="priority-badge ${escapeHTML(item.priority)}">
                            ${escapeHTML(item.priority)}
                        </span>

                        <span class="category-badge">
                            ${escapeHTML(categoryNames[item.category])}
                        </span>

                        ${readLabel}

                    </div>

                    <p class="alert-description">
                        ${escapeHTML(item.description)}
                    </p>

                    <div class="alert-meta">

                        <span>
                            <i data-lucide="clock"></i>
                            ${escapeHTML(item.time)}
                        </span>

                        <span>
                            <i data-lucide="hash"></i>
                            ${escapeHTML(item.reference)}
                        </span>

                    </div>

                </div>

                <div class="alert-actions">
                    ${actions}
                </div>

            </article>
        `;

    }

    // --------------------------------------
    // FILTER NOTIFICATIONS
    // --------------------------------------

    function getFilteredNotifications() {

        const searchTerm = searchInput.value.trim().toLowerCase();

        const selectedPriority = priorityFilter.value;

        const selectedStatus = statusFilter.value;

        return notifications.filter(function (item) {

            const matchesCategory =
                activeCategory === "all" ||
                item.category === activeCategory;

            const matchesPriority =
                selectedPriority === "all" ||
                item.priority === selectedPriority;

            const matchesStatus =
                selectedStatus === "all" ||
                item.status === selectedStatus;

            const searchableText = [
                item.title,
                item.description,
                item.category,
                item.priority,
                item.reference
            ].join(" ").toLowerCase();

            const matchesSearch =
                searchableText.includes(searchTerm);

            return matchesCategory &&
                matchesPriority &&
                matchesStatus &&
                matchesSearch;

        });

    }

    // --------------------------------------
    // RENDER NOTIFICATION LIST
    // --------------------------------------

    function renderNotifications() {

        const filtered = getFilteredNotifications();

        notificationList.innerHTML = "";

        filtered.forEach(function (item) {

            notificationList.insertAdjacentHTML(
                "beforeend",
                createNotification(item)
            );

        });

        const hasResults = filtered.length > 0;

        notificationList.style.display =
            hasResults ? "flex" : "none";

        emptyState.style.display =
            hasResults ? "none" : "block";

        document.getElementById("showingText").textContent =
            "Showing " + filtered.length + " of " +
            notifications.length + " notifications";

        updateStatistics();

        refreshIcons();

    }

    // --------------------------------------
    // CATEGORY TAB FILTER
    // --------------------------------------

    categoryTabs.addEventListener("click", function (event) {

        const button = event.target.closest("[data-category]");

        if (!button) return;

        activeCategory = button.dataset.category;

        categoryTabs.querySelectorAll(".category-tab").forEach(function (tab) {
            tab.classList.remove("active");
        });

        button.classList.add("active");

        renderNotifications();

    });

    // --------------------------------------
    // SEARCH
    // --------------------------------------

    searchInput.addEventListener("input", renderNotifications);

    // --------------------------------------
    // PRIORITY AND STATUS FILTERS
    // --------------------------------------

    priorityFilter.addEventListener("change", renderNotifications);

    statusFilter.addEventListener("change", renderNotifications);

    // --------------------------------------
    // NOTIFICATION ACTIONS
    // --------------------------------------

    notificationList.addEventListener("click", function (event) {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const id = Number(button.dataset.id);

        const action = button.dataset.action;

        const notification = notifications.find(function (item) {
            return item.id === id;
        });

        if (!notification) return;

        // MARK READ / UNREAD

        if (action === "read") {

            notification.status =
                notification.status === "unread" ? "read" : "unread";

            showToast(
                notification.status === "read"
                    ? "Notification marked as read."
                    : "Notification marked as unread."
            );

        }

        // RESOLVE

        if (action === "resolve") {

            notification.status = "resolved";

            showToast("Alert successfully resolved.");

        }

        // DELETE

        if (action === "delete") {

            notifications = notifications.filter(function (item) {
                return item.id !== id;
            });

            showToast("Notification deleted successfully.");

        }

        renderNotifications();

    });

    // --------------------------------------
    // MARK ALL AS READ
    // --------------------------------------

    document.getElementById("markAllBtn").addEventListener("click", function () {

        let changed = false;

        notifications.forEach(function (item) {

            if (item.status === "unread") {
                item.status = "read";
                changed = true;
            }

        });

        renderNotifications();

        showToast(
            changed
                ? "All notifications marked as read."
                : "There are no unread notifications."
        );

    });

    // --------------------------------------
    // REFRESH
    // --------------------------------------

    document.getElementById("refreshBtn").addEventListener("click", function () {

        renderNotifications();

        showToast("Notification list refreshed.");

    });

    // --------------------------------------
    // RESET FILTERS
    // --------------------------------------

    document.getElementById("resetFiltersBtn").addEventListener("click", function () {

        searchInput.value = "";

        priorityFilter.value = "all";

        statusFilter.value = "all";

        activeCategory = "all";

        categoryTabs.querySelectorAll(".category-tab").forEach(function (tab) {

            tab.classList.toggle(
                "active",
                tab.dataset.category === "all"
            );

        });

        renderNotifications();

        showToast("Filters have been reset.");

    });

    // --------------------------------------
    // CONFIRMATION MODAL
    // --------------------------------------

    const modal = document.getElementById("confirmModal");

    function openModal(title, description, action) {

        document.getElementById("modalTitle").textContent = title;

        document.getElementById("modalDescription").textContent =
            description;

        modalAction = action;

        modal.classList.add("show");

    }

    function closeModal() {

        modal.classList.remove("show");

        modalAction = null;

    }

    document.getElementById("cancelModal").addEventListener("click", closeModal);

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            closeModal();
        }

    });

    document.getElementById("confirmModalBtn").addEventListener("click", function () {

        if (typeof modalAction === "function") {

            modalAction();

        }

        closeModal();

    });

    // --------------------------------------
    // CLEAR ALL NOTIFICATIONS
    // --------------------------------------

    document.getElementById("clearBtn").addEventListener("click", function () {

        if (notifications.length === 0) {
            showToast("There are no notifications to clear.");
            return;
        }

        openModal(
            "Clear all notifications?",
            "This will permanently remove all notifications from this page's current sample list.",
            function () {

                notifications = [];

                renderNotifications();

                showToast("All notifications have been cleared.");

            }
        );

    });

    // --------------------------------------
    // SETTINGS BUTTON
    // --------------------------------------

    document.getElementById("settingsBtn").addEventListener("click", function () {

        const settingsPanel = document.getElementById("settingsPanel");

        settingsPanel.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        settingsPanel.style.borderColor = "#B7F34A";

        setTimeout(function () {
            settingsPanel.style.borderColor = "";
        }, 1800);

    });

    // --------------------------------------
    // SAVE PREFERENCES
    // --------------------------------------

    document.getElementById("saveSettingsBtn").addEventListener("click", function () {

        const settings = {};

        document.querySelectorAll("[data-setting]").forEach(function (input) {

            settings[input.dataset.setting] = input.checked;

        });

        document.getElementById("settingsMessage").textContent =
            "Preferences saved successfully.";

        showToast("Notification preferences saved.");

        console.log("Syntrix Notification Preferences:", settings);

    });

    // --------------------------------------
    // TOP NOTIFICATION BUTTON
    // --------------------------------------

    document.getElementById("topNotificationBtn").addEventListener("click", function () {

        document.querySelector(".notification-panel").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

    // --------------------------------------
    // KEYBOARD SEARCH SHORTCUT
    // --------------------------------------

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "/" &&
            !["INPUT", "TEXTAREA", "SELECT"].includes(
                document.activeElement.tagName
            )
        ) {

            event.preventDefault();

            searchInput.focus();

        }

        if (event.key === "Escape") {

            if (modal.classList.contains("show")) {
                closeModal();
            }

        }

    });

    // --------------------------------------
    // INITIALIZE
    // --------------------------------------

    renderNotifications();

});
