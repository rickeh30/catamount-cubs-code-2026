
const CubsUI = (() => {
    "use strict";

    let currentData = null;
    let activePage = "overview";
    let sortColumn = null;
    let sortDirection = 1;
    let filteredRows = [];

    const pages = {
        overview: "Overview",
        visualizations: "Visualizations",
        explorer: "Data Explorer",
        findings: "Key Findings",
        methodology: "Methodology"
    };

    const icons = {
        overview: "⌂",
        visualizations: "▥",
        explorer: "▤",
        findings: "✦",
        methodology: "◎"
    };

    function mount() {
        const app = document.getElementById("app");
        if (!app || app.dataset.mounted === "true") return;

        app.dataset.mounted = "true";

        app.innerHTML = `
            <div class="app-shell">
                <aside class="sidebar">
                    <div class="brand">
                        <div class="brand-mark">V</div>
                        <div>
                            <div class="brand-name">Vermont Data Lab</div>
                            <div class="brand-subtitle">Catamount Cubs Code 2026</div>
                        </div>
                    </div>

                    <div class="sidebar-label">Workspace</div>

                    <nav class="sidebar-nav">
                        ${Object.entries(pages).map(([key, label]) => `
                            <button class="nav-item ${key === "overview" ? "active" : ""}"
                                    data-page="${key}">
                                <span class="nav-icon">${icons[key]}</span>
                                <span>${label}</span>
                            </button>
                        `).join("")}
                    </nav>

                    <div class="sidebar-bottom">
                        <strong>Data Analysis Workspace</strong>
                        <p>Explore. Analyze. Discover.</p>
                    </div>
                </aside>

                <main class="main-area">
                    <header class="topbar">
                        <div class="breadcrumb">
                            Workspace / <strong id="page-title">Overview</strong>
                        </div>
                        <div class="topbar-right">
                            <div class="status-pill">
                                <span class="status-dot"></span>
                                <span id="dataset-status">Awaiting dataset</span>
                            </div>
                        </div>
                    </header>

                    <div class="content">
                        <section class="page-section active" id="page-overview">
                            <div class="welcome-section">
                                <div class="eyebrow">VERMONT DATA INSIGHTS</div>
                                <h1 class="page-heading" id="welcome-title">
                                    Discover the story<br>behind the data.
                                </h1>
                                <p class="page-description" id="welcome-description">
                                    Upload a dataset to explore patterns, uncover meaningful
                                    relationships, and turn raw information into clear insights.
                                </p>
                            </div>

                            <div class="stats-grid" id="stats-grid">
                                ${emptyStats()}
                            </div>

                            <div class="dashboard-grid">
                                <div class="panel">
                                    <div class="panel-header">
                                        <div>
                                            <h2 class="section-heading" id="main-chart-title">
                                                Dataset overview
                                            </h2>
                                            <p class="section-subtitle" id="main-chart-description">
                                                Your primary data visualization will appear here.
                                            </p>
                                        </div>
                                        <span class="panel-tag">OVERVIEW</span>
                                    </div>
                                    <div class="chart-wrap">
                                        <canvas id="main-chart"></canvas>
                                        <div id="chart-empty">
                                            Upload a dataset to generate your first visualization.
                                        </div>
                                    </div>
                                </div>

                                <div class="panel">
                                    <div class="panel-header">
                                        <div>
                                            <h2 class="section-heading">Key observations</h2>
                                            <p class="section-subtitle">What the data is telling us</p>
                                        </div>
                                    </div>
                                    <div class="findings-list" id="overview-findings">
                                        <div class="empty-state">
                                            Your data findings will appear here.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section class="page-section" id="page-visualizations">
                            <div class="page-intro">
                                <div class="eyebrow">EXPLORE THE DATA</div>
                                <h1 class="page-heading">Visualizations</h1>
                                <p class="page-description">
                                    Use visual evidence to understand patterns and relationships
                                    in the dataset.
                                </p>
                            </div>
                            <div id="visualization-content">
                                <div class="panel empty-state">
                                    Upload a dataset to generate visualizations.
                                </div>
                            </div>
                        </section>

                        <section class="page-section" id="page-explorer">
                            <div class="page-intro">
                                <div class="eyebrow">RAW DATA</div>
                                <h1 class="page-heading">Data Explorer</h1>
                                <p class="page-description">
                                    Search, inspect, and sort the records in your dataset.
                                </p>
                            </div>

                            <div class="panel">
                                <div class="explorer-toolbar">
                                    <input class="search-input" id="table-search"
                                           type="search"
                                           placeholder="Search records...">
                                    <span class="table-count" id="table-count">
                                        No dataset loaded
                                    </span>
                                </div>

                                <div class="table-container">
                                    <table>
                                        <thead id="table-head">
                                            <tr><th>Dataset preview</th></tr>
                                        </thead>
                                        <tbody id="table-body">
                                            <tr>
                                                <td class="empty-state">
                                                    Upload a dataset to view its records.
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </section>

                        <section class="page-section" id="page-findings">
                            <div class="page-intro">
                                <div class="eyebrow">WHAT WE DISCOVERED</div>
                                <h1 class="page-heading">Key Findings</h1>
                                <p class="page-description">
                                    Important observations supported by the dataset.
                                </p>
                            </div>
                            <div class="findings-page-list" id="all-findings">
                                <div class="panel empty-state">
                                    Findings will appear after analysis.
                                </div>
                            </div>
                        </section>

                        <section class="page-section" id="page-methodology">
                            <div class="page-intro">
                                <div class="eyebrow">TRANSPARENCY</div>
                                <h1 class="page-heading">Methodology</h1>
                                <p class="page-description">
                                    Understand how the data was processed and analyzed.
                                </p>
                            </div>
                            <div id="methodology-content">
                                <div class="methodology-block">
                                    <h3>Analysis documentation</h3>
                                    <p>
                                        Upload a dataset to view information about its structure,
                                        quality, and analysis methods.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>
                </main>
            </div>
        `;

        attachNavigation();
        attachSearch();

        window.addEventListener("resize", () => {
            if (currentData && activePage === "overview") {
                drawChart(currentData.chart);
            }
        });
    }

    function emptyStats() {
        const items = [
            ["Records", "—", "Total observations", "▤"],
            ["Variables", "—", "Dataset columns", "▦"],
            ["Numeric fields", "—", "Quantitative variables", "∑"],
            ["Missing values", "—", "Data completeness", "◌"]
        ];

        return items.map(item => `
            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">${item[0]}</span>
                    <span class="stat-icon">${item[3]}</span>
                </div>
                <div class="stat-value">${item[1]}</div>
                <div class="stat-note">${item[2]}</div>
            </div>
        `).join("");
    }

    function attachNavigation() {
        document.querySelectorAll(".nav-item").forEach(button => {
            button.addEventListener("click", () => {
                showPage(button.dataset.page);
            });
        });
    }

    function showPage(page) {
        if (!pages[page]) return;

        activePage = page;

        document.querySelectorAll(".nav-item").forEach(button => {
            button.classList.toggle("active", button.dataset.page === page);
        });

        document.querySelectorAll(".page-section").forEach(section => {
            section.classList.toggle("active", section.id === `page-${page}`);
        });

        const title = document.getElementById("page-title");
        if (title) title.textContent = pages[page];

        if (page === "visualizations" && currentData) {
            renderVisualizationPage(currentData.chart);
        }
    }

    function attachSearch() {
        const search = document.getElementById("table-search");

        search.addEventListener("input", () => {
            renderTable(search.value);
        });
    }

    function render(data) {
        currentData = data;

        const title = document.getElementById("welcome-title");
        const description = document.getElementById("welcome-description");
        const status = document.getElementById("dataset-status");

        if (title) {
            title.textContent = data.title || "Your dataset";
        }

        if (description) {
            description.textContent = data.description ||
                "Explore the patterns, relationships, and insights hidden in your dataset.";
        }

        if (status) {
            status.textContent = data.datasetName || "Dataset loaded";
        }

        renderStats(data.stats || []);
        renderFindings(data.findings || []);
        renderChart(data.chart);
        renderTable("");
        renderVisualizationPage(data.chart);
        renderMethodology(data.methodology);

        showPage("overview");
    }

    function renderStats(stats) {
        const grid = document.getElementById("stats-grid");
        if (!grid) return;

        const icons = ["▤", "▦", "∑", "◌"];

        grid.innerHTML = stats.map((stat, index) => {
            if (typeof stat === "string") {
                return `
                    <div class="stat-card">
                        <div class="stat-label">${escapeHTML(stat)}</div>
                    </div>
                `;
            }

            return `
                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-label">${escapeHTML(stat.label || "Metric")}</span>
                        <span class="stat-icon">${icons[index % icons.length]}</span>
                    </div>
                    <div class="stat-value">${escapeHTML(stat.value ?? "—")}</div>
                    <div class="stat-note">${escapeHTML(stat.note || "")}</div>
                </div>
            `;
        }).join("");
    }

    function normalizeFinding(finding) {
        if (typeof finding === "string") {
            return { title: "Observation", text: finding };
        }

        return {
            title: finding.title || "Observation",
            text: finding.text || finding.description || ""
        };
    }

    function renderFindings(findings) {
        const overview = document.getElementById("overview-findings");
        const all = document.getElementById("all-findings");

        if (!findings.length) {
            const empty = `<div class="empty-state">No findings available yet.</div>`;
            if (overview) overview.innerHTML = empty;
            if (all) all.innerHTML = empty;
            return;
        }

        const normalized = findings.map(normalizeFinding);

        if (overview) {
            overview.innerHTML = normalized.slice(0, 5).map(item => `
                <div class="finding-item">
                    <span class="finding-marker"></span>
                    <p><strong>${escapeHTML(item.title)}</strong><br>
                    ${escapeHTML(item.text)}</p>
                </div>
            `).join("");
        }

        if (all) {
            all.innerHTML = normalized.map((item, index) => `
                <div class="large-finding">
                    <h3>${index + 1}. ${escapeHTML(item.title)}</h3>
                    <p>${escapeHTML(item.text)}</p>
                </div>
            `).join("");
        }
    }

    function renderChart(chart) {
        const canvas = document.getElementById("main-chart");
        const empty = document.getElementById("chart-empty");

        if (!canvas || !chart || !Array.isArray(chart.values) ||
            !chart.values.length) {
            if (empty) {
                empty.hidden = false;
                empty.textContent = "No suitable numeric data is available for this chart.";
            }
            return;
        }

        if (empty) empty.hidden = true;

        const title = document.getElementById("main-chart-title");
        const description = document.getElementById("main-chart-description");

        if (title) title.textContent = chart.title || "Data overview";
        if (description) {
            description.textContent = chart.description ||
                "A visual summary of the selected data.";
        }

        drawChart(chart);
    }

    function drawChart(chart) {
        const canvas = document.getElementById("main-chart");
        if (!canvas || !chart || !Array.isArray(chart.values) ||
            !chart.values.length) return;

        const rect = canvas.getBoundingClientRect();
        if (!rect.width) return;

        const ratio = window.devicePixelRatio || 1;
        const width = rect.width;
        const height = 270;

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        const ctx = canvas.getContext("2d");
        ctx.scale(ratio, ratio);

        const values = chart.values.map(Number).filter(Number.isFinite);
        if (!values.length) return;

        const labels = chart.labels || values.map((_, i) => String(i + 1));

        const left = 45;
        const right = 15;
        const top = 20;
        const bottom = 40;
        const chartWidth = width - left - right;
        const chartHeight = height - top - bottom;

        const min = Math.min(0, ...values);
        const max = Math.max(1, ...values);
        const range = max - min || 1;

        ctx.clearRect(0, 0, width, height);

        ctx.font = "10px DM Sans, sans-serif";
        ctx.fillStyle = "#8a98aa";
        ctx.strokeStyle = "#edf1f5";
        ctx.lineWidth = 1;

        for (let i = 0; i <= 4; i++) {
            const value = max - (range * i / 4);
            const y = top + chartHeight * i / 4;

            ctx.beginPath();
            ctx.moveTo(left, y);
            ctx.lineTo(width - right, y);
            ctx.stroke();

            ctx.textAlign = "right";
            ctx.fillText(formatNumber(value), left - 9, y + 3);
        }

        const type = chart.type || "bar";
        const count = values.length;
        const step = chartWidth / count;

        if (type === "line") {
            ctx.beginPath();

            values.forEach((value, index) => {
                const x = left + step * index + step / 2;
                const y = top + chartHeight -
                    ((value - min) / range) * chartHeight;

                if (index === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            });

            ctx.strokeStyle = "#2563eb";
            ctx.lineWidth = 2.7;
            ctx.lineJoin = "round";
            ctx.stroke();

            values.forEach((value, index) => {
                const x = left + step * index + step / 2;
                const y = top + chartHeight -
                    ((value - min) / range) * chartHeight;

                ctx.beginPath();
                ctx.arc(x, y, 3.5, 0, Math.PI * 2);
                ctx.fillStyle = "#0d9488";
                ctx.fill();
            });
        } else {
            const barWidth = Math.max(4, Math.min(42, step * .58));
            const zeroY = top + chartHeight -
                ((0 - min) / range) * chartHeight;

            values.forEach((value, index) => {
                const x = left + step * index + (step - barWidth) / 2;
                const y = top + chartHeight -
                    ((value - min) / range) * chartHeight;

                ctx.fillStyle = index % 2 === 0 ? "#2563eb" : "#0d9488";
                ctx.beginPath();
                roundedRect(
                    ctx,
                    x,
                    Math.min(y, zeroY),
                    barWidth,
                    Math.max(1, Math.abs(zeroY - y)),
                    5
                );
                ctx.fill();
            });
        }

        ctx.fillStyle = "#718096";
        ctx.font = "10px DM Sans, sans-serif";
        ctx.textAlign = "center";

        const labelEvery = Math.max(1, Math.ceil(count / 7));

        labels.forEach((label, index) => {
            if (index % labelEvery !== 0 && index !== count - 1) return;

            const x = left + step * index + step / 2;
            const text = String(label).length > 11
                ? String(label).slice(0, 10) + "…"
                : String(label);

            ctx.fillText(text, x, height - 13);
        });
    }

    function roundedRect(ctx, x, y, width, height, radius) {
        const r = Math.min(radius, width / 2, height / 2);

        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + width - r, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + r);
        ctx.lineTo(x + width, y + height - r);
        ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
        ctx.lineTo(x + r, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }

    function renderVisualizationPage(chart) {
        const container = document.getElementById("visualization-content");
        if (!container) return;

        if (!chart || !Array.isArray(chart.values) || !chart.values.length) {
            container.innerHTML = `
                <div class="panel empty-state">
                    Upload a dataset with numeric fields to create a visualization.
                </div>
            `;
            return;
        }

        container.innerHTML = `
            <div class="panel">
                <div class="panel-header">
                    <div>
                        <h2 class="section-heading">${escapeHTML(chart.title || "Primary visualization")}</h2>
                        <p class="section-subtitle">
                            ${escapeHTML(chart.description || "Dataset visualization")}
                        </p>
                    </div>
                    <span class="panel-tag">${escapeHTML((chart.type || "BAR").toUpperCase())}</span>
                </div>
                <div class="chart-wrap">
                    <canvas id="visualization-chart" style="width:100%;height:300px;"></canvas>
                </div>
            </div>
        `;

        const canvas = document.getElementById("visualization-chart");
        if (!canvas) return;

        const rect = canvas.getBoundingClientRect();
        const ratio = window.devicePixelRatio || 1;
        canvas.width = rect.width * ratio;
        canvas.height = 300 * ratio;

        const ctx = canvas.getContext("2d");
        ctx.scale(ratio, ratio);

        drawStandaloneChart(ctx, rect.width, 300, chart);
    }

    function drawStandaloneChart(ctx, width, height, chart) {
        const values = chart.values.map(Number).filter(Number.isFinite);
        if (!values.length) return;

        const labels = chart.labels || values.map((_, i) => String(i + 1));
        const left = 50;
        const right = 20;
        const top = 20;
        const bottom = 40;
        const graphWidth = width - left - right;
        const graphHeight = height - top - bottom;
        const min = Math.min(0, ...values);
        const max = Math.max(1, ...values);
        const range = max - min || 1;

        ctx.clearRect(0, 0, width, height);
        ctx.font = "11px DM Sans, sans-serif";
        ctx.fillStyle = "#8190a3";
        ctx.strokeStyle = "#edf1f5";

        for (let i = 0; i <= 4; i++) {
            const y = top + graphHeight * i / 4;
            ctx.beginPath();
            ctx.moveTo(left, y);
            ctx.lineTo(width - right, y);
            ctx.stroke();

            ctx.textAlign = "right";
            ctx.fillText(formatNumber(max - range * i / 4), left - 10, y + 4);
        }

        const step = graphWidth / values.length;

        if (chart.type === "line") {
            ctx.beginPath();

            values.forEach((value, index) => {
                const x = left + step * index + step / 2;
                const y = top + graphHeight -
                    ((value - min) / range) * graphHeight;

                if (index === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            });

            ctx.strokeStyle = "#2563eb";
            ctx.lineWidth = 3;
            ctx.stroke();
        } else {
            const barWidth = Math.max(4, Math.min(48, step * .6));
            const zeroY = top + graphHeight - ((0 - min) / range) * graphHeight;

            values.forEach((value, index) => {
                const x = left + step * index + (step - barWidth) / 2;
                const y = top + graphHeight -
                    ((value - min) / range) * graphHeight;

                ctx.fillStyle = index % 2 ? "#0d9488" : "#2563eb";
                roundedRect(ctx, x, Math.min(y, zeroY), barWidth,
                    Math.max(1, Math.abs(zeroY - y)), 5);
                ctx.fill();
            });
        }

        ctx.fillStyle = "#718096";
        ctx.font = "10px DM Sans, sans-serif";
        ctx.textAlign = "center";

        const every = Math.max(1, Math.ceil(values.length / 8));

        labels.forEach((label, index) => {
            if (index % every === 0 || index === labels.length - 1) {
                ctx.fillText(
                    String(label).slice(0, 12),
                    left + step * index + step / 2,
                    height - 12
                );
            }
        });
    }

    function renderTable(query = "") {
        const head = document.getElementById("table-head");
        const body = document.getElementById("table-body");
        const count = document.getElementById("table-count");

        if (!head || !body || !currentData) return;

        const columns = currentData.columns || [];
        const rows = currentData.rows || [];

        let filtered = rows.filter(row => {
            const text = columns.map(column => row[column] ?? "").join(" ").toLowerCase();
            return text.includes(query.toLowerCase());
        });

        if (sortColumn) {
            filtered.sort((a, b) => {
                const first = a[sortColumn];
                const second = b[sortColumn];

                const aNum = Number(first);
                const bNum = Number(second);

                if (first !== "" && second !== "" &&
                    Number.isFinite(aNum) && Number.isFinite(bNum)) {
                    return (aNum - bNum) * sortDirection;
                }

                return String(first ?? "").localeCompare(
                    String(second ?? "")
                ) * sortDirection;
            });
        }

        filteredRows = filtered;

        head.innerHTML = `
            <tr>
                ${columns.map(column => `
                    <th>
                        <button class="sort-button" data-sort="${escapeHTML(column)}">
                            ${escapeHTML(column)}
                            ${sortColumn === column ? (sortDirection === 1 ? " ↑" : " ↓") : ""}
                        </button>
                    </th>
                `).join("")}
            </tr>
        `;

        body.innerHTML = filtered.slice(0, 500).map(row => `
            <tr>
                ${columns.map(column => `
                    <td>${escapeHTML(row[column] ?? "—")}</td>
                `).join("")}
            </tr>
        `).join("");

        if (!filtered.length) {
            body.innerHTML = `
                <tr><td colspan="${Math.max(columns.length, 1)}"
                    class="empty-state">No matching records found.</td></tr>
            `;
        }

        if (count) {
            count.textContent =
                `${filtered.length.toLocaleString()} records` +
                (filtered.length > 500 ? " · showing first 500" : "");
        }

        head.querySelectorAll("[data-sort]").forEach(button => {
            button.addEventListener("click", () => {
                const column = button.dataset.sort;

                if (sortColumn === column) {
                    sortDirection *= -1;
                } else {
                    sortColumn = column;
                    sortDirection = 1;
                }

                renderTable(document.getElementById("table-search")?.value || "");
            });
        });
    }

    function renderMethodology(methodology) {
        const container = document.getElementById("methodology-content");
        if (!container) return;

        if (!methodology) {
            container.innerHTML = `
                <div class="methodology-block">
                    <h3>Analysis methodology</h3>
                    <p>Methodology information will appear after the dataset is analyzed.</p>
                </div>
            `;
            return;
        }

        const sections = Array.isArray(methodology)
            ? methodology
            : [methodology];

        container.innerHTML = sections.map(section => {
            if (typeof section === "string") {
                return `
                    <div class="methodology-block">
                        <p>${escapeHTML(section)}</p>
                    </div>
                `;
            }

            const details = Array.isArray(section.details)
                ? `<ul>${section.details.map(item =>
                    `<li>${escapeHTML(item)}</li>`).join("")}</ul>`
                : "";

            return `
                <div class="methodology-block">
                    <h3>${escapeHTML(section.title || "Analysis details")}</h3>
                    <p>${escapeHTML(section.text || section.description || "")}</p>
                    ${details}
                </div>
            `;
        }).join("");
    }

    function formatNumber(value) {
        return Number(value).toLocaleString(undefined, {
            maximumFractionDigits: 1
        });
    }

    function escapeHTML(value) {
        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    document.addEventListener("DOMContentLoaded", mount);

    return {
        mount,
        render,
        showPage
    };
})();
