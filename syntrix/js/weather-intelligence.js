
document.addEventListener("DOMContentLoaded", () => {
    const shipments = [
        {
            id: "SYN-2048",
            route: "Shanghai → Chennai",
            condition: "Heavy rainfall",
            symbol: "☂",
            type: "rain",
            risk: "High",
            delay: "2–4 days",
            description: "Heavy rainfall along the destination route may slow road transportation and affect the planned delivery schedule.",
            recommendation: "Review alternative routes, contact the logistics partner and inform the receiving team about the possible delay."
        },
        {
            id: "SYN-2052",
            route: "Singapore → Mumbai",
            condition: "Strong winds",
            symbol: "≋",
            type: "wind",
            risk: "Medium",
            delay: "1–2 days",
            description: "Strong wind conditions may affect cargo handling and transport schedules along the route.",
            recommendation: "Confirm transport conditions with the carrier and monitor weather updates before dispatch."
        },
        {
            id: "SYN-2061",
            route: "Colombo → Chennai",
            condition: "Thunderstorms",
            symbol: "ϟ",
            type: "storm",
            risk: "High",
            delay: "2–3 days",
            description: "Thunderstorm activity may interrupt transport operations and increase delivery uncertainty.",
            recommendation: "Check alternative transport arrangements and prepare a revised estimated delivery schedule."
        },
        {
            id: "SYN-2070",
            route: "Tokyo → Bengaluru",
            condition: "Cloudy conditions",
            symbol: "☁",
            type: "cloud",
            risk: "Low",
            delay: "No major delay",
            description: "Cloudy conditions are currently associated with a low weather exposure level in this sample scenario.",
            recommendation: "Continue routine shipment monitoring and confirm the next scheduled carrier update."
        },
        {
            id: "SYN-2084",
            route: "Mumbai → Hyderabad",
            condition: "Heavy rainfall",
            symbol: "☂",
            type: "rain",
            risk: "Medium",
            delay: "1–2 days",
            description: "Rainfall may reduce road speed and create temporary delays along the transport corridor.",
            recommendation: "Check road conditions and allow additional transit time if the weather situation worsens."
        }
    ];

    const tableBody = document.getElementById("shipmentTableBody");
    const searchInput = document.getElementById("shipmentSearch");
    const riskFilter = document.getElementById("shipmentRiskFilter");
    const emptyState = document.getElementById("emptyState");
    const shipmentCount = document.getElementById("shipmentCount");
    const modal = document.getElementById("shipmentModal");
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");

    let toastTimer;

    function renderShipments() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        const selectedRisk = riskFilter.value;

        const filtered = shipments.filter(shipment => {
            const matchesSearch =
                shipment.id.toLowerCase().includes(searchTerm) ||
                shipment.route.toLowerCase().includes(searchTerm) ||
                shipment.condition.toLowerCase().includes(searchTerm);

            const matchesRisk =
                selectedRisk === "all" || shipment.risk === selectedRisk;

            return matchesSearch && matchesRisk;
        });

        tableBody.innerHTML = filtered.map(shipment => `
            <tr>
                <td><span class="shipment-id">${shipment.id}</span></td>
                <td><span class="route-cell">${shipment.route}</span></td>
                <td>
                    <div class="condition-cell">
                        <span class="condition-symbol condition-${shipment.type}">${shipment.symbol}</span>
                        ${shipment.condition}
                    </div>
                </td>
                <td><span class="risk-pill ${shipment.risk.toLowerCase()}-pill">${shipment.risk.toUpperCase()}</span></td>
                <td><span class="delay-value">${shipment.delay}</span></td>
                <td><button class="view-button" data-id="${shipment.id}">View details ↗</button></td>
            </tr>
        `).join("");

        emptyState.hidden = filtered.length !== 0;
        shipmentCount.textContent = `Showing ${filtered.length} of ${shipments.length} shipments`;
    }

    function showToast(message) {
        toastMessage.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }

    function openShipmentDetails(shipment) {
        document.getElementById("modalTitle").textContent = shipment.id + " · " + shipment.condition;

        document.getElementById("modalDescription").textContent = shipment.description;

        document.getElementById("modalInfo").innerHTML = `
            <strong>Shipment ID:</strong> ${shipment.id}<br>
            <strong>Route:</strong> ${shipment.route}<br>
            <strong>Weather condition:</strong> ${shipment.condition}<br>
            <strong>Risk level:</strong> ${shipment.risk}<br>
            <strong>Estimated delay:</strong> ${shipment.delay}<br><br>
            <strong>Suggested preventive action:</strong><br>
            ${shipment.recommendation}
        `;

        modal.classList.add("open");
    }

    tableBody.addEventListener("click", event => {
        const button = event.target.closest(".view-button");
        if (!button) return;

        const shipment = shipments.find(item => item.id === button.dataset.id);
        if (shipment) openShipmentDetails(shipment);
    });

    searchInput.addEventListener("input", renderShipments);
    riskFilter.addEventListener("change", renderShipments);

    document.getElementById("refreshButton").addEventListener("click", () => {
        const button = document.getElementById("refreshButton");

        if (button.disabled) return;

        button.disabled = true;
        button.innerHTML = "<span>◌</span> Refreshing...";

        setTimeout(() => {
            const now = new Date();

            document.getElementById("lastUpdated").textContent =
                "Sample data · Updated " +
                now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

            button.disabled = false;
            button.innerHTML = "<span>⟳</span> Refresh Analysis";

            renderShipments();
            showToast("Sample weather analysis refreshed.");
        }, 900);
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

    document.getElementById("viewRecommendations").addEventListener("click", () => {
        document.getElementById("modalTitle").textContent =
            "AI Weather Preventive Recommendations";

        document.getElementById("modalDescription").textContent =
            "These are sample preventive actions to help reduce weather-related supply chain disruption.";

        document.getElementById("modalInfo").innerHTML = `
            <strong>01 · Alternative routing</strong><br>
            Review alternative routes for shipments exposed to heavy rainfall.<br><br>
            <strong>02 · Carrier coordination</strong><br>
            Notify logistics partners about possible weather-related delays.<br><br>
            <strong>03 · Inventory protection</strong><br>
            Check temperature-sensitive inventory during extreme heat conditions.<br><br>
            <strong>04 · Shipment monitoring</strong><br>
            Increase monitoring for routes with high weather exposure.
        `;

        modal.classList.add("open");
    });

    document.getElementById("notificationButton").addEventListener("click", () => {
        showToast("You are viewing Weather Intelligence.");
    });

    renderShipments();
});
