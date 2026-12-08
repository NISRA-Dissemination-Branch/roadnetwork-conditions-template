import { insertHeader, insertFooter, insertHead, insertNavButtons } from "./utils/page-layout.js";
import { readData } from "./utils/read-data.js";
import { insertValue } from "./utils/insert-value.js";
import { latest_year, updateYearSpans, first_year, last_year } from "./utils/update-years.js";
import { config } from "./config/config.js";
import { insertExpandButtons } from "./utils/expand-buttons.js";
import { downloadButton } from "./utils/download-button.js";
import { dateFormat } from "./utils/date-format.js";
import { populateInfoBoxes } from "./utils/info-boxes.js";
import { initCookieConsent } from "./utils/cookies.js";
import { insertTable } from "./charts/insert-table.js";
import { plotMap } from "./charts/plot-map.js";

window.addEventListener("DOMContentLoaded", async () => {

    await insertHead("Surface defects instructed");
    initCookieConsent();
    insertHeader();
    insertNavButtons();
    insertFooter();
    insertExpandButtons();

    // Insert values into page cards below

    // Content for card 1

    const [SDILGDCLASS_data, SDILGDCLASS_meta] = await readData("SDILGDCLASS");
    updateYearSpans(SDILGDCLASS_data, SDILGDCLASS_meta);

    const card_1_raw = SDILGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["All road types"])[0];

    // BuildR display value: 91,715
    const card_1_value = card_1_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-1-value", card_1_value);


    // Content for card 2

    const card_2_raw = SDILGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["Motorway"])[0];

    // BuildR display value: 6
    const card_2_value = card_2_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-2-value", card_2_value);


    // Content for card 3

    const card_3_raw = SDILGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["A class"])[0];

    // BuildR display value: 12,926
    const card_3_value = card_3_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-3-value", card_3_value);


    // Content for card 4

    const card_4_raw = SDILGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["B class"])[0];

    // BuildR display value: 14,565
    const card_4_value = card_4_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-4-value", card_4_value);


    // Content for card 5

    const card_5_raw = SDILGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["C class"])[0];

    // BuildR display value: 17,395
    const card_5_value = card_5_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-5-value", card_5_value);


    // Content for card 6

    const card_6_raw = SDILGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["Unclassified roads"])[0];

    // BuildR display value: 46,823
    const card_6_value = card_6_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-6-value", card_6_value);


    // End page card content

    // Insert chart content below

    // Content for chart 1
    // BuildR chart type: table
    // BuildR matrix: SDILGDCLASS

    // BuildR table chart config start
    const table_1_data_source = SDILGDCLASS_data;

    const table_1_data = {
        "LGD": {
            values: table_1_data_source
                .map(col => col["Local Government District"]),
            format: "string",
            unit: "",
            dp: 0,
            comma_separator: true
        },

        "Motorway": {
            values: table_1_data_source
                .map(col => col["Motorway"]),
            format: "number",
            unit: "",
            dp: 0,
            comma_separator: true
        },

        "A-roads": {
            values: table_1_data_source
                .map(col => col["A class"]),
            format: "number",
            unit: "",
            dp: 0,
            comma_separator: true
        },

        "B-roads": {
            values: table_1_data_source
                .map(col => col["B class"]),
            format: "number",
            unit: "",
            dp: 0,
            comma_separator: true
        },

        "C-roads": {
            values: table_1_data_source
                .map(col => col["C class"]),
            format: "number",
            unit: "",
            dp: 0,
            comma_separator: true
        },

        "Unclassified roads": {
            values: table_1_data_source
                .map(col => col["Unclassified roads"]),
            format: "number",
            unit: "",
            dp: 0,
            comma_separator: true
        },

        "All road types": {
            values: table_1_data_source
                .map(col => col["All road types"]),
            format: "number",
            unit: "",
            dp: 0,
            comma_separator: true
        }
    };

    insertTable(
        "table-1",
        "table-1-expanded",
        table_1_data
    );

    const table_1_query = {};

    downloadButton(
        "chart-1-capture",
        "SDILGDCLASS",
        dateFormat(SDILGDCLASS_meta.updated),
        table_1_query
    );
    // BuildR table chart config end


    // Content for chart 2
    // BuildR chart type: map
    // BuildR matrix: SDILGDCLASS

    // BuildR map chart config start
    const map_chart_2_data = SDILGDCLASS_data
        .filter(row => row["Local Government District"] != "Northern Ireland");

    plotMap({
        elementId: "map-container-2",
        legendId: "map-legend-2",
        data: map_chart_2_data,
        meta: SDILGDCLASS_meta,
        area: "Local Government District",
        value: "All road types",
        unit: "",
        label_dp: "0"
    });

    const map_chart_2_query = {
        "Road class": "All road types"
    };

    downloadButton(
        "chart-2-capture",
        "SDILGDCLASS",
        dateFormat(SDILGDCLASS_meta.updated),
        map_chart_2_query,
        "map"
    );
    // BuildR map chart config end

    // End chart content

    // BuildR info boxes start
    populateInfoBoxes(
        [
            "Definitions",
            "Source",
            "What does the data mean?"
        ],
        [
            // DEFINITIONS BOX
            `Surface defects are recorded on the Road Maintenance Client System (RMCS) following safety and condition inspections being undertaken on the roads by Department for Infrastructure (DfI) staff, the level of inspections on the road will impact the number of road surface defects detected.
`,

            // SOURCE BOX
            `<p> <b>Publication -</b> <a href='https://www.infrastructure-ni.gov.uk/topics/road-network-and-condition'>Road network and condition<a/> </p>

<p> <b>Data Portal Table (LGD) -</b> <a href='https://data.nisra.gov.uk/table/SDILGD'>Surface defects instructed</a></p>

<p> <b>Data Portal Table (Class) -</b> <a href='https://data.nisra.gov.uk/table/SDILGDCLASS'>Surface defects instructed by class</a></p>
`,

            // DATA MEANING BOX
            `<b>Surface defects instructed</b> - Data on surface defects instructed are derived from the RMCS.
<br></br>

It should be noted that defects repaired in one financial year may have been reported in a previous financial year and there may be a lag between a repair being carried out and the RMCS being updated.
<br></br>

The number of surface defects instructed is dependent upon the resources available to inspect the roads.
<br></br>`
        ]
    );
    // BuildR info boxes end


})
