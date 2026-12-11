
document.addEventListener("DOMContentLoaded", () => {

    // Demo shipment records
    let shipments = [
        {
            id: "SYN-1001",
            product: "Electronic Components",
            supplier: "TechSource Ltd.",
            destination: "Chennai, India",
            transport: "Air Freight",
            date: "2026-12-12",
            priority: "High",
            status: "In Transit"
        },
        {
            id: "SYN-1002",
            product: "Industrial Machinery",
            supplier: "Global Machines",
            destination: "Mumbai, India",
            transport: "Sea Freight",
            date: "2026-12-10",
            priority: "Medium",
            status: "Delivered"
        },
        {
            id: "SYN-1003",
            product: "Automotive Parts",
            supplier: "AutoParts Group",
            destination: "Bengaluru, India",
            transport: "Road",
            date: "2026-12-09",
            priority: "High",
            status: "Delayed"
        },
        {
            id: "SYN-1004",
            product: "Medical Equipment",
            supplier: "MedSupply Co.",
            destination: "Hyderabad, India",
            transport: "Air Freight",
            date: "2026-12-14",
            priority: "High",
            status: "At Risk"
        },
        {
            id: "SYN-1005",
            product: "Textile Materials",
            supplier: "Fabric World",
            destination: "Coimbatore, India",
            transport: "Road",
            date: "2026-12-15",
            priority: "Low",
            status: "Pending"
        },
        {
            id: "SYN-1006",
            product: "Computer Accessories",
            supplier: "Digital Parts Inc.",
            destination: "Delhi, India",
            transport: "Rail",
            date: "2026-12-13",
            priority: "Medium",
            status: "In Transit"
        },
        {
            id: "SYN-1007",
            product: "Packaging Materials",
            supplier: "PackPro Industries",
            destination: "Pune, India",
            transport: "Road",
            date: "2026-12-11",
            priority: "Low",
            status: "Delivered"
        }
    ];

    const tableBody = document.getElementById("shipmentTableBody");
    const searchInput = document.getElementById("searchInput");
    const statusFilter = document.getElementById("statusFilter");
    const priorityFilter = document.getElementById("priorityFilter");

    const shipmentModal = document.getElementById("shipmentModal");
    const detailsModal = document.getElementById("detailsModal");
    const shipmentForm = document.getElementById("shipmentForm");

    let editingId = null;

    // Escape user-entered values before inserting them into HTML.
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    function formatDate(dateString) {
        if (!dateString) return "Not set";

        const date = new Date(dateString + "T00:00:00");

        if (Number.isNaN(date.getTime())) return dateString;

        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    function statusClass(status) {
        const classes = {
            "In Transit": "status-in-transit",
            "Delivered": "status-delivered",
            "Delayed": "status-delayed",
            "At Risk": "status-at-risk",
            "Pending": "status-pending"
        };

        return classes[status] || "status-pending";
    }

    function priorityClass(priority) {
        return `priority-${String(priority).toLowerCase()}`;
    }

    function getFilteredShipments() {
        const query = searchInput.value.trim().toLowerCase();
        const status = statusFilter.value;
        const priority = priorityFilter.value;

        return shipments.filter(shipment => {
            const searchable = [
                shipment.id,
                shipment.product,
                shipment.supplier,
                shipment.destination,
                shipment.transport
            ].join(" ").toLowerCase();

            const matchesSearch = searchable.includes(query);
            const matchesStatus = status === "all" || shipment.status === status;
            const matchesPriority = priority === "all" || shipment.priority === priority;

            return matchesSearch && matchesStatus && matchesPriority;
        });
    }

    function renderTable() {
        const filtered = getFilteredShipments();

        document.getElementById("recordCount").textContent =
            `${filtered.length} records`;

        document.getElementById("tableSummary").textContent =
            `Showing ${filtered.length} of ${shipments.length} shipments`;

        if (filtered.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="7" class="empty-row">
                        No shipments found. Try changing your search or filters.
                    </td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = filtered.map(shipment => `
            <tr>
                <td>
                    <span class="shipment-id">${escapeHTML(shipment.id)}</span>
                    <span class="cell-subtext">${escapeHTML(shipment.supplier)}</span>
                </td>
                <td>
                    <span class="product-name">${escapeHTML(shipment.product)}</span>
                    <span class="cell-subtext">${escapeHTML(shipment.destination)}</span>
                </td>
                <td>${escapeHTML(shipment.transport)}</td>
                <td>${formatDate(shipment.date)}</td>
                <td>
                    <span class="priority-badge ${priorityClass(shipment.priority)}">
                        ${escapeHTML(shipment.priority)}
                    </span>
                </td>
                <td>
                    <span class="status-badge ${statusClass(shipment.status)}">
                        ${escapeHTML(shipment.status)}
                    </span>
                </td>
                <td>
                    <div class="action-group">
                        <button class="row-action" data-action="view"
                            data-id="${escapeHTML(shipment.id)}"
                            title="View details" aria-label="View details">⌕</button>
                        <button class="row-action" data-action="edit"
                            data-id="${escapeHTML(shipment.id)}"
                            title="Edit shipment" aria-label="Edit shipment">✎</button>
                        <button class="row-action" data-action="delete"
                            data-id="${escapeHTML(shipment.id)}"
                            title="Delete shipment" aria-label="Delete shipment">×</button>
                    </div>
                </td>
            </tr>
        `).join("");
    }

    // Update statistics
    function updateStatistics() {
        const total = shipments.length;
        const transit = shipments.filter(s => s.status === "In Transit").length;
        const delivered = shipments.filter(s => s.status === "Delivered").length;
        const risk = shipments.filter(s =>
            s.status === "Delayed" || s.status === "At Risk"
        ).length;

        document.getElementById("totalCount").textContent = total;
        document.getElementById("transitCount").textContent = transit;
        document.getElementById("deliveredCount").textContent = delivered;
        document.getElementById("riskCount").textContent = risk;

        const healthy = total > 0
            ? Math.round(((total - risk) / total) * 100)
            : 0;

        document.getElementById("healthPercentage").textContent = `${healthy}%`;
        document.getElementById("healthProgress").style.width = `${healthy}%`;

        renderAttentionList();
    }

    // Show delayed and at-risk records
    function renderAttentionList() {
        const attentionList = document.getElementById("attentionList");

        const attention = shipments.filter(s =>
            s.status === "Delayed" || s.status === "At Risk"
        );

        if (attention.length === 0) {
            attentionList.innerHTML =
                `<p class="no-attention">No delayed or at-risk shipments in the current records.</p>`;
            return;
        }

        attentionList.innerHTML = attention.slice(0, 4).map(shipment => `
            <div class="attention-item">
                <strong>${escapeHTML(shipment.id)} · ${escapeHTML(shipment.status)}</strong>
                <small>${escapeHTML(shipment.product)} — ${escapeHTML(shipment.destination)}</small>
            </div>
        `).join("");
    }

    function refreshPage() {
        renderTable();
        updateStatistics();
    }

    // Toast message
    let toastTimer;

    function showToast(message) {
        const toast = document.getElementById("toast");

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2600);
    }

    // Open and close add/edit modal
    function openShipmentModal(shipment = null) {
        shipmentForm.reset();

        editingId = shipment ? shipment.id : null;

        document.getElementById("modalTitle").textContent =
            shipment ? "Edit shipment" : "Add new shipment";

        document.getElementById("saveShipmentButton").textContent =
            shipment ? "Update shipment" : "Save shipment";

        if (shipment) {
            document.getElementById("shipmentId").value = shipment.id;
            document.getElementById("shipmentId").readOnly = true;
            document.getElementById("productName").value = shipment.product;
            document.getElementById("supplierName").value = shipment.supplier;
            document.getElementById("destination").value = shipment.destination;
            document.getElementById("transportMethod").value = shipment.transport;
            document.getElementById("expectedDate").value = shipment.date;
            document.getElementById("shipmentPriority").value = shipment.priority;
            document.getElementById("shipmentStatus").value = shipment.status;
        } else {
            document.getElementById("shipmentId").readOnly = false;
        }

        shipmentModal.classList.add("show");
    }

    function closeShipmentModal() {
        shipmentModal.classList.remove("show");
        shipmentForm.reset();
        editingId = null;
        document.getElementById("shipmentId").readOnly = false;
    }

    document.getElementById("addShipmentButton").addEventListener("click", () => {
        openShipmentModal();
    });

    document.getElementById("quickAddButton").addEventListener("click", () => {
        openShipmentModal();
    });

    document.getElementById("closeModal").addEventListener("click", closeShipmentModal);
    document.getElementById("cancelModal").addEventListener("click", closeShipmentModal);

    // Save new or edited shipment
    shipmentForm.addEventListener("submit", event => {
        event.preventDefault();

        const shipment = {
            id: document.getElementById("shipmentId").value.trim(),
            product: document.getElementById("productName").value.trim(),
            supplier: document.getElementById("supplierName").value.trim(),
            destination: document.getElementById("destination").value.trim(),
            transport: document.getElementById("transportMethod").value,
            date: document.getElementById("expectedDate").value,
            priority: document.getElementById("shipmentPriority").value,
            status: document.getElementById("shipmentStatus").value
        };

        if (Object.values(shipment).some(value => !value)) {
            showToast("Please complete all shipment fields.");
            return;
        }

        if (editingId) {
            const index = shipments.findIndex(s => s.id === editingId);

            if (index !== -1) {
                shipments[index] = shipment;
                showToast("Shipment updated successfully.");
            }
        } else {
            const duplicate = shipments.some(s =>
                s.id.toLowerCase() === shipment.id.toLowerCase()
            );

            if (duplicate) {
                showToast("This shipment ID already exists.");
                return;
            }

            shipments.unshift(shipment);
            showToast("New shipment added successfully.");
        }

        closeShipmentModal();
        refreshPage();
    });

    // View shipment details
    function viewShipment(id) {
        const shipment = shipments.find(s => s.id === id);

        if (!shipment) return;

        document.getElementById("detailsSubtitle").textContent = shipment.id;

        const fields = [
            ["Shipment ID", shipment.id],
            ["Product", shipment.product],
            ["Supplier", shipment.supplier],
            ["Destination", shipment.destination],
            ["Transport", shipment.transport],
            ["Expected delivery", formatDate(shipment.date)],
            ["Priority", shipment.priority],
            ["Status", shipment.status]
        ];

        document.getElementById("detailsContent").innerHTML = fields.map(([label, value]) => `
            <div class="detail-box">
                <small>${escapeHTML(label)}</small>
                <strong>${escapeHTML(value)}</strong>
            </div>
        `).join("");

        detailsModal.classList.add("show");
    }

    document.getElementById("closeDetailsModal").addEventListener("click", () => {
        detailsModal.classList.remove("show");
    });

    // Table actions
    tableBody.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const id = button.dataset.id;
        const action = button.dataset.action;
        const shipment = shipments.find(s => s.id === id);

        if (!shipment) return;

        if (action === "view") {
            viewShipment(id);
        }

        if (action === "edit") {
            openShipmentModal(shipment);
        }

        if (action === "delete") {
            const confirmed = window.confirm(
                `Are you sure you want to delete shipment ${id}?`
            );

            if (confirmed) {
                shipments = shipments.filter(s => s.id !== id);
                refreshPage();
                showToast("Shipment deleted successfully.");
            }
        }
    });

    // Search and filters
    searchInput.addEventListener("input", renderTable);
    statusFilter.addEventListener("change", renderTable);
    priorityFilter.addEventListener("change", renderTable);

    document.getElementById("clearFiltersButton").addEventListener("click", () => {
        searchInput.value = "";
        statusFilter.value = "all";
        priorityFilter.value = "all";
        renderTable();
    });

    document.getElementById("refreshButton").addEventListener("click", () => {
        refreshPage();
        showToast("Shipment records refreshed.");
    });

    // Export visible records as CSV
    function exportCSV() {
        const records = getFilteredShipments();

        if (records.length === 0) {
            showToast("There are no records to export.");
            return;
        }

        const headers = [
            "Shipment ID",
            "Product",
            "Supplier",
            "Destination",
            "Transport",
            "Expected Delivery",
            "Priority",
            "Status"
        ];

        const rows = records.map(s => [
            s.id,
            s.product,
            s.supplier,
            s.destination,
            s.transport,
            s.date,
            s.priority,
            s.status
        ]);

        const csvValue = value =>
            `"${String(value ?? "").replace(/"/g, '""')}"`;

        const csv = [headers, ...rows]
            .map(row => row.map(csvValue).join(","))
            .join("\r\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "syntrix-shipments.csv";
        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

        showToast("Shipment CSV exported successfully.");
    }

    document.getElementById("exportButton").addEventListener("click", exportCSV);
    document.getElementById("quickExportButton").addEventListener("click", exportCSV);

    // Close modals when clicking outside
    [shipmentModal, detailsModal].forEach(modal => {
        modal.addEventListener("click", event => {
            if (event.target === modal) {
                modal.classList.remove("show");
            }
        });
    });

    // Placeholder navigation for pages not built yet
    document.querySelectorAll("[data-coming]").forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();
            showToast(`${link.dataset.coming} page is not built yet.`);
        });
    });

    document.getElementById("notificationButton").addEventListener("click", () => {
        showToast("Notification centre will be connected later.");
    });

    // Search shortcut
    document.addEventListener("keydown", event => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            searchInput.focus();
        }

        if (event.key === "Escape") {
            closeShipmentModal();
            detailsModal.classList.remove("show");
        }
    });

    // Initial page rendering
    refreshPage();

});
