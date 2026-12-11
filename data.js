
/* =========================================
   VERMONT DATA LAB
   DATA IMPORT AND CLEANING ENGINE
========================================= */

const CubsData = (() => {
    "use strict";

    const MISSING_VALUES = new Set([
        "",
        "na",
        "n/a",
        "null",
        "undefined",
        "missing"
    ]);

    function parseCSV(text) {
        if (typeof text !== "string" || !text.trim()) {
            throw new Error("The CSV file is empty.");
        }

        text = text.replace(/^\uFEFF/, "");

        const rows = [];
        let row = [];
        let value = "";
        let insideQuotes = false;

        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            const next = text[i + 1];

            if (char === '"') {
                if (insideQuotes && next === '"') {
                    value += '"';
                    i++;
                } else {
                    insideQuotes = !insideQuotes;
                }
            } else if (char === "," && !insideQuotes) {
                row.push(value);
                value = "";
            } else if (
                (char === "\n" || char === "\r") &&
                !insideQuotes
            ) {
                if (char === "\r" && next === "\n") i++;

                row.push(value);

                if (row.some(cell => cell.trim() !== "")) {
                    rows.push(row);
                }

                row = [];
                value = "";
            } else {
                value += char;
            }
        }

        if (insideQuotes) {
            throw new Error("CSV contains an unclosed quotation mark.");
        }

        row.push(value);

        if (row.some(cell => cell.trim() !== "")) {
            rows.push(row);
        }

        if (rows.length < 2) {
            throw new Error(
                "CSV must contain column headings and at least one data row."
            );
        }

        let headers = rows[0].map((header, index) => {
            const name = header.trim();

            return name || `Column ${index + 1}`;
        });

        const usedNames = new Map();

        headers = headers.map(header => {
            const count = (usedNames.get(header) || 0) + 1;
            usedNames.set(header, count);

            return count > 1 ? `${header}_${count}` : header;
        });

        const records = rows.slice(1).map(row => {
            const record = {};

            headers.forEach((header, index) => {
                record[header] = (row[index] ?? "").trim();
            });

            return record;
        });

        return {
            headers,
            records
        };
    }

    function isMissing(value) {
        return MISSING_VALUES.has(
            String(value ?? "").trim().toLowerCase()
        );
    }

    function parseNumber(value) {
        if (typeof value === "number") {
            return Number.isFinite(value) ? value : null;
        }

        let text = String(value ?? "").trim();

        if (isMissing(text)) return null;

        const negative = /^\(.*\)$/.test(text);

        if (negative) {
            text = text.slice(1, -1);
        }

        const cleaned = text
            .replace(/[$,%\s,]/g, "")
            .replace(/−/g, "-");

        if (!/^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(cleaned)) {
            return null;
        }

        const number = Number(cleaned);

        if (!Number.isFinite(number)) return null;

        return negative ? -number : number;
    }

    function inspect(headers, records) {
        const columns = headers.map(name => {
            const values = records.map(record => record[name]);
            const present = values.filter(value => !isMissing(value));

            const numericValues = present
                .map(parseNumber)
                .filter(value => value !== null);

            const numericRatio = present.length
                ? numericValues.length / present.length
                : 0;

            let type = "categorical";

            if (present.length === 0) {
                type = "empty";
            } else if (numericRatio >= 0.9) {
                type = "numeric";
            } else if (
                present.every(value =>
                    /^\d{4}[-/]\d{1,2}[-/]\d{1,2}$/.test(value)
                )
            ) {
                type = "date";
            } else if (
                present.every(value =>
                    /^(true|false|yes|no)$/i.test(value)
                )
            ) {
                type = "boolean";
            }

            return {
                name,
                type,
                missing: values.length - present.length,
                unique: new Set(present).size,
                numericRatio: Number(numericRatio.toFixed(3))
            };
        });

        const rowSignatures = new Set();
        let duplicateRows = 0;

        records.forEach(record => {
            const signature = JSON.stringify(
                headers.map(header => record[header])
            );

            if (rowSignatures.has(signature)) {
                duplicateRows++;
            } else {
                rowSignatures.add(signature);
            }
        });

        const missingCells = columns.reduce(
            (sum, column) => sum + column.missing,
            0
        );

        return {
            rowCount: records.length,
            columnCount: headers.length,
            columns,
            numericColumns: columns
                .filter(column => column.type === "numeric")
                .map(column => column.name),
            categoricalColumns: columns
                .filter(column => column.type === "categorical")
                .map(column => column.name),
            missingCells,
            duplicateRows,
            missingPercentage: records.length && headers.length
                ? missingCells / (records.length * headers.length) * 100
                : 0
        };
    }

    function cleanRecords(headers, records) {
        return records.map(record => {
            const cleaned = {};

            headers.forEach(header => {
                const value = record[header];

                if (isMissing(value)) {
                    cleaned[header] = null;
                } else {
                    cleaned[header] = value;
                }
            });

            return cleaned;
        });
    }

    async function loadFile(file) {
        if (!file) {
            throw new Error("No file selected.");
        }

        if (!file.name.toLowerCase().endsWith(".csv")) {
            throw new Error("Please upload a CSV file.");
        }

        const text = await file.text();

        const parsed = parseCSV(text);

        const records = cleanRecords(
            parsed.headers,
            parsed.records
        );

        const report = inspect(
            parsed.headers,
            parsed.records
        );

        return {
            name: file.name,
            headers: parsed.headers,
            records,
            report
        };
    }

    return {
        parseCSV,
        parseNumber,
        isMissing,
        inspect,
        cleanRecords,
        loadFile
    };
})();

