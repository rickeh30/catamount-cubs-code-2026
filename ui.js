const CubsUI = (() => {
    "use strict";

    let currentData = null;
    let activePage = "trail";
    let sortColumn = null;
    let sortDirection = 1;

    const pages = {
        overview: { title: "Trail Overview", sign: "01", icon: "◈" },
        visualizations: { title: "Visualizations", sign: "02", icon: "▥" },
        explorer: { title: "Data Explorer", sign: "03", icon: "⌕" },
        findings: { title: "Key Discoveries", sign: "04", icon: "✦" },
        methodology: { title: "Our Approach", sign: "05", icon: "◎" },
        conclusion: { title: "The Summit", sign: "06", icon: "▲" }
    };

    function mount() {
        const app = document.getElementById("app");
        if (!app || app.dataset.mounted === "true") return;

        app.dataset.mounted = "true";

        app.innerHTML = `
            <main class="site-shell">

                <header class="site-header">
                    <a class="brand" href="#" data-go="trail">
                        <span class="brand-symbol">V</span>
                        <span>
                            <strong>Vermont Data Lab</strong>
                            <small>CATAMOUNT CUBS CODE 2026</small>
                        </span>
                    </a>

                    <div class="header-right">
                        <span class="header-location">VERMONT, USA</span>
                        <span class="header-dot"></span>
                        <span class="header-caption">A journey through the data</span>
                    </div>
                </header>

                <!-- HOMEPAGE / MOUNTAIN TRAIL -->
                <section class="trail-home page-section active" id="page-trail">

                    <div class="mountain-scene">

                        <div class="scene-sky"></div>
                        <div class="sun-glow"></div>
                        <div class="sun"></div>

                        <div class="distant-mountains"></div>
                        <div class="middle-mountains"></div>
                        <div class="front-mountains"></div>

                        <div class="forest forest-back"></div>
                        <div class="forest forest-front"></div>

                        <div class="scene-content">
                            <div class="hero-copy welcome-section">
                                <div class="hero-kicker">
                                    <span class="kicker-line"></span>
                                    THE GREEN MOUNTAIN STATE
                                </div>

                                <h1>Every trail has<br>a <em>story.</em></h1>

                                <p>
                                    Take a closer look at Vermont through the numbers,
                                    patterns, and stories hidden in its data.
                                </p>

                                <a class="explore-link" href="#trail-map" data-scroll-trail>
                                    Explore the trail <span>↓</span>
                                </a>
                            </div>

                            <div class="trail-intro">
                                <span class="trail-intro-line"></span>
                                <span>YOUR JOURNEY STARTS HERE</span>
                            </div>

                            <svg class="winding-trail" viewBox="0 0 1000 650"
                                 preserveAspectRatio="none" aria-hidden="true">
                                <path class="trail-shadow"
                                    d="M 770 650 C 740 570, 580 590, 620 500
                                       C 660 410, 830 440, 780 350
                                       C 735 260, 470 330, 500 230
                                       C 525 150, 680 180, 620 90
                                       C 595 50, 500 40, 490 0"/>
                                <path class="trail-line"
                                    d="M 770 650 C 740 570, 580 590, 620 500
                                       C 660 410, 830 440, 780 350
                                       C 735 260, 470 330, 500 230
                                       C 525 150, 680 180, 620 90
                                       C 595 50, 500 40, 490 0"/>
                            </svg>

                            <div class="trail-marker marker-overview">
                                <span class="marker-number">01</span>
                                <button data-page="overview" class="trail-sign">
                                    <small>TRAIL STOP 01</small>
                                    <strong>Get the Overview</strong>
                                    <span>Start exploring →</span>
                                </button>
                            </div>

                            <div class="trail-marker marker-visualizations">
                                <span class="marker-number">02</span>
                                <button data-page="visualizations" class="trail-sign">
                                    <small>TRAIL STOP 02</small>
                                    <strong>See the Patterns</strong>
                                    <span>Explore visualizations →</span>
                                </button>
                            </div>

                            <div class="trail-marker marker-explorer">
                                <span class="marker-number">03</span>
                                <button data-page="explorer" class="trail-sign">
                                    <small>TRAIL STOP 03</small>
                                    <strong>Explore the Data</strong>
                                    <span>Look closer →</span>
                                </button>
                            </div>

                            <div class="trail-marker marker-findings">
                                <span class="marker-number">04</span>
                                <button data-page="findings" class="trail-sign">
                                    <small>TRAIL STOP 04</small>
                                    <strong>Discover Something</strong>
                                    <span>See what we found →</span>
                                </button>
                            </div>

                            <div class="trail-marker marker-methodology">
                                <span class="marker-number">05</span>
                                <button data-page="methodology" class="trail-sign">
                                    <small>TRAIL STOP 05</small>
                                    <strong>Behind the Journey</strong>
                                    <span>Understand our approach →</span>
                                </button>
                            </div>

                            <div class="trail-marker marker-summit">
                                <span class="marker-number">06</span>
                                <button data-page="conclusion" class="trail-sign summit-sign">
                                    <small>THE SUMMIT</small>
                                    <strong>Reach the Summit</strong>
                                    <span>See the big picture →</span>
                                </button>
                            </div>

                            <div class="hiker hiker-one" aria-hidden="true">
                                <div class="hiker-backpack"></div>
                                <div class="hiker-head"></div>
                                <div class="hiker-body"></div>
                                <div class="hiker-leg leg-one"></div>
                                <div class="hiker-leg leg-two"></div>
                                <div class="hiker-pole"></div>
                            </div>

                            <div class="hiker hiker-two" aria-hidden="true">
                                <div class="hiker-backpack"></div>
                                <div class="hiker-head"></div>
                                <div class="hiker-body"></div>
                                <div class="hiker-leg leg-one"></div>
                                <div class="hiker-leg leg-two"></div>
                            </div>

                            <div class="scene-bottom-label">
                                <span>44° 00' N · 72° 42' W</span>
                                <span>MADE FOR THE CURIOUS</span>
                            </div>
                        </div>
                    </div>

                    <div class="trail-footer" id="trail-map">
                        <div>
                            <span class="footer-eyebrow">THE JOURNEY</span>
                            <h2>Six stops. One bigger picture.</h2>
                            <p>
                                Follow the trail to explore the data from different
                                perspectives. Every stop reveals another part of the story.
                            </p>
                        </div>
                        <button class="footer-start" data-page="overview">
                            Begin the journey <span>↗</span>
                        </button>
                    </div>
                </section>

                <!-- DATA PAGES -->
                <section class="data-page page-section" id="page-overview">
                    <div class="page-top">
                        <button class="back-to-trail" data-page="trail">← Back to the trail</button>
                        <span class="page-stop">TRAIL STOP 01 / 06</span>
                    </div>
                    <div class="page-heading-block">
                        <span class="page-eyebrow">THE STARTING POINT</span>
                        <h1 id="welcome-title">Get the Overview</h1>
                        <p id="welcome-description">
                            Get to know the dataset and see the big picture.
                        </p>
                    </div>

                    <div class="stats-grid" id="stats-grid"></div>

                    <div class="analysis-grid">
                        <div class="data-panel chart-panel">
                            <div class="panel-heading">
                                <div>
                                    <span class="panel-eyebrow">AT A GLANCE</span>
                                    <h2 id="main-chart-title">Dataset overview</h2>
                                    <p id="main-chart-description">A first look at the data.</p>
                                </div>
                                <span class="panel-symbol">↗</span>
                            </div>
                            <div class="chart-wrap">
                                <canvas id="main-chart"></canvas>
                                <div id="chart-empty">
                                    Upload a dataset to see your first visualization.
                                </div>
                            </div>
                        </div>

                        <div class="data-panel">
                            <div class="panel-heading">
                                <div>
                                    <span class="panel-eyebrow">WHAT STANDS OUT</span>
                                    <h2>First discoveries</h2>
                                    <p>Observations from the dataset.</p>
                                </div>
                            </div>
                            <div class="findings-list" id="overview-findings">
                                <div class="empty-state">Your findings will appear here.</div>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="data-page page-section" id="page-visualizations">
                    <div class="page-top">
                        <button class="back-to-trail" data-page="trail">← Back to the trail</button>
                        <span class="page-stop">TRAIL STOP 02 / 06</span>
                    </div>
                    <div class="page-heading-block">
                        <span class="page-eyebrow">LOOK FOR THE PATTERNS</span>
                        <h1>Visualizations</h1>
                        <p>See the data from a different perspective.</p>
                    </div>
                    <div id="visualization-content">
                        <div class="data-panel empty-state">Upload a dataset to generate visualizations.</div>
                    </div>
                </section>

                <section class="data-page page-section" id="page-explorer">
                    <div class="page-top">
                        <button class="back-to-trail" data-page="trail">← Back to the trail</button>
                        <span class="page-stop">TRAIL STOP 03 / 06</span>
                    </div>
                    <div class="page-heading-block">
                        <span class="page-eyebrow">TAKE A CLOSER LOOK</span>
                        <h1>Data Explorer</h1>
                        <p>Search, inspect, and sort individual records.</p>
                    </div>
                    <div class="data-panel">
                        <div class="explorer-toolbar">
                            <input class="search-input" id="table-search"
                                type="search" placeholder="Search the dataset...">
                            <span id="table-count">No dataset loaded</span>
                        </div>
                        <div class="table-container">
                            <table>
                                <thead id="table-head">
                                    <tr><th>Dataset preview</th></tr>
                                </thead>
                                <tbody id="table-body">
                                    <tr><td>Upload a dataset to view its records.</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <section class="data-page page-section" id="page-findings">
                    <div class="page-top">
                        <button class="back-to-trail" data-page="trail">← Back to the trail</button>
                        <span class="page-stop">TRAIL STOP 04 / 06</span>
                    </div>
                    <div class="page-heading-block">
                        <span class="page-eyebrow">THE DISCOVERIES</span>
                        <h1>Key Findings</h1>
                        <p>What did the data actually reveal?</p>
                    </div>
                    <div class="findings-page-list" id="all-findings">
                        <div class="data-panel empty-state">Your discoveries will appear here.</div>
                    </div>
                </section>

                <section class="data-page page-section" id="page-methodology">
                    <div class="page-top">
                        <button class="back-to-trail" data-page="trail">← Back to the trail</button>
                        <span class="page-stop">TRAIL STOP 05 / 06</span>
                    </div>
                    <div class="page-heading-block">
                        <span class="page-eyebrow">HOW WE GOT HERE</span>
                        <h1>Our Approach</h1>
                        <p>Good discoveries start with careful analysis.</p>
                    </div>
                    <div id="methodology-content">
                        <div class="data-panel">
                            <h2>Methodology</h2>
                            <p>Upload a dataset to see how it was analyzed.</p>
                        </div>
                    </div>
                </section>

                <section class="data-page summit-page page-section" id="page-conclusion">
                    <div class="page-top">
                        <button class="back-to-trail" data-page="trail">← Back to the trail</button>
                        <span class="page-stop">THE SUMMIT / 06</span>
                    </div>
                    <div class="summit-hero">
                        <span class="page-eyebrow">YOU MADE IT</span>
                        <h1>The view from<br><em>the summit.</em></h1>
                        <p>
                            Every dataset has a story. Here's what we learned
                            along the way.
                        </p>
                    </div>
                    <div class="data-panel summit-content">
                        <h2>The bigger picture</h2>
                        <p id="conclusion-text">
                            Upload and analyze a dataset to build your final conclusion.
                        </p>
                        <div id="summit-findings"></div>
                    </div>
                    <button class="footer-start summit-return" data-page="trail">
                        Return to the trail ↑
                    </button>
                </section>

                <footer class="site-footer">
                    <span>VERMONT DATA LAB</span>
                    <span>Curiosity takes you places.</span>
                    <button data-page="trail">Back to home ↑</button>
                </footer>

            </main>
        `;

        attachNavigation();
        attachSearch();
    }

    function attachNavigation() {
        document.querySelectorAll("[data-page]").forEach(button => {
            button.addEventListener("click", () => {
                showPage(button.dataset.page);
            });
        });

        document.querySelectorAll("[data-go]").forEach(link => {
            link.addEventListener("click", event => {
                event.preventDefault();
                showPage(link.dataset.go);
            });
        });

        document.querySelector("[data-scroll-trail]")?.addEventListener("click", event => {
            event.preventDefault();
            document.getElementById("trail-map")?.scrollIntoView({
                behavior: "smooth"
            });
        });
    }

    function showPage(page) {
        if (page !== "trail" && !pages[page]) return;

        activePage = page;

        document.querySelectorAll(".page-section").forEach(section => {
            section.classList.toggle("active", section.id === `page-${page}`);
        });

        window.scrollTo({ top: 0, behavior: "smooth" });

        if (page === "visualizations" && currentData) {
            renderVisualizationPage(currentData.chart);
        }

        if (page === "overview" && currentData) {
            requestAnimationFrame(() => drawChart(currentData.chart));
        }
    }

    function attachSearch() {
        document.getElementById("table-search")?.addEventListener("input", event => {
            renderTable(event.target.value);
        });
    }

    function render(data) {
        currentData = data;

        const title = document.getElementById("welcome-title");
        const description = document.getElementById("welcome-description");
        const stats = data.stats || [];

        if (title) title.textContent = data.title || "Trail Overview";
        if (description) {
            description.textContent = data.description ||
                "Explore the patterns, relationships, and insights in this dataset.";
        }

        renderStats(stats);
        renderFindings(data.findings || []);
        renderChart(data.chart);
        renderTable("");
        renderVisualizationPage(data.chart);
        renderMethodology(data.methodology);
        renderConclusion(data);

        const search = document.getElementById("table-search");
        if (search) search.value = "";

        showPage("overview");
    }

    function renderStats(stats) {
        const grid = document.getElementById("stats-grid");
        if (!grid) return;

        const icons = ["▤", "▦", "∑", "◌"];

        grid.innerHTML = stats.map((stat, index) => {
            if (typeof stat === "string") {
                return `<div class="stat-card"><span>${escapeHTML(stat)}</span></div>`;
            }

            return `
                <div class="stat-card">
                    <div class="stat-card-top">
                        <span>${escapeHTML(stat.label || "Metric")}</span>
                        <span class="stat-icon">${icons[index % icons.length]}</span>
                    </div>
                    <strong>${escapeHTML(stat.value ?? "—")}</strong>
                    <small>${escapeHTML(stat.note || stat.description || "")}</small>
                </div>
            `;
        }).join("");
    }

    function normalizeFinding(item) {
        if (typeof item === "string") {
            return { title: "Observation", text: item };
        }

        return {
            title: item.title || "Observation",
            text: [
                item.text || item.description || "",
                item.evidence ? `Evidence: ${item.evidence}` : ""
            ].filter(Boolean).join(" ")
        };
    }

    function renderFindings(findings) {
        const overview = document.getElementById("overview-findings");
        const all = document.getElementById("all-findings");
        const normalized = findings.map(normalizeFinding);

        if (!normalized.length) {
            if (overview) overview.innerHTML = `<div class="empty-state">No findings yet.</div>`;
            if (all) all.innerHTML = `<div class="data-panel empty-state">No findings yet.</div>`;
            return;
        }

        if (overview) {
            overview.innerHTML = normalized.slice(0, 5).map(item => `
                <article class="finding-item">
                    <span class="finding-dot"></span>
                    <div>
                        <strong>${escapeHTML(item.title)}</strong>
                        <p>${escapeHTML(item.text)}</p>
                    </div>
                </article>
            `).join("");
        }

        if (all) {
            all.innerHTML = normalized.map((item, index) => `
                <article class="large-finding">
                    <span class="finding-index">DISCOVERY ${String(index + 1).padStart(2, "0")}</span>
                    <h2>${escapeHTML(item.title)}</h2>
                    <p>${escapeHTML(item.text)}</p>
                </article>
            `).join("");
        }
    }

    function renderChart(chart) {
        const canvas = document.getElementById("main-chart");
        const empty = document.getElementById("chart-empty");

        if (!canvas || !chart || !Array.isArray(chart.values) || !chart.values.length) {
            if (empty) {
                empty.hidden = false;
                empty.textContent = "No suitable numeric data is available for this chart.";
            }
            return;
        }

        if (empty) empty.hidden = true;

        const title = document.getElementById("main-chart-title");
        const description = document.getElementById("main-chart-description");

        if (title) title.textContent = chart.title || "Dataset overview";
        if (description) description.textContent = chart.description || "A visual summary.";

        requestAnimationFrame(() => drawChart(chart));
    }

    function drawChart(chart) {
        const canvas = document.getElementById("main-chart");
        if (!canvas || !chart || !Array.isArray(chart.values)) return;

        const width = canvas.clientWidth;
        if (!width) return;

        const height = 270;
        const ratio = window.devicePixelRatio || 1;

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        const ctx = canvas.getContext("2d");
        ctx.scale(ratio, ratio);

        drawChartOnCanvas(ctx, width, height, chart);
    }

    function drawChartOnCanvas(ctx, width, height, chart) {
        const values = chart.values.map(Number).filter(Number.isFinite);
        if (!values.length) return;

        const labels = chart.labels || values.map((_, index) => String(index + 1));
        const left = 48, right = 15, top = 18, bottom = 42;
        const graphWidth = width - left - right;
        const graphHeight = height - top - bottom;
        const min = Math.min(0, ...values);
        const max = Math.max(1, ...values);
        const range = max - min || 1;
        const step = graphWidth / values.length;

        ctx.clearRect(0, 0, width, height);
        ctx.font = "10px Arial";
        ctx.fillStyle = "#84918a";
        ctx.strokeStyle = "#e9eee8";
        ctx.lineWidth = 1;

        for (let i = 0; i <= 4; i++) {
            const y = top + graphHeight * i / 4;

            ctx.beginPath();
            ctx.moveTo(left, y);
            ctx.lineTo(width - right, y);
            ctx.stroke();

            ctx.textAlign = "right";
            ctx.fillText(
                Number(max - range * i / 4).toLocaleString(undefined, {
                    maximumFractionDigits: 1
                }),
                left - 9,
                y + 3
            );
        }

        if (chart.type === "line") {
            ctx.beginPath();

            values.forEach((value, index) => {
                const x = left + step * index + step / 2;
                const y = top + graphHeight - ((value - min) / range) * graphHeight;

                if (index === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            });

            ctx.strokeStyle = "#287a5c";
            ctx.lineWidth = 3;
            ctx.lineJoin = "round";
            ctx.stroke();

            values.forEach((value, index) => {
                const x = left + step * index + step / 2;
                const y = top + graphHeight - ((value - min) / range) * graphHeight;

                ctx.beginPath();
                ctx.arc(x, y, 3.5, 0, Math.PI * 2);
                ctx.fillStyle = "#d58b45";
                ctx.fill();
            });
        } else {
            const barWidth = Math.max(4, Math.min(42, step * .6));
            const zeroY = top + graphHeight - ((0 - min) / range) * graphHeight;

            values.forEach((value, index) => {
                const x = left + step * index + (step - barWidth) / 2;
                const y = top + graphHeight - ((value - min) / range) * graphHeight;

                ctx.fillStyle = index % 2 ? "#4d9471" : "#d58b45";
                roundedRect(ctx, x, Math.min(y, zeroY), barWidth,
                    Math.max(1, Math.abs(zeroY - y)), 5);
                ctx.fill();
            });
        }

        ctx.fillStyle = "#78857e";
        ctx.font = "10px Arial";
        ctx.textAlign = "center";

        const every = Math.max(1, Math.ceil(values.length / 7));

        labels.forEach((label, index) => {
            if (index % every !== 0 && index !== labels.length - 1) return;
            const x = left + step * index + step / 2;
            const text = String(label).length > 12
                ? String(label).slice(0, 11) + "…"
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
            container.innerHTML = `<div class="data-panel empty-state">
                Upload a dataset with numeric fields to create visualizations.
            </div>`;
            return;
        }

        container.innerHTML = `
            <div class="data-panel">
                <div class="panel-heading">
                    <div>
                        <span class="panel-eyebrow">DATA VISUALIZATION</span>
                        <h2>${escapeHTML(chart.title || "Primary visualization")}</h2>
                        <p>${escapeHTML(chart.description || "")}</p>
                    </div>
                </div>
                <div class="chart-wrap large-chart-wrap">
                    <canvas id="visualization-chart"></canvas>
                </div>
            </div>
        `;

        requestAnimationFrame(() => {
            const canvas = document.getElementById("visualization-chart");
            if (!canvas) return;

            const width = canvas.clientWidth;
            const height = 310;
            const ratio = window.devicePixelRatio || 1;

            canvas.width = width * ratio;
            canvas.height = height * ratio;

            const ctx = canvas.getContext("2d");
            ctx.scale(ratio, ratio);
            drawChartOnCanvas(ctx, width, height, chart);
        });
    }

    function renderTable(query = "") {
        const head = document.getElementById("table-head");
        const body = document.getElementById("table-body");
        const count = document.getElementById("table-count");

        if (!head || !body || !currentData) return;

        const columns = currentData.columns || [];
        const rows = currentData.rows || [];

        let filtered = rows.filter(row =>
            columns.map(column => row[column] ?? "")
                .join(" ").toLowerCase().includes(query.toLowerCase())
        );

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

                return String(first ?? "").localeCompare(String(second ?? "")) *
                    sortDirection;
            });
        }

        head.innerHTML = `<tr>${columns.map(column => `
            <th><button class="sort-button" data-sort="${escapeHTML(column)}">
                ${escapeHTML(column)}
                ${sortColumn === column ? (sortDirection === 1 ? " ↑" : " ↓") : ""}
            </button></th>
        `).join("")}</tr>`;

        body.innerHTML = filtered.slice(0, 500).map(row => `
            <tr>${columns.map(column => `
                <td>${escapeHTML(row[column] ?? "—")}</td>
            `).join("")}</tr>
        `).join("");

        if (!filtered.length) {
            body.innerHTML = `<tr><td colspan="${Math.max(columns.length, 1)}">
                No matching records found.
            </td></tr>`;
        }

        if (count) {
            count.textContent = `${filtered.length.toLocaleString()} records` +
                (filtered.length > 500 ? " · showing first 500" : "");
        }

        head.querySelectorAll("[data-sort]").forEach(button => {
            button.addEventListener("click", () => {
                const column = button.dataset.sort;

                if (sortColumn === column) sortDirection *= -1;
                else {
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
            container.innerHTML = `<div class="data-panel">
                <h2>Analysis methodology</h2>
                <p>Methodology information will appear after the dataset is analyzed.</p>
            </div>`;
            return;
        }

        const sections = Array.isArray(methodology) ? methodology : [methodology];

        container.innerHTML = sections.map(section => {
            if (typeof section === "string") {
                return `<div class="data-panel methodology-block"><p>${escapeHTML(section)}</p></div>`;
            }

            const details = Array.isArray(section.details)
                ? `<ul>${section.details.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`
                : "";

            return `
                <div class="data-panel methodology-block">
                    <span class="panel-eyebrow">ANALYSIS NOTES</span>
                    <h2>${escapeHTML(section.title || "Analysis details")}</h2>
                    <p>${escapeHTML(section.text || section.description || "")}</p>
                    ${details}
                </div>
            `;
        }).join("");
    }

    function renderConclusion(data) {
        const text = document.getElementById("conclusion-text");
        const findings = document.getElementById("summit-findings");

        if (text) {
            text.textContent = data.description ||
                "The analysis brings together the most important patterns and observations from the dataset.";
        }

        if (findings) {
            const items = (data.findings || []).map(normalizeFinding);
            findings.innerHTML = items.slice(0, 3).map(item => `
                <div class="summit-finding">
                    <strong>${escapeHTML(item.title)}</strong>
                    <p>${escapeHTML(item.text)}</p>
                </div>
            `).join("");
        }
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

    return { mount, render, showPage };
})();
