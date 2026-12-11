(() => {
    const projectRoot = new URL("../", document.currentScript.src);
    const mount = document.getElementById("syntrix-menu-container");
    const main = document.querySelector("main");

    if (!mount || !main) {
        return;
    }

    const sections = [
        ["Main Menu", [
            ["Dashboard", "dashboard.html", "▦"]
        ]],
        ["Supply Chain", [
            ["Shipment Management", "shipment-management.html", "📦"],
            ["Shipment Tracking", "shipment-tracking.html", "🚚"],
            ["Supplier Management", "supplier-management.html", "🏭"],
            ["Inventory Management", "inventory-management.html", "📋"]
        ]],
        ["AI Intelligence", [
            ["AI Disruption Prediction", "ai-disruption-prediction.html", "🧠"],
            ["Weather Intelligence", "weather-intelligence.html", "🌦"],
            ["Global News Intelligence", "global-news-intelligence.html", "🌍"],
            ["Risk Analysis", "risk-analysis.html", "⚠"],
            ["AI Recovery Recommendations", "ai-recovery-recommendations.html", "🔄"],
            ["Financial Loss Prediction", "financial-loss-prediction.html", "💰"],
            ["Supply Chain Chatbot", "supply-chain-chatbot.html", "💬"],
            ["AI Report Generator", "reports-analytics.html#generateBtn", "📊"]
        ]],
        ["Management", [
            ["Notifications", "notifications.html", "🔔"],
            ["Reports & Analytics", "reports-analytics.html", "📈"],
            ["Settings & User Profile", "settings-user-profile.html", "⚙"]
        ]]
    ];

    mount.innerHTML = `
        <div class="syntrix-menu-overlay" hidden></div>
        <aside class="syntrix-sidebar" id="syntrixSidebar">
            <div class="syntrix-logo">
                <img alt="Syntrix Logo">
                <button class="syntrix-menu-close" type="button" aria-label="Close navigation">×</button>
            </div>
            <nav class="syntrix-navigation" aria-label="Main navigation"></nav>
            <div class="syntrix-menu-footer">
                <span class="syntrix-menu-status" aria-hidden="true"></span>
                <span>System Operational</span>
            </div>
        </aside>
    `;

    const sidebar = mount.querySelector(".syntrix-sidebar");
    const navigation = mount.querySelector(".syntrix-navigation");
    const closeButton = mount.querySelector(".syntrix-menu-close");
    const overlay = mount.querySelector(".syntrix-menu-overlay");
    const logo = mount.querySelector(".syntrix-logo img");
    logo.src = new URL("assets/images/syntrix-logo.png", projectRoot).href;

    const links = [];

    for (const [heading, items] of sections) {
        const sectionHeading = document.createElement("p");
        sectionHeading.className = "syntrix-menu-heading";
        sectionHeading.textContent = heading;
        navigation.append(sectionHeading);

        for (const [label, path, icon] of items) {
            const link = document.createElement("a");
            link.href = new URL(path, projectRoot).href;
            link.className = "syntrix-menu-link";

            const iconElement = document.createElement("span");
            iconElement.className = "syntrix-menu-icon";
            iconElement.setAttribute("aria-hidden", "true");
            iconElement.textContent = icon;

            const labelElement = document.createElement("span");
            labelElement.textContent = label;
            link.append(iconElement, labelElement);

            if (path === "notifications.html") {
                const badge = document.createElement("span");
                badge.id = "sidebarCount";
                badge.className = "syntrix-menu-badge";
                badge.hidden = true;
                link.append(badge);
            }

            navigation.append(link);
            links.push(link);
        }
    }

    function highlightCurrentLink() {
        const pageLinks = links.filter(link => link.pathname === window.location.pathname);
        const activeLink = pageLinks.find(link => link.hash === window.location.hash)
            ?? pageLinks.find(link => !link.hash);

        for (const link of links) {
            if (link === activeLink) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        }

        activeLink?.scrollIntoView({ block: "nearest" });
    }

    let toggle = document.querySelector("#menuToggle, #menuButton");
    if (!toggle) {
        const header = main.querySelector(".topbar-left") ?? main.querySelector(".topbar, .top-header");
        toggle = document.createElement("button");
        header.prepend(toggle);
    }

    toggle.classList.add("syntrix-menu-toggle");
    toggle.type = "button";
    toggle.textContent = "☰";
    toggle.setAttribute("aria-label", "Open navigation");
    toggle.setAttribute("aria-controls", sidebar.id);
    toggle.setAttribute("aria-expanded", "false");

    function setMenuOpen(isOpen) {
        sidebar.classList.toggle("syntrix-menu-open", isOpen);
        overlay.hidden = !isOpen;
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    }

    function closeMenu() {
        setMenuOpen(false);
        toggle.focus();
    }

    toggle.addEventListener("click", () => {
        if (sidebar.classList.contains("syntrix-menu-open")) {
            closeMenu();
        } else {
            setMenuOpen(true);
            closeButton.focus();
        }
    });

    closeButton.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);
    navigation.addEventListener("click", event => {
        if (event.target.closest(".syntrix-menu-link") &&
            sidebar.classList.contains("syntrix-menu-open")) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && sidebar.classList.contains("syntrix-menu-open")) {
            closeMenu();
        }
    });

    window.matchMedia("(max-width: 950px)").addEventListener("change", () => setMenuOpen(false));

    document.body.classList.add("syntrix-menu-page");
    main.classList.add("syntrix-page-content");
    highlightCurrentLink();
    window.addEventListener("hashchange", highlightCurrentLink);
})();
