
/* ==========================================
   SYNTRIX - GLOBAL NEWS INTELLIGENCE
   JavaScript Functionality
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const newsCards = Array.from(
        document.querySelectorAll(".news-card")
    );

    const searchInput = document.getElementById("newsSearch");
    const riskFilter = document.getElementById("riskFilter");
    const filterButtons = document.querySelectorAll(".filter-btn");

    const newsContainer = document.getElementById("newsContainer");
    const emptyState = document.getElementById("emptyState");
    const resultCount = document.getElementById("resultCount");

    const modal = document.getElementById("newsModal");
    const closeModal = document.getElementById("closeModal");
    const modalDone = document.getElementById("modalDone");

    const refreshButton = document.getElementById("refreshButton");
    const refreshIcon = document.getElementById("refreshIcon");

    let activeCategory = "All";


    // ======================================
    // NEWS DATA FOR DEMONSTRATION
    // ======================================

    const newsData = [

        {
            title: "Major Port Congestion Threatens International Shipping Operations",
            category: "Logistics",
            risk: "Critical",
            description:
                "A hypothetical port congestion event is affecting cargo movement and may create delays across connected shipping routes.",
            impact:
                "The AI system identifies a possible disruption to international shipping operations. Delays may affect delivery commitments, inventory availability and transportation schedules.",
            effects: [
                "Possible shipment delays.",
                "Reduced port handling capacity.",
                "Potential inventory shortages.",
                "Increased transportation expenses."
            ],
            actions: [
                "Identify alternative shipping routes.",
                "Monitor affected shipments.",
                "Review inventory availability.",
                "Contact logistics partners."
            ]
        },

        {
            title: "Regional Political Tensions Raise Concerns Over Trade Routes",
            category: "Geopolitical",
            risk: "High",
            description:
                "A simulated geopolitical development may affect cross-border transportation and international trade activities.",
            impact:
                "The AI analysis indicates possible transportation uncertainty and increased logistics costs if trade routes become restricted.",
            effects: [
                "Possible international shipping delays.",
                "Higher transportation insurance costs.",
                "Trade route uncertainty.",
                "Potential supplier delivery interruptions."
            ],
            actions: [
                "Monitor geopolitical developments.",
                "Evaluate alternative trade routes.",
                "Review supplier locations.",
                "Prepare contingency transportation plans."
            ]
        },

        {
            title: "Severe Weather Conditions May Disrupt Regional Cargo Transportation",
            category: "Weather",
            risk: "High",
            description:
                "A sample extreme weather alert indicates potential interruptions to road and sea transportation networks.",
            impact:
                "AI identifies weather-related transportation risks that could delay shipments and affect regional distribution operations.",
            effects: [
                "Possible road closures.",
                "Shipping schedule changes.",
                "Delayed cargo deliveries.",
                "Distribution interruptions."
            ],
            actions: [
                "Monitor weather forecasts.",
                "Track shipments in affected areas.",
                "Adjust delivery schedules.",
                "Prepare alternative transportation arrangements."
            ]
        },

        {
            title: "New Import Regulations Could Increase Cross-Border Processing Time",
            category: "Trade",
            risk: "Medium",
            description:
                "A demonstration trade policy update may introduce additional documentation and customs clearance requirements.",
            impact:
                "The AI system identifies a potential increase in customs processing time and administrative costs for import-dependent businesses.",
            effects: [
                "Additional customs documentation.",
                "Possible import clearance delays.",
                "Increased administrative expenses."
            ],
            actions: [
                "Review updated import regulations.",
                "Prepare required documentation.",
                "Coordinate with customs agents.",
                "Update expected delivery schedules."
            ]
        },

        {
            title: "Manufacturing Disruption Raises Concerns About Component Availability",
            category: "Supplier",
            risk: "Medium",
            description:
                "A hypothetical manufacturing interruption could affect the availability of selected industrial components.",
            impact:
                "AI identifies potential supplier dependency risks and recommends monitoring component availability and delivery performance.",
            effects: [
                "Possible component shortages.",
                "Production schedule interruptions.",
                "Supplier delivery delays."
            ],
            actions: [
                "Evaluate supplier performance.",
                "Identify alternative suppliers.",
                "Review safety stock levels.",
                "Monitor purchase orders."
            ]
        },

        {
            title: "Changes in Global Fuel Prices May Influence Transportation Expenses",
            category: "Economy",
            risk: "Low",
            description:
                "A sample economic update highlights possible changes in fuel expenses and transportation operating costs.",
            impact:
                "AI identifies a potential cost impact on fuel-sensitive shipping contracts and logistics operations.",
            effects: [
                "Possible transportation cost changes.",
                "Higher logistics operating expenses.",
                "Changes in shipping budgets."
            ],
            actions: [
                "Monitor fuel price movements.",
                "Review transportation budgets.",
                "Evaluate fuel-efficient routes.",
                "Track logistics expenses."
            ]
        }

    ];


    // ======================================
    // FILTER NEWS
    // ======================================

    function filterNews() {

        const searchValue = searchInput.value
            .toLowerCase()
            .trim();

        const selectedRisk = riskFilter.value;

        let visibleCount = 0;

        newsCards.forEach(function (card) {

            const category = card.dataset.category;
            const risk = card.dataset.risk;

            const text = card.innerText.toLowerCase();

            const matchesCategory =
                activeCategory === "All" ||
                category === activeCategory;

            const matchesRisk =
                selectedRisk === "All" ||
                risk === selectedRisk;

            const matchesSearch =
                text.includes(searchValue);

            const shouldDisplay =
                matchesCategory &&
                matchesRisk &&
                matchesSearch;

            card.style.display = shouldDisplay ? "" : "none";

            if (shouldDisplay) {
                visibleCount++;
            }

        });

        resultCount.textContent =
            `Showing ${visibleCount} intelligence reports`;

        emptyState.hidden = visibleCount !== 0;

        newsContainer.style.display =
            visibleCount === 0 ? "none" : "block";

    }


    // ======================================
    // CATEGORY FILTER BUTTONS
    // ======================================

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (btn) {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");

            activeCategory = button.dataset.category;

            filterNews();

        });

    });


    // ======================================
    // SEARCH FUNCTIONALITY
    // ======================================

    searchInput.addEventListener("input", filterNews);


    // ======================================
    // RISK FILTER
    // ======================================

    riskFilter.addEventListener("change", filterNews);


    // ======================================
    // NEWS DETAILS MODAL
    // ======================================

    function openNewsModal(index) {

        const news = newsData[index];

        if (!news) return;

        document.getElementById("modalTitle").textContent =
            news.title;

        document.getElementById("modalCategory").textContent =
            news.category + " Intelligence";

        document.getElementById("modalDescription").textContent =
            news.description;

        document.getElementById("modalImpact").textContent =
            news.impact;


        const modalRisk = document.getElementById("modalRisk");

        modalRisk.textContent = news.risk.toUpperCase();

        modalRisk.className = "risk-badge " +
            news.risk.toLowerCase();


        // Potential effects

        const effectsList =
            document.getElementById("modalEffects");

        effectsList.innerHTML = "";

        news.effects.forEach(function (effect) {

            const li = document.createElement("li");

            li.textContent = effect;

            effectsList.appendChild(li);

        });


        // Recommended actions

        const actionsList =
            document.getElementById("modalActions");

        actionsList.innerHTML = "";

        news.actions.forEach(function (action) {

            const li = document.createElement("li");

            li.textContent = action;

            actionsList.appendChild(li);

        });


        modal.classList.add("show");

        document.body.style.overflow = "hidden";

    }


    // Attach modal buttons

    document.querySelectorAll(".details-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const index = Number(button.dataset.news);

            openNewsModal(index);

        });

    });


    // ======================================
    // CLOSE MODAL
    // ======================================

    function hideModal() {

        modal.classList.remove("show");

        document.body.style.overflow = "";

    }

    closeModal.addEventListener("click", hideModal);

    modalDone.addEventListener("click", hideModal);


    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            hideModal();
        }

    });


    // Escape key closes modal

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            hideModal();
        }

        // Ctrl + K or Cmd + K focuses search

        if (
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "k"
        ) {

            event.preventDefault();

            searchInput.focus();

        }

    });


    // ======================================
    // REFRESH INTELLIGENCE
    // ======================================

    refreshButton.addEventListener("click", function () {

        if (refreshButton.disabled) return;

        refreshButton.disabled = true;

        refreshIcon.style.transition = "transform .7s";
        refreshIcon.style.transform = "rotate(360deg)";

        refreshButton.innerHTML =
            '<span>↻</span> Refreshing...';

        setTimeout(function () {

            const now = new Date();

            document.getElementById("lastUpdated").textContent =
                "Demo refreshed at " +
                now.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                });

            refreshButton.innerHTML =
                '<span>✓</span> Refresh Complete';

            refreshButton.disabled = false;

            refreshButton.style.opacity = "0.85";

            setTimeout(function () {

                refreshButton.innerHTML =
                    '<span>↻</span> Refresh Intelligence';

                refreshButton.style.opacity = "1";

                refreshIcon.style.transform = "rotate(0deg)";

            }, 1500);

        }, 900);

    });


    // ======================================
    // NOTIFICATION BUTTON
    // ======================================

    const notificationButton =
        document.querySelector(".notification-button");

    notificationButton.addEventListener("click", function () {

        alert(
            "Syntrix Notifications\n\n" +
            "You have 4 pending notifications.\n\n" +
            "This is a demonstration notification panel."
        );

    });


    // ======================================
    // INITIALIZE PAGE
    // ======================================

    filterNews();

    console.log(
        "Syntrix Global News Intelligence initialized successfully."
    );

});
