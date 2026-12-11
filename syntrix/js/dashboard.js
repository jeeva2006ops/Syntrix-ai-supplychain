
document.addEventListener("DOMContentLoaded", function () {

    // DISPLAY CURRENT DATE
    const dateElement = document.getElementById("currentDate");

    if (dateElement) {
        const today = new Date();

        dateElement.textContent = today.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    // SEARCH SHIPMENTS
    const searchInput = document.getElementById("globalSearch");
    const shipmentRows = document.querySelectorAll("#shipmentTable tbody tr");

    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const searchValue = this.value.toLowerCase().trim();

            shipmentRows.forEach(function (row) {
                const rowText = row.textContent.toLowerCase();

                row.style.display = rowText.includes(searchValue)
                    ? ""
                    : "none";
            });
        });
    }

    // CTRL + K TO FOCUS SEARCH
    document.addEventListener("keydown", function (event) {
        if ((event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "k") {

            event.preventDefault();

            if (searchInput) {
                searchInput.focus();
            }
        }

        if (event.key === "Escape" && searchInput) {
            searchInput.blur();
        }
    });

    // CHART PERIOD SELECTOR
    const chartPeriod = document.getElementById("chartPeriod");
    const chartGroups = document.querySelectorAll(".bar-group");

    if (chartPeriod) {
        chartPeriod.addEventListener("change", function () {
            const selectedCount = Number(this.value);

            chartGroups.forEach(function (group, index) {
                group.style.display =
                    index >= 7 - selectedCount ? "flex" : "none";
            });
        });
    }

    // NOTIFICATION BUTTON
    const notificationButton = document.getElementById(
        "notificationButton"
    );

    if (notificationButton) {
        notificationButton.addEventListener("click", function () {
            alert(
                "You have 4 sample notifications. " +
                "The Notifications page will be connected later."
            );
        });
    }

    // VIEW ALL AND QUICK ACTION PLACEHOLDERS
    document.querySelectorAll(
        ".view-all, .all-alerts, .quick-action"
    ).forEach(function (link) {
        link.addEventListener("click", function (event) {
            if (this.getAttribute("href") === "#") {
                event.preventDefault();

                const heading = this.querySelector("strong") || this;

                alert(
                    (heading.textContent.trim() || "This feature") +
                    " will be available when its page is created."
                );
            }
        });
    });

});
