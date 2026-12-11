
/* ==========================================
   SYNTRIX - AI RECOVERY RECOMMENDATIONS
   Interactive Frontend
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ICON INITIALIZATION
    if (window.lucide) {
        lucide.createIcons();
    }

    // ELEMENTS
    const filterTabs = document.querySelectorAll(".filter-tab");
    const recommendationCards = document.querySelectorAll(
        ".recommendation-card"
    );

    const searchInput = document.getElementById("searchInput");
    const recommendationsGrid = document.getElementById(
        "recommendationsGrid"
    );

    const refreshBtn = document.getElementById("refreshBtn");
    const generateBtn = document.getElementById("generateBtn");

    const modal = document.getElementById("planModal");
    const closeModal = document.getElementById("closeModal");
    const cancelModal = document.getElementById("cancelModal");
    const applyStrategy = document.getElementById("applyStrategy");

    let currentFilter = "all";
    let selectedPlan = null;
    let recoveredCount = 18;

    // RECOVERY PLAN DATA

    const recoveryPlans = {

        route: {
            title: "Alternative Port Recovery",
            description:
                "Redirect the affected shipment through an alternative shipping port to avoid congestion and reduce delivery delays.",
            confidence: "96.4%",
            steps: [
                "Analyze the current shipping route and port congestion.",
                "Identify an alternative port with available capacity.",
                "Calculate the new delivery timeline and transportation cost.",
                "Obtain logistics approval and coordinate with the carrier.",
                "Monitor the redirected shipment until delivery."
            ]
        },

        supplier: {
            title: "Alternative Supplier Activation",
            description:
                "Activate a verified backup supplier to maintain production and prevent supply shortages.",
            confidence: "93.7%",
            steps: [
                "Evaluate the primary supplier's operational risk.",
                "Identify an approved alternative supplier.",
                "Verify stock availability and supplier capacity.",
                "Issue a purchase order to the alternative supplier.",
                "Monitor production and incoming material deliveries."
            ]
        },

        transport: {
            title: "Alternative Transport Recovery",
            description:
                "Move urgent shipments using an alternative transportation mode to minimize delivery delays.",
            confidence: "91.2%",
            steps: [
                "Identify shipments requiring urgent delivery.",
                "Compare road, rail, sea and air transport options.",
                "Calculate transportation cost and expected delivery time.",
                "Select and approve the most suitable transport option.",
                "Track the shipment until it reaches its destination."
            ]
        },

        inventory: {
            title: "Inventory Redistribution Plan",
            description:
                "Redistribute available stock from nearby warehouses to prevent shortages at the affected location.",
            confidence: "89.6%",
            steps: [
                "Analyze current stock levels across warehouses.",
                "Identify warehouses with surplus inventory.",
                "Calculate the required stock transfer quantity.",
                "Arrange transportation to the affected warehouse.",
                "Update inventory records after stock arrival."
            ]
        },

        weather: {
            title: "Weather Risk Mitigation Plan",
            description:
                "Modify the delivery schedule and transportation route to reduce exposure to severe weather conditions.",
            confidence: "87.5%",
            steps: [
                "Analyze weather alerts along the existing route.",
                "Identify safer transportation routes.",
                "Estimate possible delivery delays.",
                "Adjust the shipment schedule.",
                "Monitor updated weather conditions and shipment status."
            ]
        },

        cost: {
            title: "Logistics Cost Optimization",
            description:
                "Consolidate compatible shipments to reduce transportation expenses and improve logistics efficiency.",
            confidence: "90.1%",
            steps: [
                "Identify shipments traveling along similar routes.",
                "Check shipment compatibility and delivery deadlines.",
                "Calculate the combined transportation cost.",
                "Arrange a consolidated shipment plan.",
                "Compare actual logistics expenses with estimated savings."
            ]
        }

    };


    // TOAST NOTIFICATION

    let toastTimer;

    window.showToast = function (message) {

        const toast = document.getElementById("toast");
        const toastMessage = document.getElementById("toastMessage");

        if (!toast || !toastMessage) return;

        toastMessage.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 3000);

    };


    // FILTER AND SEARCH

    function filterRecommendations() {

        const searchTerm = searchInput.value.toLowerCase();

        let visibleCount = 0;

        recommendationCards.forEach(function (card) {

            const priority = card.dataset.priority;

            const cardText = card.textContent.toLowerCase();

            const matchesPriority =
                currentFilter === "all" ||
                priority === currentFilter;

            const matchesSearch =
                cardText.includes(searchTerm);

            const isVisible =
                matchesPriority && matchesSearch;

            card.style.display = isVisible ? "" : "none";

            if (isVisible) {
                visibleCount++;
            }

        });

        let emptyMessage = recommendationsGrid.querySelector(
            ".no-results"
        );

        if (emptyMessage) {
            emptyMessage.remove();
        }

        if (visibleCount === 0) {

            emptyMessage = document.createElement("div");

            emptyMessage.className = "no-results";

            emptyMessage.textContent =
                "No recovery recommendations found. Try another search or filter.";

            recommendationsGrid.appendChild(emptyMessage);

        }

    }


    filterTabs.forEach(function (tab) {

        tab.addEventListener("click", function () {

            filterTabs.forEach(function (item) {
                item.classList.remove("active");
            });

            tab.classList.add("active");

            currentFilter = tab.dataset.filter;

            filterRecommendations();

        });

    });


    searchInput.addEventListener("input", filterRecommendations);


    // OPEN RECOVERY PLAN MODAL

    function openRecoveryPlan(planKey) {

        const plan = recoveryPlans[planKey];

        if (!plan) return;

        selectedPlan = planKey;

        document.getElementById("modalTitle").textContent =
            plan.title;

        document.getElementById("modalDescription").textContent =
            plan.description;

        document.getElementById("modalConfidence").textContent =
            plan.confidence;

        const stepsContainer = document.getElementById("recoverySteps");

        stepsContainer.innerHTML = "";

        plan.steps.forEach(function (step, index) {

            const stepElement = document.createElement("div");

            stepElement.className = "recovery-step";

            const number = document.createElement("div");

            number.className = "step-number";

            number.textContent = index + 1;

            const description = document.createElement("p");

            description.textContent = step;

            stepElement.appendChild(number);
            stepElement.appendChild(description);

            stepsContainer.appendChild(stepElement);

        });

        modal.classList.add("show");

        if (window.lucide) {
            lucide.createIcons();
        }

    }


    // VIEW RECOVERY PLAN BUTTONS

    document.querySelectorAll(".view-button").forEach(function (button) {

        button.addEventListener("click", function () {

            const planKey = button.dataset.plan;

            openRecoveryPlan(planKey);

        });

    });


    // CLOSE MODAL

    function hideModal() {

        modal.classList.remove("show");

    }

    closeModal.addEventListener("click", hideModal);

    cancelModal.addEventListener("click", hideModal);

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            hideModal();
        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            hideModal();
        }

    });


    // APPROVE RECOVERY STRATEGY

    applyStrategy.addEventListener("click", function () {

        if (!selectedPlan) return;

        applyStrategy.disabled = true;

        applyStrategy.textContent = "Processing...";

        setTimeout(function () {

            recoveredCount++;

            document.getElementById("recoveredCount").textContent =
                recoveredCount;

            hideModal();

            showToast(
                "Recovery strategy approved successfully! (Demo)"
            );

            applyStrategy.disabled = false;

            applyStrategy.innerHTML =
                '<i data-lucide="check-circle"></i> Approve Strategy';

            if (window.lucide) {
                lucide.createIcons();
            }

            selectedPlan = null;

        }, 500);

    });


    // GENERATE RECOMMENDATIONS

    generateBtn.addEventListener("click", function () {

        generateBtn.disabled = true;

        generateBtn.innerHTML =
            '<i data-lucide="loader-circle"></i> Analyzing...';

        if (window.lucide) {
            lucide.createIcons();
        }

        setTimeout(function () {

            const totalElement = document.getElementById(
                "totalRecommendations"
            );

            const total = Number(totalElement.textContent);

            totalElement.textContent = total + 1;

            generateBtn.disabled = false;

            generateBtn.innerHTML =
                '<i data-lucide="sparkles"></i> Generate Recommendations';

            if (window.lucide) {
                lucide.createIcons();
            }

            showToast(
                "Analysis completed. New recommendation generated in demo mode."
            );

        }, 1200);

    });


    // REFRESH RECOMMENDATIONS

    refreshBtn.addEventListener("click", function () {

        refreshBtn.disabled = true;

        refreshBtn.innerHTML =
            '<i data-lucide="loader-circle"></i> Refreshing';

        if (window.lucide) {
            lucide.createIcons();
        }

        setTimeout(function () {

            searchInput.value = "";

            currentFilter = "all";

            filterTabs.forEach(function (tab) {

                tab.classList.toggle(
                    "active",
                    tab.dataset.filter === "all"
                );

            });

            filterRecommendations();

            refreshBtn.disabled = false;

            refreshBtn.innerHTML =
                '<i data-lucide="refresh-cw"></i> Refresh';

            if (window.lucide) {
                lucide.createIcons();
            }

            showToast(
                "Recovery recommendations refreshed successfully."
            );

        }, 600);

    });


    // INITIALIZE

    filterRecommendations();

});
