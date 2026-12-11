
/* ==========================================
   SYNTRIX - REPORTS & ANALYTICS
   Dashboard Interactions
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // --------------------------------------
    // SAMPLE ANALYTICS DATA
    // --------------------------------------

    const analyticsData = {
        7: {
            shipments: 584,
            onTime: 95.2,
            disruption: 4.8,
            cost: "₹5.8",
            delivered: 556,
            delayed: 18,
            disrupted: 10,
            chart: [55, 72, 68, 91, 83, 105, 110],
            deliveredChart: [52, 69, 65, 87, 79, 100, 105],
            labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"]
        },

        30: {
            shipments: 2486,
            onTime: 94.6,
            disruption: 5.4,
            cost: "₹24.8",
            delivered: 2352,
            delayed: 80,
            disrupted: 54,
            chart: [65, 90, 78, 105, 95, 120, 110, 140, 125, 155, 145, 170],
            deliveredChart: [61, 86, 75, 100, 91, 114, 105, 133, 119, 147, 138, 161],
            labels: ["1", "3", "5", "7", "9", "11", "13", "15", "17", "19", "21", "30"]
        },

        90: {
            shipments: 7284,
            onTime: 93.8,
            disruption: 6.2,
            cost: "₹72.6",
            delivered: 6832,
            delayed: 280,
            disrupted: 172,
            chart: [80, 95, 110, 100, 125, 140, 130, 155, 145, 170, 165, 190],
            deliveredChart: [75, 90, 104, 95, 118, 132, 123, 147, 138, 161, 157, 180],
            labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"]
        }
    };

    const periodFilter = document.getElementById("periodFilter");
    const shipmentCanvas = document.getElementById("shipmentChart");
    const ctx = shipmentCanvas.getContext("2d");

    let currentPeriod = "30";

    // --------------------------------------
    // TOAST NOTIFICATION
    // --------------------------------------

    let toastTimer;

    function showToast(message) {
        const toast = document.getElementById("toast");
        const messageElement = document.getElementById("toastMessage");

        messageElement.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 3000);
    }

    // --------------------------------------
    // NUMBER FORMATTING
    // --------------------------------------

    function formatNumber(number) {
        return Number(number).toLocaleString("en-IN");
    }

    // --------------------------------------
    // UPDATE ANALYTICS
    // --------------------------------------

    function updateAnalytics(period) {

        const data = analyticsData[period];

        if (!data) return;

        currentPeriod = String(period);

        document.getElementById("totalShipments").textContent =
            formatNumber(data.shipments);

        document.getElementById("onTime").innerHTML =
            data.onTime + '<span class="unit">%</span>';

        document.getElementById("disruptionRate").innerHTML =
            data.disruption + '<span class="unit">%</span>';

        document.getElementById("totalCost").innerHTML =
            data.cost + '<span class="unit">L</span>';

        document.getElementById("chartShipmentTotal").textContent =
            formatNumber(data.shipments);

        // Update delivery distribution

        const total = data.delivered + data.delayed + data.disrupted;

        const deliveredPercent = (data.delivered / total) * 100;
        const delayedPercent = (data.delayed / total) * 100;

        document.querySelector(".distribution-list > div:nth-child(1) strong").textContent =
            deliveredPercent.toFixed(1) + "%";

        document.querySelector(".distribution-list > div:nth-child(2) strong").textContent =
            delayedPercent.toFixed(1) + "%";

        document.querySelector(".distribution-list > div:nth-child(3) strong").textContent =
            (100 - deliveredPercent - delayedPercent).toFixed(1) + "%";

        document.querySelector(".donut-center strong").textContent =
            deliveredPercent.toFixed(1) + "%";

        document.querySelector(".donut-chart").style.background =
            `conic-gradient(
                #B7F34A 0% ${deliveredPercent}%,
                #F5C84C ${deliveredPercent}% ${deliveredPercent + delayedPercent}%,
                #FF6878 ${deliveredPercent + delayedPercent}% 100%
            )`;

        document.querySelector(".progress-fill.lime-fill").style.width =
            data.onTime + "%";

        document.querySelector(".progress-fill.purple-fill").style.width =
            data.disruption + "%";

        drawShipmentChart(data);

    }

    // --------------------------------------
    // DRAW SHIPMENT CHART
    // --------------------------------------

    function drawShipmentChart(data) {

        const canvas = shipmentCanvas;
        const rect = canvas.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const width = rect.width;
        const height = rect.height;

        ctx.clearRect(0, 0, width, height);

        const padding = {
            top: 12,
            right: 12,
            bottom: 27,
            left: 30
        };

        const chartWidth = width - padding.left - padding.right;
        const chartHeight = height - padding.top - padding.bottom;

        const maxValue = Math.max(...data.chart) * 1.25;
        const count = data.chart.length;

        // Grid lines

        ctx.strokeStyle = "#263246";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 5]);

        for (let i = 0; i <= 4; i++) {

            const y = padding.top + (chartHeight / 4) * i;

            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(width - padding.right, y);
            ctx.stroke();

            ctx.fillStyle = "#7E8DA2";
            ctx.font = "9px Segoe UI";
            ctx.textAlign = "right";

            const value = Math.round(maxValue - (maxValue / 4) * i);
            ctx.fillText(value, padding.left - 7, y + 3);
        }

        ctx.setLineDash([]);

        // X-axis labels

        const step = chartWidth / Math.max(count - 1, 1);

        data.labels.forEach(function (label, index) {

            const x = padding.left + step * index;

            ctx.fillStyle = "#8492A7";
            ctx.font = "9px Segoe UI";
            ctx.textAlign = "center";

            ctx.fillText(label, x, height - 7);
        });

        // Convert values to chart coordinates

        function getPoint(value, index) {
            return {
                x: padding.left + step * index,
                y: padding.top + chartHeight -
                    (value / maxValue) * chartHeight
            };
        }

        // Draw area

        function drawArea(values, color) {

            const points = values.map(getPoint);

            ctx.beginPath();
            ctx.moveTo(points[0].x, padding.top + chartHeight);

            points.forEach(function (point) {
                ctx.lineTo(point.x, point.y);
            });

            ctx.lineTo(points[points.length - 1].x, padding.top + chartHeight);
            ctx.closePath();

            const gradient = ctx.createLinearGradient(
                0, padding.top, 0, padding.top + chartHeight
            );

            gradient.addColorStop(0, color);
            gradient.addColorStop(1, "rgba(0,0,0,0)");

            ctx.fillStyle = gradient;
            ctx.fill();
        }

        // Draw lines

        function drawLine(values, color) {

            const points = values.map(getPoint);

            ctx.beginPath();

            points.forEach(function (point, index) {

                if (index === 0) {
                    ctx.moveTo(point.x, point.y);
                } else {
                    ctx.lineTo(point.x, point.y);
                }

            });

            ctx.strokeStyle = color;
            ctx.lineWidth = 2.2;
            ctx.lineJoin = "round";
            ctx.lineCap = "round";
            ctx.stroke();

            points.forEach(function (point) {

                ctx.beginPath();
                ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
                ctx.fillStyle = color;
                ctx.fill();

            });
        }

        drawArea(data.chart, "rgba(57,139,255,0.20)");
        drawLine(data.chart, "#398BFF");
        drawLine(data.deliveredChart, "#B7F34A");

    }

    // --------------------------------------
    // PERIOD FILTER
    // --------------------------------------

    periodFilter.addEventListener("change", function () {

        updateAnalytics(this.value);

        showToast("Analytics updated successfully.");

    });

    // --------------------------------------
    // EXPORT CSV REPORT
    // --------------------------------------

    function downloadCSV(filename, rows) {

        const csvContent = "\uFEFF" + rows.map(function (row) {

            return row.map(function (value) {

                let text = String(value ?? "");

                return '"' + text.replace(/"/g, '""') + '"';

            }).join(",");

        }).join("\r\n");

        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = filename + ".csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

    }

    function getReportRows(reportName) {

        const data = analyticsData[currentPeriod];

        return [
            ["SYNTRIX - REPORTS & ANALYTICS"],
            ["Report Name", reportName],
            ["Reporting Period", currentPeriod + " Days"],
            ["Generated On", new Date().toLocaleString("en-IN")],
            [],
            ["Metric", "Value"],
            ["Total Shipments", data.shipments],
            ["On-Time Delivery", data.onTime + "%"],
            ["Disruption Rate", data.disruption + "%"],
            ["Operational Cost", data.cost + " Lakh"],
            ["Delivered Shipments", data.delivered],
            ["Delayed Shipments", data.delayed],
            ["Disrupted Shipments", data.disrupted],
            [],
            ["Shipment Trend"],
            ["Period", "Shipments", "Delivered"]
        ].concat(data.chart.map(function (value, index) {
            return [
                data.labels[index],
                value,
                data.deliveredChart[index]
            ];
        }));

    }

    function exportReport(reportName) {

        const safeName = reportName
            .replace(/[^a-z0-9]/gi, "-")
            .toLowerCase();

        downloadCSV(
            "syntrix-" + safeName,
            getReportRows(reportName)
        );

        showToast(reportName + " exported successfully.");

    }

    document.getElementById("exportBtn").addEventListener("click", function () {
        exportReport("Complete Analytics Report");
    });

    // --------------------------------------
    // PRINT
    // --------------------------------------

    document.getElementById("printBtn").addEventListener("click", function () {
        window.print();
    });

    // --------------------------------------
    // GENERATE NEW REPORT
    // --------------------------------------

    document.getElementById("generateBtn").addEventListener("click", function () {

        const reportName = "Supply Chain Analytics Report";
        const table = document.getElementById("reportTable");

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <div class="report-name">
                    <span class="file-icon lime">
                        <i data-lucide="file-chart-column"></i>
                    </span>
                    <div>
                        <strong>${reportName}</strong>
                        <small>New analytics report</small>
                    </div>
                </div>
            </td>
            <td>Analytics</td>
            <td>${new Date().toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            })}</td>
            <td><span class="status ready">Ready</span></td>
            <td>
                <button class="table-action" data-report="${reportName}" title="Download">
                    <i data-lucide="download"></i>
                </button>
            </td>
        `;

        table.prepend(row);

        if (window.lucide) {
            lucide.createIcons();
        }

        showToast("New report generated successfully.");

    });

    // --------------------------------------
    // INDIVIDUAL REPORT DOWNLOADS
    // --------------------------------------

    document.getElementById("reportTable").addEventListener("click", function (event) {

        const button = event.target.closest("[data-report]");

        if (!button) return;

        exportReport(button.dataset.report);

    });

    // --------------------------------------
    // NOTIFICATION BUTTON
    // --------------------------------------

    document.getElementById("notificationBtn").addEventListener("click", function () {
        showToast("You are viewing the Reports & Analytics page.");
    });

    // --------------------------------------
    // DELIVERY INFORMATION
    // --------------------------------------

    document.getElementById("deliveryInfoBtn").addEventListener("click", function () {

        showToast(
            "Delivery status is calculated from the current sample shipment data."
        );

    });

    // --------------------------------------
    // RESPONSIVE CHART
    // --------------------------------------

    let resizeTimer;

    window.addEventListener("resize", function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(function () {
            updateAnalytics(currentPeriod);
        }, 150);

    });

    // --------------------------------------
    // INITIALIZE DASHBOARD
    // --------------------------------------

    updateAnalytics("30");

});
