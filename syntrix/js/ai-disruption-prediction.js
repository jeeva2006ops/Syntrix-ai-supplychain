
document.addEventListener("DOMContentLoaded", () => {
    const predictions = [
        {
            id: "SYN-2048",
            product: "Electronic Components",
            route: "Shanghai → Chennai",
            type: "Severe weather",
            symbol: "☼",
            category: "weather",
            probability: 87,
            risk: "High",
            impact: "$18,500",
            delay: "2–4 days",
            confidence: 91,
            title: "Severe weather delay",
            description: "Weather conditions along the shipping route may cause a delay in the expected delivery schedule.",
            recommendation: "Consider an alternative shipping route to reduce exposure to severe weather conditions. Notify the receiving team about the possible delay.",
            factors: [
                ["☼", "weather", "Weather exposure", "Severe weather forecast on route", "High"],
                ["♙", "supplier", "Supplier reliability", "Recent delivery performance decline", "Medium"],
                ["⌖", "route", "Route congestion", "Increased traffic near transit hub", "Medium"],
                ["▦", "inventory", "Inventory exposure", "Limited buffer stock available", "Low"]
            ]
        },
        {
            id: "SYN-2052",
            product: "Automotive Parts",
            route: "Berlin → Mumbai",
            type: "Supplier delay",
            symbol: "♙",
            category: "supplier",
            probability: 94,
            risk: "Critical",
            impact: "$32,000",
            delay: "4–6 days",
            confidence: 96,
            title: "Supplier delivery failure",
            description: "The supplier has shown repeated delivery delays. This may affect the shipment schedule and downstream production.",
            recommendation: "Contact the supplier immediately, confirm the dispatch schedule and evaluate an approved backup supplier to reduce production risk.",
            factors: [
                ["♙", "supplier", "Supplier reliability", "Repeated delivery delays reported", "High"],
                ["▦", "inventory", "Inventory exposure", "Low available safety stock", "High"],
                ["⌖", "route", "Route conditions", "Additional transit time expected", "Medium"],
                ["☼", "weather", "Weather exposure", "No major weather signal detected", "Low"]
            ]
        },
        {
            id: "SYN-2061",
            product: "Industrial Machinery",
            route: "Singapore → Chennai",
            type: "Port congestion",
            symbol: "⌖",
            category: "route",
            probability: 72,
            risk: "High",
            impact: "$12,800",
            delay: "1–3 days",
            confidence: 88,
            title: "Port congestion risk",
            description: "Higher-than-normal port activity may increase handling and waiting time before the shipment can continue.",
            recommendation: "Check alternate port availability and coordinate with the logistics partner to reserve the next suitable handling slot.",
            factors: [
                ["⌖", "route", "Route congestion", "Port traffic levels are elevated", "High"],
                ["♙", "supplier", "Supplier reliability", "Supplier dispatch is on schedule", "Low"],
                ["☼", "weather", "Weather exposure", "Moderate weather conditions", "Medium"],
                ["▦", "inventory", "Inventory exposure", "Limited buffer for delay", "Medium"]
            ]
        },
        {
            id: "SYN-2070",
            product: "Medical Equipment",
            route: "Tokyo → Hyderabad",
            type: "Inventory shortage",
            symbol: "▦",
            category: "inventory",
            probability: 61,
            risk: "Medium",
            impact: "$8,200",
            delay: "1–2 days",
            confidence: 84,
            title: "Inventory shortage possibility",
            description: "Current stock levels may not be sufficient to cover expected demand if the shipment arrives later than planned.",
            recommendation: "Review available stock at nearby facilities and consider a temporary stock transfer to protect customer orders.",
            factors: [
                ["▦", "inventory", "Inventory exposure", "Stock buffer is below target", "High"],
                ["♙", "supplier", "Supplier reliability", "Supplier performance is stable", "Low"],
                ["⌖", "route", "Route congestion", "Minor transit uncertainty", "Medium"],
                ["☼", "weather", "Weather exposure", "Normal weather conditions", "Low"]
            ]
        },
        {
            id: "SYN-2075",
            product: "Electronic Displays",
            route: "Seoul → Bengaluru",
            type: "Route disruption",
            symbol: "⌖",
            category: "route",
            probability: 29,
            risk: "Low",
            impact: "$2,400",
            delay: "Less than 1 day",
            confidence: 79,
            title: "Minor route disruption",
            description: "A small change in route conditions may cause a limited delay, but the overall shipment risk remains low.",
            recommendation: "Continue monitoring shipment progress and confirm the next transport update with the logistics partner.",
            factors: [
                ["⌖", "route", "Route conditions", "Minor route variation detected", "Low"],
                ["☼", "weather", "Weather exposure", "Weather conditions are stable", "Low"],
                ["♙", "supplier", "Supplier reliability", "Supplier delivery history is good", "Low"],
                ["▦", "inventory", "Inventory exposure", "Sufficient stock available", "Low"]
            ]
        }
    ];

    const tableBody = document.getElementById("predictionTableBody");
    const searchInput = document.getElementById("predictionSearch");
    const riskFilter = document.getElementById("riskFilter");
    const emptyState = document.getElementById("emptyState");
    const tableCount = document.getElementById("tableCount");
    const runButton = document.getElementById("runPredictionButton");
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");
    const modal = document.getElementById("detailModal");

    let selectedPrediction = predictions[0];
    let toastTimer;

    function riskClass(risk) {
        return risk.toLowerCase() + "-pill";
    }

    function formatPrediction(prediction) {
        return `
            <tr>
                <td>
                    <div class="shipment-cell">
                        <strong>${prediction.id}</strong>
                        <small>${prediction.product} · ${prediction.route}</small>
                    </div>
                </td>
                <td>
                    <div class="type-cell">
                        <span class="type-symbol ${prediction.category}">${prediction.symbol}</span>
                        ${prediction.type}
                    </div>
                </td>
                <td>
                    <div class="probability-cell">
                        <strong>${prediction.probability}%</strong>
                        <span class="probability-mini">
                            <i style="width:${prediction.probability}%"></i>
                        </span>
                    </div>
                </td>
                <td><span class="risk-pill ${riskClass(prediction.risk)}">${prediction.risk.toUpperCase()}</span></td>
                <td><span class="impact-value">${prediction.impact}</span></td>
                <td><button class="view-button" data-id="${prediction.id}">View details ↗</button></td>
            </tr>
        `;
    }

    function renderTable() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        const selectedRisk = riskFilter.value;

        const filtered = predictions.filter(item => {
            const matchesSearch =
                item.id.toLowerCase().includes(searchTerm) ||
                item.product.toLowerCase().includes(searchTerm) ||
                item.route.toLowerCase().includes(searchTerm) ||
                item.type.toLowerCase().includes(searchTerm);

            const matchesRisk = selectedRisk === "all" || item.risk === selectedRisk;

            return matchesSearch && matchesRisk;
        });

        tableBody.innerHTML = filtered.map(formatPrediction).join("");
        emptyState.hidden = filtered.length !== 0;
        tableCount.textContent = `Showing ${filtered.length} of ${predictions.length} predictions`;
    }

    function renderFactors(factors) {
        const factorList = document.getElementById("factorList");

        factorList.innerHTML = factors.map(factor => {
            const [symbol, category, title, description, level] = factor;

            return `
                <div class="factor-row">
                    <span class="factor-icon ${category}">${symbol}</span>
                    <div>
                        <strong>${title}</strong>
                        <small>${description}</small>
                    </div>
                    <span class="factor-level ${level.toLowerCase()}-text">${level}</span>
                </div>
            `;
        }).join("");
    }

    function selectPrediction(prediction) {
        selectedPrediction = prediction;

        document.getElementById("analysisId").textContent = prediction.id;
        document.getElementById("analysisShipment").textContent = prediction.product;
        document.getElementById("analysisRoute").textContent = prediction.route;

        const riskBadge = document.getElementById("analysisRisk");
        riskBadge.textContent = prediction.risk.toUpperCase() + " RISK";
        riskBadge.className = `risk-pill ${riskClass(prediction.risk)}`;

        document.getElementById("analysisTitle").textContent = prediction.title;
        document.getElementById("analysisDescription").textContent = prediction.description;
        document.getElementById("analysisProbability").textContent = prediction.probability + "%";
        document.getElementById("analysisDelay").textContent = prediction.delay;
        document.getElementById("analysisImpact").textContent = prediction.impact;
        document.getElementById("confidenceValue").textContent = prediction.confidence + "%";
        document.getElementById("confidenceBar").style.width = prediction.confidence + "%";
        document.getElementById("recommendationText").textContent = prediction.recommendation;

        renderFactors(prediction.factors);
    }

    function showToast(message) {
        toastMessage.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }

    function openDetails(prediction) {
        document.getElementById("modalTitle").textContent = prediction.title;
        document.getElementById("modalDescription").textContent = prediction.description;

        document.getElementById("modalInfo").innerHTML = `
            <strong>Shipment:</strong> ${prediction.id}<br>
            <strong>Disruption:</strong> ${prediction.type}<br>
            <strong>Probability:</strong> ${prediction.probability}%<br>
            <strong>Risk level:</strong> ${prediction.risk}<br>
            <strong>Estimated impact:</strong> ${prediction.impact}<br>
            <strong>Possible delay:</strong> ${prediction.delay}<br><br>
            <strong>Suggested action:</strong><br>${prediction.recommendation}
        `;

        modal.classList.add("open");
    }

    tableBody.addEventListener("click", event => {
        const button = event.target.closest(".view-button");
        if (!button) return;

        const prediction = predictions.find(item => item.id === button.dataset.id);
        if (!prediction) return;

        selectPrediction(prediction);
        openDetails(prediction);
    });

    searchInput.addEventListener("input", renderTable);
    riskFilter.addEventListener("change", renderTable);

    runButton.addEventListener("click", () => {
        if (runButton.disabled) return;

        runButton.disabled = true;
        runButton.innerHTML = "<span>◌</span> Analyzing signals...";

        setTimeout(() => {
            const newPrediction = {
                id: "SYN-" + (2080 + predictions.length),
                product: "Network Components",
                route: "Taipei → Chennai",
                type: "Weather & route risk",
                symbol: "☼",
                category: "weather",
                probability: 76,
                risk: "High",
                impact: "$14,600",
                delay: "2–3 days",
                confidence: 89,
                title: "Weather and route disruption",
                description: "The demonstration analysis detected a possible combination of weather and route-related risks that may affect the planned delivery.",
                recommendation: "Review alternative routes, request an updated carrier schedule and notify the receiving team about the potential delay.",
                factors: [
                    ["☼", "weather", "Weather exposure", "Possible adverse weather on route", "High"],
                    ["⌖", "route", "Route conditions", "Transit route may need review", "Medium"],
                    ["♙", "supplier", "Supplier reliability", "No major supplier concern in sample", "Low"],
                    ["▦", "inventory", "Inventory exposure", "Review buffer stock before arrival", "Medium"]
                ]
            };

            predictions.unshift(newPrediction);

            document.getElementById("totalPredictions").textContent =
                Number(document.getElementById("totalPredictions").textContent) + 1;

            document.getElementById("highRiskCount").textContent =
                Number(document.getElementById("highRiskCount").textContent) + 1;

            document.getElementById("riskTotal").textContent =
                Number(document.getElementById("riskTotal").textContent) + 1;

            document.getElementById("lastUpdated").textContent = "Updated just now";

            searchInput.value = "";
            riskFilter.value = "all";

            renderTable();
            selectPrediction(newPrediction);

            runButton.disabled = false;
            runButton.innerHTML = "<span>✳</span> Run AI Prediction";

            showToast("Demo prediction generated successfully.");
        }, 1300);
    });

    document.getElementById("closeModal").addEventListener("click", () => {
        modal.classList.remove("open");
    });

    document.getElementById("modalDone").addEventListener("click", () => {
        modal.classList.remove("open");
    });

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("open");
        }
    });

    document.getElementById("recommendationButton").addEventListener("click", () => {
        openDetails(selectedPrediction);
    });

    document.getElementById("notificationButton").addEventListener("click", () => {
        showToast("You are viewing the AI prediction page.");
    });

    renderTable();
    selectPrediction(selectedPrediction);
});
