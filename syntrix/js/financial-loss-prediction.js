
/* ==========================================
   SYNTRIX - FINANCIAL LOSS PREDICTION
   Interactive Frontend
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // INITIALIZE ICONS
    function initializeIcons() {
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    initializeIcons();


    // ELEMENTS
    const predictBtn = document.getElementById("predictBtn");

    const periodSelect = document.getElementById("periodSelect");

    const riskSearch = document.getElementById("riskSearch");
    const riskRows = document.querySelectorAll("#riskTableBody tr");
    const emptyTable = document.getElementById("emptyTable");

    const modal = document.getElementById("detailModal");
    const closeModal = document.getElementById("closeModal");
    const cancelModal = document.getElementById("cancelModal");
    const modalApprove = document.getElementById("modalApprove");

    let selectedRisk = null;
    let toastTimer = null;
    let lossChart = null;


    // TOAST NOTIFICATION
    window.showToast = function (message) {

        const toast = document.getElementById("toast");
        const toastMessage = document.getElementById("toastMessage");

        toastMessage.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 3000);

    };


    // FINANCIAL RISK DATA
    const riskData = {

        "SH-2048": {
            title: "Shipment Delay Risk - SH-2048",
            description:
                "A high-risk shipping route is experiencing congestion. " +
                "Extended transportation delays may result in delivery " +
                "penalties, additional storage costs and lost revenue.",
            loss: "₹3,20,000",
            probability: "87%",
            actions: [
                "Identify alternative shipping routes.",
                "Coordinate with the transportation provider.",
                "Evaluate possible delivery penalties.",
                "Monitor the shipment until successful delivery."
            ]
        },

        "SUP-1024": {
            title: "Supplier Failure Risk - SUP-1024",
            description:
                "The primary supplier is showing signs of operational " +
                "instability. A supply interruption may increase procurement " +
                "costs and affect production schedules.",
            loss: "₹2,85,000",
            probability: "79%",
            actions: [
                "Evaluate the supplier's current performance.",
                "Identify verified backup suppliers.",
                "Compare alternative procurement costs.",
                "Activate a backup supplier if approved."
            ]
        },

        "WH-CHN-01": {
            title: "Inventory Shortage Risk - WH-CHN-01",
            description:
                "The Chennai warehouse is experiencing low inventory " +
                "levels. Stock shortages could lead to emergency purchases " +
                "and missed customer orders.",
            loss: "₹2,10,000",
            probability: "68%",
            actions: [
                "Review inventory availability.",
                "Identify warehouses with surplus stock.",
                "Redistribute inventory to Chennai.",
                "Update replenishment and safety stock levels."
            ]
        },

        "SH-2091": {
            title: "Transport Disruption Risk - SH-2091",
            description:
                "The current transportation arrangement may cause " +
                "delivery delays and increased logistics expenses.",
            loss: "₹1,75,000",
            probability: "61%",
            actions: [
                "Compare alternative transportation methods.",
                "Calculate additional transport expenses.",
                "Select a cost-effective alternative.",
                "Track the updated shipment schedule."
            ]
        },

        "SH-2156": {
            title: "Weather Disruption Risk - SH-2156",
            description:
                "Severe weather conditions may affect transportation " +
                "operations and increase delivery-related expenses.",
            loss: "₹1,25,000",
            probability: "48%",
            actions: [
                "Review weather alerts along the route.",
                "Identify safer alternative routes.",
                "Adjust the delivery schedule.",
                "Monitor weather and shipment conditions."
            ]
        }

    };


    // LOSS FORECAST CHART
    const chartCanvas = document.getElementById("lossForecastChart");

    const chartData = {
        3: {
            labels: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"],
            historical: [2.8, 3.4, 3.1, null, null, null],
            predicted: [null, null, null, 3.8, 4.2, 4.8]
        },

        6: {
            labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            historical: [2.2, 2.7, 2.8, 3.4, 3.1, null],
            predicted: [null, null, null, null, null, 3.8]
        },

        12: {
            labels: [
                "Jan", "Feb", "Mar", "Apr", "May", "Jun",
                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
            ],
            historical: [
                1.8, 2.0, 2.2, 1.9, 2.4, 2.1,
                2.2, 2.7, 2.8, 3.4, 3.1, null
            ],
            predicted: [
                null, null, null, null, null, null,
                null, null, null, null, null, 3.8
            ]
        }
    };


    // CREATE CHART
    function createLossChart(period) {

        if (!window.Chart || !chartCanvas) {
            console.warn("Chart.js is unavailable.");
            return;
        }

        const data = chartData[period];

        if (!data) return;

        if (lossChart) {
            lossChart.destroy();
        }

        const context = chartCanvas.getContext("2d");

        lossChart = new Chart(context, {

            type: "line",

            data: {
                labels: data.labels,

                datasets: [

                    {
                        label: "Historical Loss",
                        data: data.historical,
                        borderColor: "#FF6878",
                        backgroundColor: "rgba(255,104,120,0.10)",
                        borderWidth: 2,
                        pointRadius: 3,
                        pointHoverRadius: 6,
                        tension: 0.35,
                        fill: false,
                        spanGaps: false
                    },

                    {
                        label: "Predicted Loss",
                        data: data.predicted,
                        borderColor: "#B7F34A",
                        backgroundColor: "rgba(183,243,74,0.08)",
                        borderWidth: 2,
                        borderDash: [6, 5],
                        pointRadius: 4,
                        pointHoverRadius: 6,
                        tension: 0.35,
                        fill: false,
                        spanGaps: false
                    }

                ]
            },

            options: {

                responsive: true,
                maintainAspectRatio: false,

                interaction: {
                    intersect: false,
                    mode: "index"
                },

                plugins: {

                    legend: {
                        display: false
                    },

                    tooltip: {
                        backgroundColor: "#172536",
                        titleColor: "#F2F5FA",
                        bodyColor: "#B7C2D1",
                        borderColor: "#30415A",
                        borderWidth: 1,

                        callbacks: {
                            label: function (context) {
                                return context.dataset.label +
                                    ": ₹" + context.parsed.y + "L";
                            }
                        }
                    }

                },

                scales: {

                    x: {
                        grid: {
                            display: false
                        },

                        ticks: {
                            color: "#8793A7",
                            font: {
                                size: 10
                            }
                        },

                        border: {
                            display: false
                        }
                    },

                    y: {
                        beginAtZero: true,

                        grid: {
                            color: "#253247"
                        },

                        ticks: {
                            color: "#8793A7",
                            font: {
                                size: 9
                            },

                            callback: function (value) {
                                return "₹" + value + "L";
                            }
                        },

                        border: {
                            display: false
                        }
                    }

                }

            }

        });

    }


    // INITIAL CHART
    createLossChart(6);


    // CHANGE FORECAST PERIOD
    periodSelect.addEventListener("change", function () {

        createLossChart(Number(periodSelect.value));

        showToast("Financial forecast period updated.");

    });


    // RISK TABLE SEARCH
    function filterRiskTable() {

        const searchTerm = riskSearch.value.toLowerCase();

        let visibleRows = 0;

        riskRows.forEach(function (row) {

            const matches = row.textContent
                .toLowerCase()
                .includes(searchTerm);

            row.style.display = matches ? "" : "none";

            if (matches) {
                visibleRows++;
            }

        });

        emptyTable.style.display =
            visibleRows === 0 ? "block" : "none";

    }

    riskSearch.addEventListener("input", filterRiskTable);


    // OPEN FINANCIAL RISK MODAL
    function openRiskModal(riskId) {

        const risk = riskData[riskId];

        if (!risk) return;

        selectedRisk = riskId;

        document.getElementById("modalTitle").textContent =
            risk.title;

        document.getElementById("modalDescription").textContent =
            risk.description;

        document.getElementById("modalLoss").textContent =
            risk.loss;

        document.getElementById("modalProbability").textContent =
            risk.probability;

        const actionsContainer = document.getElementById("modalActions");

        actionsContainer.innerHTML = "";

        risk.actions.forEach(function (action, index) {

            const step = document.createElement("div");

            step.className = "modal-step";

            const number = document.createElement("div");

            number.className = "step-number";

            number.textContent = index + 1;

            const description = document.createElement("p");

            description.textContent = action;

            step.appendChild(number);
            step.appendChild(description);

            actionsContainer.appendChild(step);

        });

        modal.classList.add("show");

        initializeIcons();

    }


    // TABLE VIEW BUTTONS
    document.querySelectorAll(".table-action").forEach(function (button) {

        button.addEventListener("click", function () {

            openRiskModal(button.dataset.riskId);

        });

    });


    // AI MITIGATION ACTION PLANS
    const insightPlans = {

        route: "Prioritize high-risk shipments, compare alternative routes, calculate additional logistics expenses and approve the most cost-effective route.",

        supplier: "Evaluate supplier reliability, identify verified backup suppliers, compare procurement prices and activate an alternative supplier when required.",

        inventory: "Identify warehouses with surplus inventory, calculate transfer requirements and redistribute stock to prevent emergency purchases."

    };


    document.querySelectorAll(".insight-button").forEach(function (button) {

        button.addEventListener("click", function () {

            const plan = insightPlans[button.dataset.insight];

            if (!plan) return;

            selectedRisk = null;

            document.getElementById("modalTitle").textContent =
                "AI Financial Mitigation Plan";

            document.getElementById("modalDescription").textContent =
                plan;

            document.getElementById("modalLoss").textContent =
                "Potential savings";

            document.getElementById("modalProbability").textContent =
                "Requires review";

            const actionsContainer = document.getElementById("modalActions");

            actionsContainer.innerHTML = "";

            const steps = [
                "Review the affected supply chain operations.",
                "Evaluate the recommended mitigation strategy.",
                "Calculate the expected financial benefits.",
                "Obtain approval before implementation."
            ];

            steps.forEach(function (action, index) {

                const step = document.createElement("div");

                step.className = "modal-step";

                const number = document.createElement("div");

                number.className = "step-number";

                number.textContent = index + 1;

                const description = document.createElement("p");

                description.textContent = action;

                step.appendChild(number);
                step.appendChild(description);

                actionsContainer.appendChild(step);

            });

            modal.classList.add("show");

            initializeIcons();

        });

    });


    // CLOSE MODAL
    function hideModal() {

        modal.classList.remove("show");

        selectedRisk = null;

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


    // MARK AS REVIEWED
    modalApprove.addEventListener("click", function () {

        if (!selectedRisk) {

            hideModal();

            showToast("Mitigation plan reviewed successfully. (Demo)");

            return;

        }

        const reviewedId = selectedRisk;

        const row = Array.from(riskRows).find(function (item) {

            return item.dataset.risk.includes(
                reviewedId.toLowerCase()
            ) || item.textContent.includes(reviewedId);

        });

        if (row) {

            const badge = row.querySelector(".risk-badge");

            if (badge) {

                badge.textContent = "Reviewed";

                badge.className = "risk-badge medium";

            }

        }

        hideModal();

        showToast(
            reviewedId + " financial risk marked as reviewed. (Demo)"
        );

    });


    // RUN AI LOSS PREDICTION
    predictBtn.addEventListener("click", function () {

        predictBtn.disabled = true;

        predictBtn.innerHTML =
            '<i data-lucide="loader-circle"></i> Analyzing Risks...';

        initializeIcons();

        setTimeout(function () {

            predictBtn.disabled = false;

            predictBtn.innerHTML =
                '<i data-lucide="brain-circuit"></i> Run Loss Prediction';

            initializeIcons();

            showToast(
                "Financial risk analysis completed successfully. (Demo)"
            );

        }, 1500);

    });


    // INITIALIZATION
    filterRiskTable();

});
