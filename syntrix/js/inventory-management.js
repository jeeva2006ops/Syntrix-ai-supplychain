
// ==========================================
// SYNTRIX - INVENTORY MANAGEMENT
// ==========================================


// 1. SAMPLE INVENTORY DATA

let inventory = [

    {
        id: "INV-001",
        name: "Electronic Components",
        category: "Electronics",
        warehouse: "Chennai Warehouse",
        quantity: 850,
        reorder: 200,
        price: 450
    },

    {
        id: "INV-002",
        name: "Industrial Motors",
        category: "Components",
        warehouse: "Mumbai Warehouse",
        quantity: 45,
        reorder: 100,
        price: 2500
    },

    {
        id: "INV-003",
        name: "Copper Raw Materials",
        category: "Raw Materials",
        warehouse: "Delhi Warehouse",
        quantity: 620,
        reorder: 150,
        price: 800
    },

    {
        id: "INV-004",
        name: "Lithium Batteries",
        category: "Electronics",
        warehouse: "Bangalore Warehouse",
        quantity: 0,
        reorder: 100,
        price: 1800
    },

    {
        id: "INV-005",
        name: "Packaging Materials",
        category: "Packaging",
        warehouse: "Chennai Warehouse",
        quantity: 80,
        reorder: 120,
        price: 120
    },

    {
        id: "INV-006",
        name: "Steel Components",
        category: "Components",
        warehouse: "Mumbai Warehouse",
        quantity: 1200,
        reorder: 300,
        price: 650
    },

    {
        id: "INV-007",
        name: "Circuit Boards",
        category: "Electronics",
        warehouse: "Bangalore Warehouse",
        quantity: 0,
        reorder: 80,
        price: 950
    },

    {
        id: "INV-008",
        name: "Aluminium Sheets",
        category: "Raw Materials",
        warehouse: "Delhi Warehouse",
        quantity: 420,
        reorder: 100,
        price: 520
    }

];


// 2. ELEMENT REFERENCES

const tableBody = document.getElementById("inventoryTableBody");

const searchInput = document.getElementById("productSearch");

const categoryFilter = document.getElementById("categoryFilter");

const stockFilter = document.getElementById("stockFilter");

const emptyState = document.getElementById("emptyState");

const resultCount = document.getElementById("resultCount");

const modal = document.getElementById("productModal");

const productForm = document.getElementById("productForm");


// 3. ESCAPE USER INPUT

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

}


// 4. DETERMINE STOCK STATUS

function getStockStatus(product) {

    if (product.quantity === 0) {
        return "Out";
    }

    if (product.quantity <= product.reorder) {
        return "Low";
    }

    return "Healthy";

}


// 5. GET PRODUCT ICON

function getProductIcon(category) {

    const icons = {
        "Electronics": "⌁",
        "Raw Materials": "◆",
        "Components": "⚙",
        "Packaging": "▤"
    };

    return icons[category] || "▣";

}


// 6. DISPLAY INVENTORY

function displayInventory() {

    const searchValue = searchInput.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    const selectedStock = stockFilter.value;


    const filteredInventory = inventory.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.id.toLowerCase().includes(searchValue) ||
            product.warehouse.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const matchesStock =
            selectedStock === "all" ||
            getStockStatus(product) === selectedStock;

        return matchesSearch && matchesCategory && matchesStock;

    });


    tableBody.innerHTML = "";


    filteredInventory.forEach(product => {

        const row = document.createElement("tr");

        const safeName = escapeHTML(product.name);

        const safeId = escapeHTML(product.id);

        const safeCategory = escapeHTML(product.category);

        const safeWarehouse = escapeHTML(product.warehouse);


        const status = getStockStatus(product);

        const statusClass = status.toLowerCase();

        const icon = getProductIcon(product.category);

        const progress = Math.min(
            100,
            Math.round((product.quantity /
                Math.max(product.reorder * 2, 1)) * 100)
        );


        let progressClass = "";

        if (status === "Low") {
            progressClass = "low-fill";
        }

        if (status === "Out") {
            progressClass = "empty-fill";
        }


        const statusText = {
            Healthy: "Healthy",
            Low: "Low Stock",
            Out: "Out of Stock"
        };


        row.innerHTML = `

            <td>

                <div class="product-info">

                    <div class="product-icon">
                        ${icon}
                    </div>

                    <div>
                        <strong>${safeName}</strong>
                        <small>${safeId}</small>
                    </div>

                </div>

            </td>


            <td>${safeCategory}</td>

            <td>${safeWarehouse}</td>


            <td>

                <div class="stock-cell">

                    <span class="stock-number">
                        ${product.quantity.toLocaleString("en-IN")}
                    </span>

                    <div class="stock-progress">

                        <span
                            class="${progressClass}"
                            style="width:${progress}%">
                        </span>

                    </div>

                </div>

            </td>


            <td>${product.reorder}</td>


            <td>

                <span class="stock-badge ${statusClass}">
                    ${statusText[status]}
                </span>

            </td>


            <td>

                <div class="action-buttons">

                    <button class="view-button"
                        data-action="view"
                        data-id="${safeId}">
                        View
                    </button>

                    <button class="adjust-button"
                        data-action="adjust"
                        data-id="${safeId}">
                        Adjust
                    </button>

                </div>

            </td>

        `;


        tableBody.appendChild(row);

    });


    emptyState.style.display =
        filteredInventory.length === 0 ? "block" : "none";


    resultCount.textContent =
        `Showing ${filteredInventory.length} products`;


}


