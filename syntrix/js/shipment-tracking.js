
document.addEventListener("DOMContentLoaded", () => {

    // Demonstration shipment data
    const shipmentData = {
        "SYN-1001": {
            id: "SYN-1001",
            product: "Electronic Components",
            supplier: "TechSource Ltd.",
            origin: "Chennai",
            destination: "Mumbai",
            currentLocation: "Bengaluru",
            date: "2026-12-12",
            created: "08 Dec 2026 · 08:30 AM",
            transport: "Air Freight",
            priority: "High",
            status: "In Transit",
            reference: "TRK-1001",
            progress: 65,
            message: "Shipment is moving towards its destination.",
            intelligence: "This shipment is currently in transit. Continue monitoring its delivery progress.",
            events: [
                {
                    title: "Shipment created",
                    description: "Shipment information registered in the system.",
                    time: "08 Dec · 08:30 AM",
                    state: "completed"
                },
                {
                    title: "Picked up by carrier",
                    description: "Shipment collected from the supplier.",
                    time: "08 Dec · 10:15 AM",
                    state: "completed"
                },
                {
                    title: "Departed from origin",
                    description: "Shipment dispatched from Chennai.",
                    time: "09 Dec · 06:00 AM",
                    state: "completed"
                },
                {
                    title: "In transit",
                    description: "Shipment is currently moving towards Mumbai.",
                    time: "10 Dec · 11:30 AM",
                    state: "current"
                },
                {
                    title: "Out for delivery",
                    description: "Awaiting arrival at the destination.",
                    time: "Upcoming",
                    state: "upcoming"
                },
                {
                    title: "Delivered",
                    description: "Final delivery confirmation pending.",
                    time: "Upcoming",
                    state: "upcoming"
                }
            ]
        },

        "SYN-1002": {
            id: "SYN-1002",
            product: "Industrial Machinery",
            supplier: "Global Machines",
            origin: "Singapore",
            destination: "Mumbai",
            currentLocation: "Mumbai",
            date: "2026-12-10",
            created: "05 Dec 2026 · 09:00 AM",
            transport: "Sea Freight",
            priority: "Medium",
            status: "Delivered",
            reference: "TRK-1002",
            progress: 100,
            message: "Shipment successfully reached its destination.",
            intelligence: "This demonstration shipment has been marked as delivered. Its journey is complete.",
            events: [
                {
                    title: "Shipment created",
                    description: "Shipment registered by the supplier.",
                    time: "05 Dec · 09:00 AM",
                    state: "completed"
                },
                {
                    title: "Cargo collected",
                    description: "Machinery loaded for international transport.",
                    time: "05 Dec · 01:00 PM",
                    state: "completed"
                },
                {
                    title: "Departed from origin",
                    description: "Shipment departed from Singapore.",
                    time: "06 Dec · 07:30 AM",
                    state: "completed"
                },
                {
                    title: "Arrived at destination",
                    description: "Shipment reached Mumbai.",
                    time: "09 Dec · 04:00 PM",
                    state: "completed"
                },
                {
                    title: "Delivered",
                    description: "Shipment delivery successfully completed.",
                    time: "10 Dec · 11:00 AM",
                    state: "current"
                }
            ]
        },

        "SYN-1003": {
            id: "SYN-1003",
            product: "Automotive Parts",
            supplier: "AutoParts Group",
            origin: "Pune",
            destination: "Bengaluru",
            currentLocation: "Hubballi",
            date: "2026-12-09",
            created: "06 Dec 2026 · 08:00 AM",
            transport: "Road",
            priority: "High",
            status: "Delayed",
            reference: "TRK-1003",
            progress: 48,
            message: "Shipment delivery is delayed and requires attention.",
            intelligence: "This shipment is marked as delayed in the demonstration data. Review the delivery schedule and contact the carrier if necessary.",
            events: [
                {
                    title: "Shipment created",
                    description: "Shipment registered by the supplier.",
                    time: "06 Dec · 08:00 AM",
                    state: "completed"
                },
                {
                    title: "Picked up",
                    description: "Automotive parts collected from Pune.",
                    time: "06 Dec · 10:00 AM",
                    state: "completed"
                },
                {
                    title: "Departed from origin",
                    description: "Shipment started its road journey.",
                    time: "07 Dec · 07:30 AM",
                    state: "completed"
                },
                {
                    title: "Delivery delay reported",
                    description: "Expected delivery schedule has been affected.",
                    time: "08 Dec · 02:00 PM",
                    state: "current"
                },
                {
                    title: "Delivered",
                    description: "Final delivery confirmation pending.",
                    time: "Pending",
                    state: "upcoming"
                }
            ]
        }
    };

    const searchInput = document.getElementById("shipmentSearch");
    const trackButton = document.getElementById("trackButton");
    const toast = document.getElementById("toast");

    let toastTimer;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2600);
    }

    function formatDate(dateString) {
        const date = new Date(dateString + "T00:00:00");

        if (Number.isNaN(date.getTime())) {
            return dateString;
        }

        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    function getStatusClass(status) {
        const classes = {
            "In Transit": "",
            "Delivered": "delivered",
            "Delayed": "delayed",
            "At Risk": "at-risk",
            "Pending": "pending"
        };

        return classes[status] || "";
    }

    function getTransportIcon(transport) {
        const icons = {
            "Air Freight": "✈",
            "Sea Freight": "⚓",
            "Road": "▰",
            "Rail": "▤"
        };

        return icons[transport] || "⇄";
    }

    function getProgressDescription(status) {
        const descriptions = {
            "In Transit": "Shipment is moving towards its destination.",
            "Delivered": "Shipment delivery has been completed.",
            "Delayed": "Shipment is delayed and needs monitoring.",
            "At Risk": "Shipment requires additional attention.",
            "Pending": "Shipment is waiting to begin its journey."
        };

        return descriptions[status] || "Shipment progress information.";
    }

    // Update shipment summary
    function renderSummary(shipment) {
        document.getElementById("shipmentCode").textContent = shipment.id;
        document.getElementById("shipmentProduct").textContent = shipment.product;
        document.getElementById("shipmentSupplier").textContent =
            `Supplied by ${shipment.supplier}`;

        const statusElement = document.getElementById("shipmentStatus");
        statusElement.textContent = shipment.status;
        statusElement.className = `status-badge ${getStatusClass(shipment.status)}`;

        document.getElementById("expectedDelivery").textContent =
            formatDate(shipment.date);

        document.getElementById("deliveryMessage").textContent =
            shipment.status === "Delivered"
                ? "Delivery completed"
                : shipment.status === "Delayed"
                    ? "Delivery requires attention"
                    : "Estimated arrival date";

        document.getElementById("progressPercentage").textContent =
            `${shipment.progress}%`;

        document.getElementById("progressFill").style.width =
            `${shipment.progress}%`;

        document.getElementById("progressDescription").textContent =
            getProgressDescription(shipment.status);
    }

    // Update route visualization
    function renderRoute(shipment) {
        document.getElementById("originName").textContent = shipment.origin;
        document.getElementById("destinationName").textContent = shipment.destination;
        document.getElementById("currentLocation").textContent =
            shipment.status === "Delivered"
                ? shipment.destination
                : shipment.currentLocation;

        const route = document.getElementById("routeActive");

        // Visual route progress only; this is not GPS positioning.
        const offset = 1000 - (shipment.progress * 10);

        route.style.strokeDashoffset = Math.max(0, offset);
    }

    // Update tracking timeline
    function renderTimeline(shipment) {
        const timeline = document.getElementById("timeline");

        document.getElementById("eventCount").textContent =
            `${shipment.events.length} EVENTS`;

        timeline.innerHTML = shipment.events.map((event, index) => {
            const marker = event.state === "completed"
                ? "✓"
                : event.state === "current"
                    ? "●"
                    : "○";

            return `
                <div class="timeline-item ${event.state}">
                    <div class="timeline-marker">${marker}</div>
                    <div class="timeline-content">
                        <strong>${event.title}</strong>
                        <p>${event.description}</p>
                    </div>
                    <span class="timeline-time">${event.time}</span>
                </div>
            `;
        }).join("");
    }

    // Update shipment information
    function renderFacts(shipment) {
        const facts = [
            ["Shipment ID", shipment.id],
            ["Product", shipment.product],
            ["Supplier", shipment.supplier],
            ["Origin", shipment.origin],
            ["Destination", shipment.destination],
            ["Created on", formatDate(shipment.created.split(" · ")[0])],
            ["Expected delivery", formatDate(shipment.date)]
        ];

        document.getElementById("factsList").innerHTML = facts.map(([label, value]) => `
            <div class="fact-row">
                <span>${label}</span>
                <strong>${value}</strong>
            </div>
        `).join("");
    }

    // Update transport information
    function renderTransport(shipment) {
        document.getElementById("transportIcon").textContent =
            getTransportIcon(shipment.transport);

        document.getElementById("transportName").textContent =
            shipment.transport;

        document.getElementById("priorityValue").textContent =
            shipment.priority;

        document.getElementById("supplierValue").textContent =
            shipment.supplier;

        document.getElementById("trackingReference").textContent =
            shipment.reference;

        const priorityElement = document.getElementById("priorityValue");

        if (shipment.priority === "High") {
            priorityElement.style.color = "var(--red)";
        } else if (shipment.priority === "Medium") {
            priorityElement.style.color = "var(--yellow)";
        } else {
            priorityElement.style.color = "var(--lime)";
        }
    }

    // Update intelligence message
    function renderIntelligence(shipment) {
        document.getElementById("intelligenceMessage").textContent =
            shipment.intelligence;
    }

    // Render the complete shipment page
    function renderShipment(shipment) {
        renderSummary(shipment);
        renderRoute(shipment);
        renderTimeline(shipment);
        renderFacts(shipment);
        renderTransport(shipment);
        renderIntelligence(shipment);

        document.getElementById("searchHint").textContent =
            `Showing tracking information for ${shipment.id}.`;
    }

    // Search shipment
    function trackShipment() {
        const id = searchInput.value.trim().toUpperCase();

        if (!id) {
            showToast("Please enter a shipment ID.");
            searchInput.focus();
            return;
        }

        const shipment = shipmentData[id];

        if (!shipment) {
            showToast("Shipment not found. Try SYN-1001, SYN-1002 or SYN-1003.");
            return;
        }

        renderShipment(shipment);
        searchInput.value = shipment.id;
        showToast(`Tracking details loaded for ${shipment.id}.`);
    }

    trackButton.addEventListener("click", trackShipment);

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            trackShipment();
        }
    });

    // Placeholder links for pages not yet created
    document.querySelectorAll("[data-coming]").forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();
            showToast(`${link.dataset.coming} page is not built yet.`);
        });
    });

    document.getElementById("notificationButton").addEventListener("click", () => {
        showToast("Notification centre will be connected later.");
    });

    // Load the first demonstration shipment
    renderShipment(shipmentData["SYN-1001"]);

});
