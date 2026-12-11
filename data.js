/* =========================================
   VERMONT DATA LAB
   CSV IMPORT AND DATA INSPECTION ENGINE
========================================= */

const CubsData = (() => {
    "use strict";

    // Check whether a value should be treated as missing.
    function isMissing(value) {
        if (value === null || value === undefined) {
            return true;
        }

        const text = String(value).trim().toLowerCase();

        return [
            "",
            "na",
            "n/a",
            "null",
            "none",
            "missing",
            "nan"
        ].includes(text);
    }

    // Convert common number formats into JavaScript numbers.
    function parseNumber(value) {
        if (isMissing(value)) return null;

        let text = String(value).trim();

        const isNegative = /^\(.*\)$/.test(text);

        text = text
            .replace(/[,$%]/g, "")
            .replace(/[()]/g, "")
            .trim();

        if (text === "") return null;

        const number = Number(text);

        if (!Number.isFinite(number)) return null;

        return isNegative ? -number : number;
    }

    // Parse CSV while respecting quoted commas and line breaks.
    function parseCSV(text) {
        text = text.replace(/^\uFEFF/, "");

        const rows = [];
        let row = [];
        let field = "";
        let insideQuotes = false;

        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            const next = text[i + 1];

            if (char === '"') {
                if (insideQuotes && next === '"') {
                    field += '"';
                    i++;
                } else {
                    insideQuotes = !insideQuotes;
                }
            } else if (char === "," && !insideQuotes) {
                row.push(field);
                field = "";
            } else if (
                (char === "\n" || char === "\r") &&
                !insideQuotes
            ) {
                if (char === "\r" && next === "\n") {
                    i++;
                }

                row.push(field);

                if (row.some(value => value.trim() !== "")) {
                    rows.push(row);
                }

                row = [];
                field = "";
            } else {
                field += char;
            }
        }

        row.push(field);

        if (row.some(value => value.trim() !== "")) {
            rows.push(row);
        }

        return rows;
    }

    // Give duplicate or blank column names unique names.
    function cleanHeaders(headers) {
        const used = new Map();

        return headers.map((header, index) => {
            let name = String(header || "").trim();

            if (!name) {
                name = `Column ${index + 1}`;
            }

            const count = (used.get(name) || 0) + 1;
            used.set(name, count);

            return count > 1 ? `${name} (${count})` : name;
        });
    }

    // Detect whether a value looks like a date.
    function isDate(value) {
        if (isMissing(value)) return false;

        const text = String(value).trim();

        const datePattern =
            /^\d{4}[-/]\d{1,2}[-/]\d{1,2}$|^\d{1,2}[-/]\d{1,2}[-/]\d{2,4}$/;

        if (!datePattern.test(text)) return false;

        return !Number.isNaN(Date.parse(text));
    }

    // Detect whether a value looks like a boolean.
    function isBoolean(value) {
        if (isMissing(value)) return false;

        return [
            "true",
            "false",
            "yes",
            "no",
            "y",
            "n"
        ].includes(String(value).trim().toLowerCase());
    }

    // Inspect dataset structure and quality.
    function inspect(headers, records) {
        const numericColumns = [];
        const categoricalColumns = [];
        const dateColumns = [];
        const booleanColumns = [];

        let missingCells = 0;

        records.forEach(record => {
            headers.forEach(header => {
                if (isMissing(record[header])) {
                    missingCells++;
                }
            });
        });

        headers.forEach(header => {
            const values = records
                .map(record => record[header])
                .filter(value => !isMissing(value));

            if (!values.length) {
                categoricalColumns.push(header);
                return;
            }

            const numericCount = values.filter(value =>
                parseNumber(value) !== null
            ).length;

            const dateCount = values.filter(isDate).length;

            const booleanCount = values.filter(isBoolean).length;

            const numericRatio = numericCount / values.length;
            const dateRatio = dateCount / values.length;
            const booleanRatio = booleanCount / values.length;

            if (numericRatio >= 0.9) {
                numericColumns.push(header);
            } else if (dateRatio >= 0.9) {
                dateColumns.push(header);
            } else if (booleanRatio >= 0.9) {
                booleanColumns.push(header);
            } else {
                categoricalColumns.push(header);
            }
        });

        // Identify completely identical rows.
        const seen = new Set();
        let duplicateRows = 0;

        records.forEach(record => {
            const key = JSON.stringify(
                headers.map(header => record[header])
            );

            if (seen.has(key)) {
                duplicateRows++;
            } else {
                seen.add(key);
            }
        });

        const totalCells = records.length * headers.length;

        const missingPercentage = totalCells
            ? (missingCells / totalCells) * 100
            : 0;

        return {
            rowCount: records.length,
            columnCount: headers.length,
            numericColumns,
            categoricalColumns,
            dateColumns,
            booleanColumns,
            missingCells,
            missingPercentage,
            duplicateRows,
            totalCells
        };
    }

    // Replace missing values with null for consistent analysis.
    function cleanRecords(headers, records) {
        return records.map(record => {
            const cleaned = {};

            headers.forEach(header => {
                const value = record[header];

                cleaned[header] = isMissing(value)
                    ? null
                    : value;
            });

            return cleaned;
        });
    }

    // Load and inspect a CSV file.
    async function loadFile(file) {
        if (!file) {
            throw new Error("Please select a CSV file.");
        }

        if (!file.name.toLowerCase().endsWith(".csv")) {
            throw new Error("Please upload a CSV file.");
        }

        const text = await file.text();

        if (!text.trim()) {
            throw new Error("The uploaded file is empty.");
        }

        const parsed = parseCSV(text);

        if (parsed.length < 2) {
            throw new Error(
                "The CSV needs a header row and at least one data row."
            );
        }

        const headers = cleanHeaders(parsed[0]);

        if (!headers.length) {
            throw new Error("No column headers were found.");
        }

        const records = parsed.slice(1).map(row => {
            const record = {};

            headers.forEach((header, index) => {
                record[header] = row[index] === undefined
                    ? ""
                    : row[index].trim();
            });

            return record;
        });

        const cleanedRecords = cleanRecords(headers, records);

        const report = inspect(headers, cleanedRecords);

        return {
            name: file.name,
            headers,
            records: cleanedRecords,
            report
        };
    }

    return {
        isMissing,
        parseNumber,
        parseCSV,
        inspect,
        cleanRecords,
        loadFile
    };
})();