// 7. UPDATE INVENTORY STATISTICS

function updateStatistics() {

    const totalProducts = inventory.length;

    const totalStock = inventory.reduce(
        (sum, product) => sum + product.quantity,
        0
    );

    const lowStock = inventory.filter(
        product => getStockStatus(product) === "Low"
    ).length;

    const outOfStock = inventory.filter(
        product => getStockStatus(product) === "Out"
    ).length;

    const healthyStock = totalProducts - lowStock - outOfStock;


    document.getElementById("totalProducts").textContent =
        totalProducts.toLocaleString("en-IN");

    document.getElementById("totalStock").textContent =
        totalStock.toLocaleString("en-IN");

    document.getElementById("lowStockCount").textContent =
        lowStock;

    document.getElementById("outStockCount").textContent =
        outOfStock;


    // STOCK HEALTH PERCENTAGES

    const healthyPercent = totalProducts
        ? Math.round(healthyStock / totalProducts * 100)
        : 0;

    const lowPercent = totalProducts
        ? Math.round(lowStock / totalProducts * 100)
        : 0;

    const emptyPercent = totalProducts
        ? 100 - healthyPercent - lowPercent
        : 0;


    document.getElementById("healthyPercent").textContent =
        healthyPercent + "%";

    document.getElementById("lowPercent").textContent =
        lowPercent + "%";

    document.getElementById("emptyPercent").textContent =
        emptyPercent + "%";


    document.getElementById("healthTotal").textContent =
        healthyPercent + "%";


    document.querySelector(".health-donut").style.background =
        `conic-gradient(
            var(--lime) 0% ${healthyPercent}%,
            var(--yellow) ${healthyPercent}% ${healthyPercent + lowPercent}%,
            var(--red) ${healthyPercent + lowPercent}% 100%
        )`;


    // INVENTORY VALUE

    const totalValue = inventory.reduce(
        (sum, product) =>
            sum + product.quantity * product.price,
        0
    );


    document.getElementById("inventoryValue").textContent =
        "₹ " + totalValue.toLocaleString("en-IN");

}


// 8. SEARCH AND FILTER EVENTS

searchInput.addEventListener("input", displayInventory);

categoryFilter.addEventListener("change", displayInventory);

stockFilter.addEventListener("change", displayInventory);


// 9. OPEN ADD PRODUCT MODAL

document.getElementById("openAddModal")
    .addEventListener("click", function() {

        productForm.reset();

        document.getElementById("modalTitle").textContent =
            "Add New Product";

        modal.classList.add("show");

    });


// 10. CLOSE MODAL

function closeModal() {

    modal.classList.remove("show");

}

document.getElementById("closeModal")
    .addEventListener("click", closeModal);

document.getElementById("cancelModal")
    .addEventListener("click", closeModal);


modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        closeModal();
    }

});


// 11. ADD NEW PRODUCT

productForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document.getElementById("productName").value.trim();

    const category =
        document.getElementById("productCategory").value;

    const warehouse =
        document.getElementById("productWarehouse").value.trim();

    const quantity = Number(
        document.getElementById("productQuantity").value
    );

    const reorder = Number(
        document.getElementById("productReorder").value
    );

    const price = Number(
        document.getElementById("productPrice").value
    );


    if (
        !name ||
        !warehouse ||
        !Number.isInteger(quantity) ||
        quantity < 0 ||
        !Number.isInteger(reorder) ||
        reorder < 1 ||
        !Number.isFinite(price) ||
        price < 0
    ) {

        alert("Please enter valid product information.");

        return;

    }


    const newProduct = {

        id: "INV-" + String(Date.now()).slice(-6),

        name: name,

        category: category,

        warehouse: warehouse,

        quantity: quantity,

        reorder: reorder,

        price: price

    };


    inventory.unshift(newProduct);


    displayInventory();

    updateStatistics();

    addActivity(
        "add",
        "New product added",
        `${name} · ${quantity} units registered`
    );


    productForm.reset();

    closeModal();


    alert("New product added successfully!");

});


