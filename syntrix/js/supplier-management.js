
// ==========================================
// SYNTRIX - SUPPLIER MANAGEMENT
// ==========================================


// SAMPLE SUPPLIER DATA

let suppliers = [
    {
        id: "SUP-001",
        name: "Global Components Ltd.",
        location: "Singapore",
        category: "Electronics",
        performance: 72,
        risk: "High",
        status: "Active"
    },
    {
        id: "SUP-002",
        name: "Pacific Raw Materials",
        location: "Japan",
        category: "Raw Materials",
        performance: 86,
        risk: "Medium",
        status: "Active"
    },
    {
        id: "SUP-003",
        name: "TechNova Industries",
        location: "Germany",
        category: "Technology",
        performance: 98,
        risk: "Low",
        status: "Active"
    },
    {
        id: "SUP-004",
        name: "Eastern Logistics Co.",
        location: "India",
        category: "Logistics",
        performance: 82,
        risk: "Medium",
        status: "Active"
    },
    {
        id: "SUP-005",
        name: "Alpha Electronics",
        location: "South Korea",
        category: "Electronics",
        performance: 96,
        risk: "Low",
        status: "Active"
    },
    {
        id: "SUP-006",
        name: "Prime Industrial Supply",
        location: "USA",
        category: "Manufacturing",
        performance: 91,
        risk: "Low",
        status: "Inactive"
    }
];


// ELEMENTS

const tableBody = document.getElementById("supplierTableBody");

const searchInput = document.getElementById("supplierSearch");

const riskFilter = document.getElementById("riskFilter");

const statusFilter = document.getElementById("statusFilter");

const emptyState = document.getElementById("emptyState");

const resultCount = document.getElementById("resultCount");

const modal = document.getElementById("supplierModal");

const supplierForm = document.getElementById("supplierForm");


// ESCAPE USER INPUT BEFORE DISPLAYING HTML

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}


// DISPLAY SUPPLIERS

function displaySuppliers() {

    const searchValue = searchInput.value.toLowerCase();

    const selectedRisk = riskFilter.value;

    const selectedStatus = statusFilter.value;

    const filteredSuppliers = suppliers.filter(supplier => {

        const matchesSearch =
            supplier.name.toLowerCase().includes(searchValue) ||
            supplier.id.toLowerCase().includes(searchValue) ||
            supplier.location.toLowerCase().includes(searchValue);

        const matchesRisk =
            selectedRisk === "all" ||
            supplier.risk === selectedRisk;

        const matchesStatus =
            selectedStatus === "all" ||
            supplier.status === selectedStatus;

        return matchesSearch && matchesRisk && matchesStatus;

    });


    tableBody.innerHTML = "";


    filteredSuppliers.forEach(supplier => {

        const row = document.createElement("tr");

        const safeName = escapeHTML(supplier.name);
        const safeId = escapeHTML(supplier.id);
        const safeLocation = escapeHTML(supplier.location);
        const safeCategory = escapeHTML(supplier.category);

        const initials = supplier.name
            .split(" ")
            .map(word => word[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();

        const riskClass = supplier.risk.toLowerCase();

        const statusClass = supplier.status.toLowerCase();

        row.innerHTML = `

            <td>
                <div class="supplier-name">

                    <div class="supplier-avatar">
                        ${escapeHTML(initials)}
                    </div>

                    <div>
                        <strong>${safeName}</strong>
                        <small>${safeId}</small>
                    </div>

                </div>
            </td>

            <td>${safeLocation}</td>

            <td>${safeCategory}</td>

            <td>
                <div class="performance-cell">

                    ${supplier.performance}%

                    <div class="mini-progress">
                        <span style="width:${supplier.performance}%"></span>
                    </div>

                </div>
            </td>

            <td>
                <span class="risk-badge ${riskClass}">
                    ${supplier.risk} Risk
                </span>
            </td>

            <td>
                <span class="status-badge ${statusClass}">
                    ${supplier.status}
                </span>
            </td>

            <td>
                <button class="view-button"
                    data-supplier-id="${safeId}">
                    View Details →
                </button>
            </td>

        `;

        tableBody.appendChild(row);

    });


    // EMPTY STATE

    emptyState.style.display =
        filteredSuppliers.length === 0 ? "block" : "none";


    resultCount.textContent =
        `Showing ${filteredSuppliers.length} suppliers`;

}


// SEARCH AND FILTER EVENTS

searchInput.addEventListener("input", displaySuppliers);

riskFilter.addEventListener("change", displaySuppliers);

statusFilter.addEventListener("change", displaySuppliers);


// VIEW SUPPLIER DETAILS

tableBody.addEventListener("click", function(event) {

    const button = event.target.closest(".view-button");

    if (!button) return;

    const supplier = suppliers.find(
        item => item.id === button.dataset.supplierId
    );

    if (!supplier) return;

    alert(
        "SUPPLIER DETAILS\n\n" +
        "Supplier ID: " + supplier.id + "\n" +
        "Name: " + supplier.name + "\n" +
        "Location: " + supplier.location + "\n" +
        "Category: " + supplier.category + "\n" +
        "Performance: " + supplier.performance + "%\n" +
        "Risk Level: " + supplier.risk + "\n" +
        "Status: " + supplier.status
    );

});


// OPEN MODAL

document.getElementById("openAddModal")
    .addEventListener("click", function() {

        modal.classList.add("show");

    });


// CLOSE MODAL FUNCTION

function closeModal() {

    modal.classList.remove("show");

}


// CLOSE BUTTONS

document.getElementById("closeModal")
    .addEventListener("click", closeModal);

document.getElementById("cancelModal")
    .addEventListener("click", closeModal);


// CLOSE WHEN CLICKING OUTSIDE MODAL

modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        closeModal();
    }

});


