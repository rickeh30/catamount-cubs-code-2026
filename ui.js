
/*
 * CATAMOUNT CUBS CODE 2026
 * Reusable dashboard UI
 * Vanilla JavaScript - No frameworks
 */

const CubsUI = (() => {
    "use strict";

    let currentData = null;
    let activePage = "overview";
    let searchQuery = "";
    let sortColumn = null;
    let sortDirection = 1;

    const app = document.getElementById("app");

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    function mount() {
        if (!app) {
            throw new Error('Missing element: #app');
        }

        app.innerHTML = `
            <div class="dashboard">

                <aside class="sidebar">
                    <div class="brand">
                        <div class="brand-icon">V</div>
                        <div>
                            <h2>VERMONT DATA LAB</h2>
                            <span>CATAMOUNT CUBS CODE 2026</span>
                        </div>
                    </div>

                    <div class="nav-label">WORKSPACE</div>

                    <nav class="navigation">
                        <button class="nav-item active"
                            data-page="overview">
                            <span>▦</span> Overview
                        </button>
                        <button class="nav-item"
                            data-page="visualizations">
                            <span>◫</span> Visualizations
                        </button>
                        <button class="nav-item"
                            data-page="explorer">
                            <span>▤</span> Data Explorer
                        </button>
                        <button class="nav-item"
                            data-page="findings">
                            <span>✧</span> Key Findings
                        </button>
                        <button class="nav-item"
                            data-page="methodology">
                            <span>⌘</span> Methodology
                        </button>
                    </nav>

                    <div class="sidebar-bottom">
                        <div class="status-indicator"></div>
                        <div>
                            <strong>Analysis workspace</strong>
                            <span id="dataset-status">Awaiting dataset</span>
                        </div>
                    </div>
                </aside>

                <main class="main-content">

                    <header class="topbar">
                        <div>
                            <span class="breadcrumb">
                                CATAMOUNT CUBS / 2026
                            </span>
                            <h1 id="page-title">Overview</h1>
                        </div>

                        <div class="topbar-right">
                            <span class="live-status">
                                <span></span> DATA WORKSPACE
                            </span>
                        </div>
                    </header>

                    <section class="page-section active"
                        id="overview">

                        <div class="welcome-section">
                            <div>
                                <span class="eyebrow">
                                    VERMONT DATA INTELLIGENCE
                                </span>
                                <h2 id="project-title">
                                    Discover what the data reveals.
                                </h2>
                                <p id="project-description">
                                    An interactive exploration of
                                    Vermont-related data.
                                </p>
                            </div>
                        </div>

                        <div class="section-heading">
                            <div>
                                <h3>Key Metrics</h3>
                                <p>Important measurements from the dataset.</p>
                            </div>
                        </div>

                        <div class="stats-grid" id="stats-grid">
                            ${thisEmptyState(
                                "No metrics available",
                                "Load and analyze a dataset to generate statistics."
                            )}
                        </div>

                        <div class="section-heading">
                            <div>
                                <h3>Data Overview</h3>
                                <p>Explore the most important patterns.</p>
                            </div>
                        </div>

                        <div class="charts-grid">
                            <div class="panel chart-panel">
                                <div class="panel-heading">
                                    <div>
                                        <h3 id="main-chart-title">
                                            Primary Analysis
                                        </h3>
                                        <p id="main-chart-description">
                                            Chart will appear after analysis.
                                        </p>
                                    </div>
                                </div>
                                <div class="chart-container">
                                    <canvas id="main-chart"></canvas>
                                    <div class="empty-overlay"
                                        id="chart-empty">
                                        No chart data available.
                                    </div>
                                </div>
                            </div>

                            <div class="panel findings-panel">
                                <div class="panel-heading">
                                    <div>
                                        <h3>Important Findings</h3>
                                        <p>Evidence from the dataset.</p>
                                    </div>
                                </div>
                                <div id="overview-findings">
                                    ${thisEmptyState(
                                        "No findings yet",
                                        "Findings will appear after analysis."
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section class="page-section" id="visualizations">
                        <div class="section-heading">
                            <div>
                                <h3>Data Visualizations</h3>
                                <p>Explore relationships and patterns.</p>
                            </div>
                        </div>
                        <div id="visualization-content">
                            ${thisEmptyState(
                                "Visualizations unavailable",
                                "Provide analyzed chart data to display it here."
                            )}
                        </div>
                    </section>

                    <section class="page-section" id="explorer">
                        <div class="section-heading">
                            <div>
                                <h3>Dataset Explorer</h3>
                                <p>Search and sort the original observations.</p>
                            </div>
                        </div>

                        <div class="panel explorer-panel">
                            <input
                                type="search"
                                id="table-search"
                                placeholder="Search dataset..."
                                aria-label="Search dataset"
                            />
                            <div class="table-wrapper">
                                <table>
                                    <thead id="table-head"></thead>
                                    <tbody id="table-body"></tbody>
                                </table>
                            </div>
                            <div id="table-count"></div>
                        </div>
                    </section>

                    <section class="page-section" id="findings">
                        <div class="section-heading">
                            <div>
                                <h3>Key Discoveries</h3>
                                <p>What the data actually tells us.</p>
                            </div>
                        </div>
                        <div id="all-findings"></div>
                    </section>

                    <section class="page-section" id="methodology">
                        <div class="section-heading">
                            <div>
                                <h3>Methodology & Data</h3>
                                <p>Transparency behind the analysis.</p>
                            </div>
                        </div>
                        <div class="panel methodology-panel"
                            id="methodology-content">
                            ${thisEmptyState(
                                "Awaiting analysis",
                                "Data sources and analytical methods will be documented here."
                            )}
                        </div>
                    </section>

                    <footer>
                        CATAMOUNT CUBS CODE 2026
                        <span>VERMONT DATA ANALYSIS</span>
                    </footer>

                </main>
            </div>
        `;

        attachNavigation();
        attachSearch();
    }

    function thisEmptyState(title, description) {
        return `
            <div class="empty-state">
                <strong>${escapeHTML(title)}</strong>
                <p>${escapeHTML(description)}</p>
            </div>
        `;
    }

    function attachNavigation() {
        document.querySelectorAll(".nav-item").forEach(button => {
            button.addEventListener("click", () => {
                activePage = button.dataset.page;

                document.querySelectorAll(".nav-item")
                    .forEach(item => item.classList.toggle(
                        "active",
                        item.dataset.page === activePage
                    ));

                document.querySelectorAll(".page-section")
                    .forEach(section => section.classList.toggle(
                        "active",
                        section.id === activePage
                    ));

                const titles = {
                    overview: "Overview",
                    visualizations: "Visualizations",
                    explorer: "Data Explorer",
                    findings: "Key Findings",
                    methodology: "Methodology"
                };

                document.getElementById("page-title").textContent =
                    titles[activePage];
            });
        });
    }

    function attachSearch() {
        document.getElementById("table-search")
            .addEventListener("input", event => {
                searchQuery = event.target.value.toLowerCase();
                renderTable();
            });
    }

    function render(data) {
        if (!data || typeof data !== "object") {
            throw new Error("A valid dashboard data object is required.");
        }

        currentData = data;

        document.getElementById("project-title").textContent =
            data.title || "Discover what the data reveals.";

        document.getElementById("project-description").textContent =
            data.description || "Evidence-based Vermont data analysis.";

        document.getElementById("dataset-status").textContent =
            data.datasetName || "Dataset loaded";

        renderStats(data.stats || []);
        renderFindings(data.findings || []);
        renderChart(data.chart);
        renderVisualizationPage(data.chart);
        renderTable();
        renderMethodology(data.methodology || []);
    }

    function renderStats(stats) {
        const container = document.getElementById("stats-grid");

        if (!stats.length) {
            container.innerHTML = thisEmptyState(
                "No statistics",
                "No verified metrics have been calculated."
            );
            return;
        }

        container.innerHTML = stats.map(stat => `
            <div class="stat-card">
                <span class="stat-label">
                    ${escapeHTML(stat.label)}
                </span>
                <strong class="stat-value">
                    ${escapeHTML(stat.value)}
                </strong>
                <span class="stat-description">
                    ${escapeHTML(stat.description || "")}
                </span>
            </div>
        `).join("");
    }

    function renderFindings(findings) {
        const overview = document.getElementById("overview-findings");
        const all = document.getElementById("all-findings");

        if (!findings.length) {
            overview.innerHTML = thisEmptyState(
                "No findings",
                "Verified discoveries will appear here."
            );
            all.innerHTML = overview.innerHTML;
            return;
        }

        const markup = findings.map((finding, index) => `
            <article class="finding-card">
                <span class="finding-number">
                    FINDING ${index + 1}
                </span>
                <h4>${escapeHTML(finding.title)}</h4>
                <p>${escapeHTML(finding.description)}</p>
                ${finding.evidence ? `
                    <div class="finding-evidence">
                        Evidence: ${escapeHTML(finding.evidence)}
                    </div>
                ` : ""}
            </article>
        `).join("");

        overview.innerHTML = markup;
        all.innerHTML = markup;
    }

    function renderChart(chart) {
        const canvas = document.getElementById("main-chart");
        const empty = document.getElementById("chart-empty");

        const title = document.getElementById("main-chart-title");
        const description =
            document.getElementById("main-chart-description");

        const context = canvas.getContext("2d");

        context.clearRect(0, 0, canvas.width, canvas.height);

        if (!chart || !Array.isArray(chart.labels) ||
            !Array.isArray(chart.values) ||
            chart.labels.length !== chart.values.length ||
            !chart.values.length ||
            !chart.values.every(Number.isFinite)) {
            empty.hidden = false;
            return;
        }

        title.textContent = chart.title || "Primary Analysis";
        description.textContent = chart.description || "";

        empty.hidden = true;

        const width = canvas.clientWidth;
        const height = 300;
        const ratio = window.devicePixelRatio || 1;

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        context.scale(ratio, ratio);

        const padding = {
            top: 25,
            bottom: 45,
            left: 45,
            right: 20
        };

        const chartWidth = width - padding.left - padding.right;
        const chartHeight = height - padding.top - padding.bottom;

        const maxValue = Math.max(...chart.values, 1);
        const minValue = Math.min(0, ...chart.values);
        const range = maxValue - minValue || 1;

        context.font = "11px Arial";
        context.fillStyle = "#8290A0";
        context.strokeStyle = "#E6EAF0";
        context.lineWidth = 1;

        for (let i = 0; i <= 4; i++) {
            const y = padding.top + chartHeight * i / 4;

            context.beginPath();
            context.moveTo(padding.left, y);
            context.lineTo(width - padding.right, y);
            context.stroke();

            const value = maxValue - range * i / 4;

            context.fillText(
                value.toFixed(1),
                3,
                y + 4
            );
        }

        const baseline = padding.top +
            (maxValue / range) * chartHeight;

        if (chart.type === "line") {
            const step = chart.values.length > 1
                ? chartWidth / (chart.values.length - 1)
                : chartWidth / 2;

            context.beginPath();
            context.strokeStyle = "#3185D6";
            context.lineWidth = 3;

            chart.values.forEach((value, index) => {
                const x = padding.left +
                    (chart.values.length > 1
                        ? index * step
                        : chartWidth / 2);

                const y = padding.top +
                    ((maxValue - value) / range) * chartHeight;

                if (index === 0) context.moveTo(x, y);
                else context.lineTo(x, y);
            });

            context.stroke();

            chart.values.forEach((value, index) => {
                const x = padding.left +
                    (chart.values.length > 1
                        ? index * step
                        : chartWidth / 2);

                const y = padding.top +
                    ((maxValue - value) / range) * chartHeight;

                context.beginPath();
                context.arc(x, y, 4, 0, Math.PI * 2);
                context.fillStyle = "#3185D6";
                context.fill();
            });

        } else {
            const count = chart.values.length;
            const slotWidth = chartWidth / count;
            const barWidth = slotWidth * 0.58;

            chart.values.forEach((value, index) => {
                const x = padding.left +
                    index * slotWidth +
                    (slotWidth - barWidth) / 2;

                const y = padding.top +
                    ((maxValue - value) / range) * chartHeight;

                const zeroY = baseline;

                context.fillStyle = "#3185D6";
                context.fillRect(
                    x,
                    Math.min(y, zeroY),
                    barWidth,
                    Math.abs(zeroY - y)
                );
            });
        }

        chart.labels.forEach((label, index) => {
            const x = padding.left +
                (index + 0.5) * chartWidth / chart.labels.length;

            context.fillStyle = "#8290A0";
            context.textAlign = "center";

            context.fillText(
                String(label).slice(0, 12),
                x,
                height - 15
            );
        });

        context.textAlign = "left";
    }

    function renderVisualizationPage(chart) {
        const container =
            document.getElementById("visualization-content");

        if (!chart) {
            container.innerHTML = thisEmptyState(
                "No visualizations",
                "A chart will appear when valid data is supplied."
            );
            return;
        }

        container.innerHTML = `
            <div class="panel chart-panel">
                <h3>${escapeHTML(chart.title || "Data Analysis")}</h3>
                <p>${escapeHTML(chart.description || "")}</p>
                <p>Primary chart is displayed on the Overview page.</p>
            </div>
        `;
    }

    function renderTable() {
        if (!currentData) return;

        const columns = currentData.columns || [];
        const rows = currentData.rows || [];

        const filtered = rows.filter(row =>
            columns.some(column =>
                String(row[column] ?? "")
                    .toLowerCase()
                    .includes(searchQuery)
            )
        );

        if (sortColumn) {
            filtered.sort((a, b) => {
                const first = a[sortColumn];
                const second = b[sortColumn];

                const firstNumber = Number(first);
                const secondNumber = Number(second);

                const bothNumeric =
                    first !== "" && second !== "" &&
                    Number.isFinite(firstNumber) &&
                    Number.isFinite(secondNumber);

                const comparison = bothNumeric
                    ? firstNumber - secondNumber
                    : String(first ?? "").localeCompare(
                        String(second ?? "")
                    );

                return comparison * sortDirection;
            });
        }

        document.getElementById("table-head").innerHTML = `
            <tr>
                ${columns.map(column => `
                    <th>
                        <button data-sort="${escapeHTML(column)}">
                            ${escapeHTML(column)}
                            ${sortColumn === column
                                ? (sortDirection === 1 ? " ↑" : " ↓")
                                : ""}
                        </button>
                    </th>
                `).join("")}
            </tr>
        `;

        document.getElementById("table-body").innerHTML =
            filtered.slice(0, 500).map(row => `
                <tr>
                    ${columns.map(column => `
                        <td>${escapeHTML(row[column])}</td>
                    `).join("")}
                </tr>
            `).join("");

        document.getElementById("table-count").textContent =
            `Showing ${Math.min(filtered.length, 500)} of ${filtered.length} matching records.`;

        document.querySelectorAll("[data-sort]").forEach(button => {
            button.addEventListener("click", () => {
                const column = button.dataset.sort;

                if (sortColumn === column) {
                    sortDirection *= -1;
                } else {
                    sortColumn = column;
                    sortDirection = 1;
                }

                renderTable();
            });
        });
    }

    function renderMethodology(methods) {
        const container =
            document.getElementById("methodology-content");

        if (!methods.length) {
            container.innerHTML = thisEmptyState(
                "No methodology documented",
                "Add the data source, cleaning decisions, and calculations."
            );
            return;
        }

        container.innerHTML = `
            <ul>
                ${methods.map(method => `
                    <li>${escapeHTML(method)}</li>
                `).join("")}
            </ul>
        `;
    }

    return {
        mount,
        render
    };
})();

document.addEventListener("DOMContentLoaded", () => {
    CubsUI.mount();
});

