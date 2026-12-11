
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("riskSearch");
    const severityFilter = document.getElementById("severityFilter");
    const categoryFilter = document.getElementById("categoryFilter");
    const tableBody = document.getElementById("riskTableBody");
    const resultCount = document.getElementById("resultCount");

    const runScanBtn = document.getElementById("runScanBtn");
    const exportBtn = document.getElementById("exportBtn");

    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");
    const lastUpdated = document.getElementById("lastUpdated");

    let toastTimer;

    function refreshIcons() {
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    function showToast(message) {
        toastMessage.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 3000);
    }

    // SEARCH AND FILTER
    function filterRisks() {

        const searchValue = searchInput.value.toLowerCase().trim();
        const severityValue = severityFilter.value;
        const categoryValue = categoryFilter.value;

        const rows = tableBody.querySelectorAll("tr");
        let visibleCount = 0;

        rows.forEach(function (row) {

            const rowText = row.textContent.toLowerCase();
            const rowSeverity = row.dataset.severity;
            const rowCategory = row.dataset.category;

            const matchesSearch = rowText.includes(searchValue);

            const matchesSeverity =
                severityValue === "all" ||
                rowSeverity === severityValue;

            const matchesCategory =
                categoryValue === "all" ||
                rowCategory === categoryValue;

            const shouldShow =
                matchesSearch &&
                matchesSeverity &&
                matchesCategory;

            row.style.display = shouldShow ? "" : "none";

            if (shouldShow) {
                visibleCount++;
            }
        });

        resultCount.textContent =
            "Showing " + visibleCount + " identified risks";
    }

    searchInput.addEventListener("input", filterRisks);
    severityFilter.addEventListener("change", filterRisks);
    categoryFilter.addEventListener("change", filterRisks);

    // RUN RISK SCAN
    runScanBtn.addEventListener("click", function () {

        runScanBtn.disabled = true;
        runScanBtn.innerHTML =
            '<i data-lucide="loader-circle"></i> Scanning...';

        refreshIcons();

        setTimeout(function () {

            const now = new Date();

            lastUpdated.textContent = now.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

            runScanBtn.disabled = false;
            runScanBtn.innerHTML =
                '<i data-lucide="scan-search"></i> Run Risk Scan';

            refreshIcons();

            showToast(
                "Demo risk scan completed. Sample assessment refreshed."
            );

        }, 1500);
    });

    // EXPORT CSV REPORT
    exportBtn.addEventListener("click", function () {

        const rows = tableBody.querySelectorAll("tr");
        const csvData = [];

        csvData.push([
            "Risk Identification",
            "Category",
            "Probability",
            "Impact",
            "Severity",
            "Status"
        ]);

        rows.forEach(function (row) {

            if (row.style.display === "none") {
                return;
            }

            const cells = row.querySelectorAll("td");

            if (cells.length < 6) {
                return;
            }

            const riskName =
                cells[0].querySelector("strong")?.textContent.trim() || "";

            const riskDetails =
                cells[0].querySelector("small")?.textContent.trim() || "";

            csvData.push([
                riskName + " - " + riskDetails,
                cells[1].textContent.trim(),
                cells[2].textContent.trim(),
                cells[3].textContent.trim(),
                cells[4].textContent.trim(),
                cells[5].textContent.trim()
            ]);
        });

        const csvContent = csvData.map(function (row) {

            return row.map(function (value) {
                return '"' + String(value).replace(/"/g, '""') + '"';
            }).join(",");

        }).join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "Syntrix_Risk_Analysis_Report.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);

        showToast("Risk report exported successfully.");
    });

    filterRisks();
});