// 12. VIEW AND ADJUST STOCK

tableBody.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;


    const product = inventory.find(
        item => item.id === button.dataset.id
    );

    if (!product) return;


    if (button.dataset.action === "view") {

        alert(

            "INVENTORY DETAILS\n\n" +

            "Product ID: " + product.id + "\n" +

            "Product: " + product.name + "\n" +

            "Category: " + product.category + "\n" +

            "Warehouse: " + product.warehouse + "\n" +

            "Available Stock: " + product.quantity + "\n" +

            "Reorder Level: " + product.reorder + "\n" +

            "Unit Price: ₹" + product.price + "\n" +

            "Total Value: ₹" +
            (product.quantity * product.price).toLocaleString("en-IN") +
            "\n\nStock Status: " + getStockStatus(product)

        );

    }


    if (button.dataset.action === "adjust") {

        const input = prompt(

            `Current stock: ${product.quantity} units.\n\n` +

            "Enter the new total stock quantity:"

        );

        if (input === null || input.trim() === "") {
            return;
        }


        const newQuantity = Number(input);


        if (
            !Number.isInteger(newQuantity) ||
            newQuantity < 0
        ) {

            alert("Please enter a valid non-negative whole number.");

            return;

        }


        const previousQuantity = product.quantity;

        const difference = newQuantity - previousQuantity;


        if (difference === 0) {
            return;
        }


        product.quantity = newQuantity;


        const movement = difference > 0 ? "add" : "remove";

        const movementText = difference > 0
            ? `${difference} units added`
            : `${Math.abs(difference)} units removed`;


        addActivity(
            movement,
            "Stock quantity adjusted",
            `${product.name} · ${movementText}`
        );


        displayInventory();

        updateStatistics();


        alert("Inventory quantity updated successfully!");

    }

});


// 13. RECENT INVENTORY ACTIVITY

function addActivity(type, title, description) {

    const activityList = document.getElementById("activityList");

    const icon = type === "add"
        ? "＋"
        : type === "remove"
            ? "−"
            : "↻";

    const safeTitle = escapeHTML(title);

    const safeDescription = escapeHTML(description);


    const activity = document.createElement("div");

    activity.className = "activity-item";


    activity.innerHTML = `

        <div class="activity-icon ${type}">
            ${icon}
        </div>

        <div class="activity-description">

            <strong>${safeTitle}</strong>

            <p>${safeDescription}</p>

        </div>

        <div class="activity-time">Just now</div>

    `;


    activityList.prepend(activity);


    // Keep the latest 10 activities

    while (activityList.children.length > 10) {
        activityList.lastElementChild.remove();
    }

}


// 14. SHOW LOW STOCK PRODUCTS

document.getElementById("showLowStock")
    .addEventListener("click", function() {

        stockFilter.value = "Low";

        categoryFilter.value = "all";

        displayInventory();

        document.querySelector(".inventory-panel")
            .scrollIntoView({ behavior: "smooth" });

    });


// 15. EXPORT INVENTORY TO CSV

document.getElementById("exportCSV")
    .addEventListener("click", function() {

        const headers = [

            "Product ID",
            "Product Name",
            "Category",
            "Warehouse",
            "Available Quantity",
            "Reorder Level",
            "Unit Price",
            "Stock Status",
            "Total Value"

        ];


        const rows = inventory.map(product => [

            product.id,

            product.name,

            product.category,

            product.warehouse,

            product.quantity,

            product.reorder,

            product.price,

            getStockStatus(product),

            product.quantity * product.price

        ]);


        function csvEscape(value) {

            return '"' +
                String(value).replace(/"/g, '""') +
                '"';

        }


        const csvContent = [

            headers,

            ...rows

        ].map(row =>

            row.map(csvEscape).join(",")

        ).join("\r\n");


        const blob = new Blob(

            ["\uFEFF" + csvContent],

            { type: "text/csv;charset=utf-8;" }

        );


        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "Syntrix_Inventory.csv";

        link.click();

        URL.revokeObjectURL(url);

    });


// 16. INITIAL PAGE LOAD

displayInventory();

updateStatistics();