// UPDATE STATISTICS

function updateStatistics() {

    const total = 248 + Math.max(0, suppliers.length - 6);

    const active =
        216 + suppliers.filter(
            supplier => supplier.status === "Active" &&
            !supplier.id.startsWith("SUP-00")
        ).length;

    const highRisk =
        12 + suppliers.filter(
            supplier => supplier.risk === "High" &&
            !supplier.id.startsWith("SUP-00")
        ).length;

    document.getElementById("totalSuppliers").textContent = total;

    document.getElementById("activeSuppliers").textContent = active;

    document.getElementById("highRiskSuppliers").textContent = highRisk;

}


// ADD NEW SUPPLIER

supplierForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("supplierName").value.trim();

    const location = document.getElementById("supplierLocation").value.trim();

    const category = document.getElementById("supplierCategory").value.trim();

    const performance = Number(
        document.getElementById("supplierPerformance").value
    );

    const risk = document.getElementById("supplierRisk").value;

    const status = document.getElementById("supplierStatus").value;


    if (!name || !location || !category ||
        !Number.isFinite(performance) ||
        performance < 0 || performance > 100) {

        alert("Please enter valid supplier information.");

        return;
    }


    const newSupplier = {

        id: "SUP-" + String(Date.now()).slice(-6),

        name: name,

        location: location,

        category: category,

        performance: performance,

        risk: risk,

        status: status

    };


    suppliers.unshift(newSupplier);


    displaySuppliers();

    updateStatistics();


    supplierForm.reset();

    closeModal();


    alert("New supplier added successfully!");

});


// EXPORT SUPPLIERS TO CSV

document.getElementById("exportCSV")
    .addEventListener("click", function() {

        const headers = [
            "Supplier ID",
            "Supplier Name",
            "Location",
            "Category",
            "Performance",
            "Risk Level",
            "Status"
        ];

        const rows = suppliers.map(supplier => [

            supplier.id,
            supplier.name,
            supplier.location,
            supplier.category,
            supplier.performance + "%",
            supplier.risk,
            supplier.status

        ]);


        function csvEscape(value) {

            return '"' +
                String(value).replace(/"/g, '""') +
                '"';

        }


        const csvContent = [
            headers,
            ...rows
        ].map(row => row.map(csvEscape).join(",")).join("\r\n");


        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "Syntrix_Suppliers.csv";

        link.click();

        URL.revokeObjectURL(url);

});


// INITIAL PAGE LOAD

displaySuppliers();

