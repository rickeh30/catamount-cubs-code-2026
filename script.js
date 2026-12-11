/* =========================================
   VERMONT DATA LAB
   MAIN APPLICATION AND ANALYSIS ENGINE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    let currentDataset = null;

    // Initialize the website.
    CubsUI.mount();

    // Create the upload section.
    const welcome = document.querySelector(".welcome-section");
    const trailFooter = document.querySelector(".trail-footer");

    const uploadSlot = document.createElement("div");
    uploadSlot.id = "upload-slot";
    uploadSlot.className = "upload-slot";

    if (trailFooter) {
        trailFooter.before(uploadSlot);
    } else if (welcome) {
        welcome.after(uploadSlot);
    }

    const uploadPanel = document.createElement("section");
    uploadPanel.className = "upload-panel";

    uploadPanel.innerHTML = `
        <div class="upload-info">
            <div class="upload-icon">↑</div>
            <div>
                <h3>Import your dataset</h3>
                <p>Upload a CSV file to automatically analyze your data.</p>
                <div class="upload-message" id="upload-message">
                    Supported format: CSV
                </div>
            </div>
        </div>

        <div class="upload-actions">
            <input
                type="file"
                id="dataset-file"
                accept=".csv,text/csv"
                hidden
            >
            <button class="primary-button" id="upload-button">
                Upload dataset
            </button>
        </div>
    `;

    uploadSlot.append(uploadPanel);

    const fileInput = document.getElementById("dataset-file");
    const uploadButton = document.getElementById("upload-button");
    const uploadMessage = document.getElementById("upload-message");

    uploadButton.addEventListener("click", () => {
        fileInput.click();
    });

    fileInput.addEventListener("change", async event => {
        const file = event.target.files[0];

        if (file) {
            await processFile(file);
        }

        fileInput.value = "";
    });

    // Allow drag and drop.
    uploadPanel.addEventListener("dragover", event => {
        event.preventDefault();
        uploadPanel.classList.add("drag-over");
    });

    uploadPanel.addEventListener("dragleave", event => {
        if (!uploadPanel.contains(event.relatedTarget)) {
            uploadPanel.classList.remove("drag-over");
        }
    });

    uploadPanel.addEventListener("drop", async event => {
        event.preventDefault();

        uploadPanel.classList.remove("drag-over");

        const file = event.dataTransfer.files[0];

        if (file) {
            await processFile(file);
        }
    });

    function showMessage(message, isError = false) {
        uploadMessage.textContent = message;
        uploadMessage.classList.toggle("error", isError);
    }

    async function processFile(file) {
        try {
            showMessage("Importing and inspecting dataset...");

            const dataset = await CubsData.loadFile(file);

            if (dataset.records.length > 100000) {
                throw new Error(
                    "This starter version supports up to 100,000 rows."
                );
            }

            currentDataset = dataset;

            const analysis = analyzeDataset(dataset);

            CubsUI.render({
                title: dataset.name.replace(/\.csv$/i, ""),
                description:
                    "An evidence-based exploration of your uploaded dataset.",
                datasetName: dataset.name,

                stats: analysis.stats,
                findings: analysis.findings,
                chart: analysis.chart,

                columns: dataset.headers,
                rows: dataset.records,

                methodology: analysis.methodology
            });

            showMessage(
                `Successfully analyzed ${dataset.records.length.toLocaleString()} records.`
            );

            console.log("Dataset report:", dataset.report);
            console.log("Analysis results:", analysis);

        } catch (error) {
            console.error(error);
            showMessage(error.message, true);
        }
    }

    // =====================================
    // STATISTICAL FUNCTIONS
    // =====================================

    function mean(values) {
        if (!values.length) return null;

        return values.reduce((sum, value) =>
            sum + value, 0
        ) / values.length;
    }

    function median(values) {
        if (!values.length) return null;

        const sorted = [...values].sort((a, b) => a - b);
        const middle = Math.floor(sorted.length / 2);

        return sorted.length % 2
            ? sorted[middle]
            : (sorted[middle - 1] + sorted[middle]) / 2;
    }

    function standardDeviation(values) {
        if (values.length < 2) return null;

        const average = mean(values);

        const variance = values.reduce(
            (sum, value) => sum + (value - average) ** 2,
            0
        ) / values.length;

        return Math.sqrt(variance);
    }

    function mode(values) {
        if (!values.length) return null;

        const frequencies = new Map();

        values.forEach(value => {
            frequencies.set(
                value,
                (frequencies.get(value) || 0) + 1
            );
        });

        return [...frequencies.entries()]
            .sort((a, b) => b[1] - a[1])[0];
    }

    function formatNumber(value) {
        if (value === null || !Number.isFinite(value)) {
            return "N/A";
        }

        return new Intl.NumberFormat("en-US", {
            maximumFractionDigits: 2
        }).format(value);
    }

    // =====================================
    // DATA ANALYSIS
    // =====================================

    function analyzeDataset(dataset) {
        const { records, headers, report } = dataset;

        const stats = [
            {
                label: "Observations",
                value: formatNumber(report.rowCount),
                description: "Total records in dataset"
            },
            {
                label: "Variables",
                value: formatNumber(report.columnCount),
                description: "Total dataset columns"
            },
            {
                label: "Numeric variables",
                value: formatNumber(report.numericColumns.length),
                description: "Columns suitable for numerical analysis"
            },
            {
                label: "Missing data",
                value: `${report.missingPercentage.toFixed(1)}%`,
                description: `${report.missingCells.toLocaleString()} missing cells`
            }
        ];

        const findings = [];

        // Data completeness.
        if (report.missingCells > 0) {
            findings.push({
                title: "Missing values detected",
                description:
                    `${report.missingCells.toLocaleString()} cells contain missing values. Interpret statistics with this limitation in mind.`,
                evidence:
                    `${report.missingPercentage.toFixed(2)}% of all cells are missing.`
            });
        } else {
            findings.push({
                title: "Complete dataset",
                description:
                    "No missing values were detected in the imported dataset.",
                evidence:
                    "All inspected cells contain values."
            });
        }

        // Duplicate records.
        findings.push({
            title: "Duplicate record check",
            description: report.duplicateRows
                ? "Some records have identical values across every column. Check whether these are legitimate repeated observations."
                : "No completely identical records were detected.",
            evidence:
                `${report.duplicateRows.toLocaleString()} duplicate rows detected.`
        });

        // Numerical analysis.
        const numericSummaries = {};

        report.numericColumns.forEach(column => {
            const values = records
                .map(record => CubsData.parseNumber(record[column]))
                .filter(value => value !== null);

            if (!values.length) return;

            const average = mean(values);
            const middle = median(values);
            const deviation = standardDeviation(values);

            const summary = {
                count: values.length,
                mean: average,
                median: middle,
                standardDeviation: deviation,
                min: Math.min(...values),
                max: Math.max(...values)
            };

            numericSummaries[column] = summary;

            findings.push({
                title: `${column}: numerical summary`,
                description:
                    `The average is ${formatNumber(average)}, while the median is ${formatNumber(middle)}. The observed values range from ${formatNumber(summary.min)} to ${formatNumber(summary.max)}.`,
                evidence:
                    `${values.length.toLocaleString()} valid numerical observations.`
            });
        });

        // Categorical analysis.
        const categoricalSummaries = {};

        report.categoricalColumns.forEach(column => {
            const values = records
                .map(record => record[column])
                .filter(value => !CubsData.isMissing(value));

            if (!values.length) return;

            const result = mode(values);

            categoricalSummaries[column] = {
                unique: new Set(values).size,
                mostFrequent: result[0],
                frequency: result[1]
            };
        });

        // Choose a useful chart automatically.
        const chart = createPrimaryChart(
            dataset,
            numericSummaries
        );

        // Document the calculations.
        const methodology = [
            `Source file: ${dataset.name}.`,
            `Dataset contains ${report.rowCount} records and ${report.columnCount} columns.`,
            "Missing values are identified using blank cells and common missing-value labels.",
            "Numeric columns are identified when at least 90% of nonmissing values can be parsed as numbers.",
            "Mean is calculated using valid numerical observations only.",
            "Median is calculated after sorting numerical observations.",
            "Standard deviation uses the population formula.",
            "Duplicate records are identified by comparing all column values.",
            "No missing values are automatically imputed or replaced.",
            "Charts display descriptive summaries and do not establish causation."
        ];

        return {
            stats,
            findings,
            chart,
            numericSummaries,
            categoricalSummaries,
            methodology
        };
    }

    // =====================================
    // AUTOMATIC CHART SELECTION
    // =====================================

    function createPrimaryChart(dataset, numericSummaries) {
        const { records, report } = dataset;

        const numericColumns = report.numericColumns;
        const categoricalColumns = report.categoricalColumns;

        // Prefer comparing numerical values across categories.
        for (const category of categoricalColumns) {
            const summary = {};

            records.forEach(record => {
                const group = record[category];

                if (CubsData.isMissing(group)) return;

                const numericColumn = numericColumns[0];

                if (!numericColumn) return;

                const value = CubsData.parseNumber(
                    record[numericColumn]
                );

                if (value === null) return;

                if (!summary[group]) {
                    summary[group] = [];
                }

                summary[group].push(value);
            });

            const groups = Object.entries(summary)
                .filter(([name, values]) =>
                    values.length >= 1
                );

            if (groups.length >= 2 && groups.length <= 15) {
                const numericColumn = numericColumns[0];

                const averages = groups.map(
                    ([name, values]) => ({
                        name,
                        average: mean(values)
                    })
                ).sort((a, b) => b.average - a.average);

                return {
                    title: `Average ${numericColumn} by ${category}`,
                    description:
                        "Comparison of group averages using available numerical observations.",
                    type: "bar",
                    labels: averages.map(item => item.name),
                    values: averages.map(item => item.average)
                };
            }
        }

        // Otherwise, show the first numerical variable.
        if (numericColumns.length) {
            const column = numericColumns[0];

            const values = records
                .map(record => CubsData.parseNumber(record[column]))
                .filter(value => value !== null)
                .slice(0, 20);

            if (values.length) {
                return {
                    title: `Distribution of ${column}`,
                    description:
                        "First 20 valid numerical observations, in dataset order.",
                    type: "line",
                    labels: values.map((_, index) => `Record ${index + 1}`),
                    values
                };
            }
        }

        return null;
    }

    // =====================================
    // PUBLIC ACCESS FOR FUTURE DEVELOPMENT
    // =====================================

    window.CubsAnalysis = {
        mean,
        median,
        mode,
        standardDeviation,
        analyzeDataset
    };

    window.CubsApplication = {
        getCurrentDataset: () => currentDataset
    };
});
