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

    await insertHead("Surface defects repaired");
    initCookieConsent();
    insertHeader();
    insertNavButtons();
    insertFooter();
    insertExpandButtons();

    // Insert values into page cards below

    // Content for card 1

    const [SDRLGDCLASS_data, SDRLGDCLASS_meta] = await readData("SDRLGDCLASS");
    updateYearSpans(SDRLGDCLASS_data, SDRLGDCLASS_meta);

    const card_1_raw = SDRLGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["All road types"])[0];

    // BuildR display value: 81,483
    const card_1_value = card_1_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-1-value", card_1_value);


    // Content for card 2

    const card_2_raw = SDRLGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["Motorway"])[0];

    // BuildR display value: 4
    const card_2_value = card_2_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-2-value", card_2_value);


    // Content for card 3

    const card_3_raw = SDRLGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["A class"])[0];

    // BuildR display value: 11,508
    const card_3_value = card_3_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-3-value", card_3_value);


    // Content for card 4

    const card_4_raw = SDRLGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["B class"])[0];

    // BuildR display value: 13,082
    const card_4_value = card_4_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-4-value", card_4_value);


    // Content for card 5

    const card_5_raw = SDRLGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["C class"])[0];

    // BuildR display value: 15,624
    const card_5_value = card_5_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-5-value", card_5_value);


    // Content for card 6

    const card_6_raw = SDRLGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["Unclassified roads"])[0];

    // BuildR display value: 41,265
    const card_6_value = card_6_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-6-value", card_6_value);


    // End page card content

    // Insert chart content below

    // Content for chart 1
    // BuildR chart type: table
    // BuildR matrix: SDRLGDCLASS

    // BuildR table chart config start
    const table_1_data_source = SDRLGDCLASS_data;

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
        "SDRLGDCLASS",
        dateFormat(SDRLGDCLASS_meta.updated),
        table_1_query
    );
    // BuildR table chart config end

    // Content for chart 2
    // BuildR chart type: map
    // BuildR matrix: SDRLGDCLASS

    // BuildR map chart config start
    const map_chart_2_data = SDRLGDCLASS_data
        .filter(row => row["Local Government District"] != "Northern Ireland");

    plotMap({
        elementId: "map-container-2",
        legendId: "map-legend-2",
        data: map_chart_2_data,
        meta: SDRLGDCLASS_meta,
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
        "SDRLGDCLASS",
        dateFormat(SDRLGDCLASS_meta.updated),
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
            `Surface defects are recorded on the Road Maintenance Client System (RMCS) following safety and condition inspections being undertaken on the roads by Department for Infrastructure (DfI) staff.
<br></br>
When a repair is carried out the RMCS is updated to reflect that a surface defect has been repaired
`,

            // SOURCE BOX
            `<p> <b>Publication -</b> <a href='https://www.infrastructure-ni.gov.uk/topics/road-network-and-condition'>Road network and condition<a/> </p>

<p> <b>Data Portal Table (LGD) -</b> <a href='https://data.nisra.gov.uk/table/SDRLGD'>Surface defects repaired</a></p>

<p> <b>Data Portal Table (Class) -</b> <a href='https://data.nisra.gov.uk/table/SDRLGDCLASS'>Surface defects repaired by class</a></p>
`,

            // DATA MEANING BOX
            `<b>Surface defects repaired </b>-  Data on surface defects repaired are derived from the RMCS.
<br></br>

It should be noted that defects repaired in one financial year may have been reported in a previous financial year and there may be a lag between a repair being carried out and the RMCS being updated.
<br></br>

The number of surface defects repaired is dependent upon the resources available to inspect the roads.`
        ]
    );
    // BuildR info boxes end


})
