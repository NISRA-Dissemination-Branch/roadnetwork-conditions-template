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

    await insertHead("Road network");
    initCookieConsent();
    insertHeader();
    insertNavButtons();
    insertFooter();
    insertExpandButtons();

    // Insert values into page cards below

    // Content for card 1

    const [RDLENGLGD_data, RDLENGLGD_meta] = await readData("RDLENGLGD");
    updateYearSpans(RDLENGLGD_data, RDLENGLGD_meta);

    const card_1_raw = RDLENGLGD_data
        .filter(row => row["Statistic"] == "Total length of roads" &&
row["Financial Year"] == latest_year &&
row["Local Government District"] == "Northern Ireland")
        .map(col => col["Motorway"])[0];

    // BuildR display value: 115
    const card_1_value = card_1_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-1-value", card_1_value);


    // Content for card 2

    const card_2_raw = RDLENGLGD_data
        .filter(row => row["Statistic"] == "Total length of roads" &&
row["Financial Year"] == latest_year &&
row["Local Government District"] == "Northern Ireland")
        .map(col => col["A Roads (dual)"])[0];

    // BuildR display value: 270
    const card_2_value = card_2_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-2-value", card_2_value);


    // Content for card 3

    const card_3_raw = RDLENGLGD_data
        .filter(row => row["Statistic"] == "Total length of roads" &&
row["Financial Year"] == latest_year &&
row["Local Government District"] == "Northern Ireland")
        .map(col => col["A Roads (single)"])[0];

    // BuildR display value: 2,029
    const card_3_value = card_3_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-3-value", card_3_value);


    // Content for card 4

    const card_4_raw = RDLENGLGD_data
        .filter(row => row["Statistic"] == "Total length of roads" &&
row["Financial Year"] == latest_year &&
row["Local Government District"] == "Northern Ireland")
        .map(col => col["B Roads"])[0];

    // BuildR display value: 2,942
    const card_4_value = card_4_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-4-value", card_4_value);


    // Content for card 5

    const card_5_raw = RDLENGLGD_data
        .filter(row => row["Statistic"] == "Total length of roads" &&
row["Financial Year"] == latest_year &&
row["Local Government District"] == "Northern Ireland")
        .map(col => col["C Roads"])[0];

    // BuildR display value: 4,729
    const card_5_value = card_5_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-5-value", card_5_value);


    // Content for card 6

    const card_6_raw = RDLENGLGD_data
        .filter(row => row["Statistic"] == "Total length of roads" &&
row["Financial Year"] == latest_year &&
row["Local Government District"] == "Northern Ireland")
        .map(col => col["Unclassified"])[0];

    // BuildR display value: 15,886
    const card_6_value = card_6_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-6-value", card_6_value);


    // End page card content

    // Insert chart content below

    // Content for chart 1
    // BuildR chart type: table
    // BuildR matrix: RDLENGLGD

    // BuildR table chart config start
    const table_1_data_source = RDLENGLGD_data
        .filter(row => row["Statistic"] == "Total length of roads" &&
                       row["Financial Year"] == latest_year);

    const table_1_data = {
        "LGD": {
            values: table_1_data_source
                .map(col => col["Local Government District"]),
            format: "string",
            unit: "Km",
            dp: 1,
            comma_separator: true
        },

        "Motorway": {
            values: table_1_data_source
                .map(col => col["Motorway"]),
            format: "number",
            unit: "Km",
            dp: 1,
            comma_separator: true
        },

        "A-roads (dual)": {
            values: table_1_data_source
                .map(col => col["A Roads (dual)"]),
            format: "number",
            unit: "Km",
            dp: 1,
            comma_separator: true
        },

        "A-roads (single)": {
            values: table_1_data_source
                .map(col => col["A Roads (single)"]),
            format: "number",
            unit: "Km",
            dp: 1,
            comma_separator: true
        },

        "B-roads": {
            values: table_1_data_source
                .map(col => col["B Roads"]),
            format: "number",
            unit: "Km",
            dp: 0,
            comma_separator: true
        },

        "C-roads": {
            values: table_1_data_source
                .map(col => col["C Roads"]),
            format: "number",
            unit: "Km",
            dp: 1,
            comma_separator: true
        },

        "Unclassified": {
            values: table_1_data_source
                .map(col => col["Unclassified"]),
            format: "number",
            unit: "Km",
            dp: 1,
            comma_separator: true
        }
    };

    insertTable(
        "table-1",
        "table-1-expanded",
        table_1_data
    );

    const table_1_query = {
        "Statistic": "Total length of roads",
        "Financial Year": latest_year
    };

    downloadButton(
        "chart-1-capture",
        "RDLENGLGD",
        dateFormat(RDLENGLGD_meta.updated),
        table_1_query
    );
    // BuildR table chart config end


    // Content for chart 2
    // BuildR chart type: map
    // BuildR matrix: RDLENGLGD

    // BuildR map chart config start
    const map_chart_2_data = RDLENGLGD_data
        .filter(row => row["Statistic"] == "Total length of roads" &&
                       row["Financial Year"] == latest_year &&
                       row["Local Government District"] != "Northern Ireland");

    plotMap({
        elementId: "map-container-2",
        legendId: "map-legend-2",
        data: map_chart_2_data,
        meta: RDLENGLGD_meta,
        area: "Local Government District",
        value: "All Road Type",
        unit: "Km",
        label_dp: "1"
    });

    const map_chart_2_query = {
        "Statistic": "Total length of roads",
        "Financial Year": latest_year,
        "Road Class": "All Road Type"
    };

    downloadButton(
        "chart-2-capture",
        "RDLENGLGD",
        dateFormat(RDLENGLGD_meta.updated),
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
            `<b>Motorway -</b> normally a dual carriageway road designed for higher speed traffic with designated places for joining and leaving.
</b></br>
</b></br>
<b>A roads -</b> major roads intended to provide large-scale transport links within or between areas.
</b></br>
</b></br>
<b>B roads -</b> roads intended to connect different areas, and to feed traffic between A roads and smaller roads on the network. 
</b></br>
</b></br>
<b>C roads - </b>smaller roads intended to connect together unclassified roads with A and B roads. 
</b></br>
</b></br>
<b>Unclassified roads - </b>local roads intended for local traffic.  
</b></br>
`,

            // SOURCE BOX
            `<p> <b>Publication -</b> <a href='https://www.infrastructure-ni.gov.uk/topics/road-network-and-condition'>Road network and condition<a/> </p>

<p> <b>Data Portal Table -</b> <a href='https://data.nisra.gov.uk/table/RDLENGLGD'>Road lengths by class </a></p>
`,

            // DATA MEANING BOX
            `<b>Road Length - </b>The data relates to the length of DfI maintained roads each year at 1 April. Data are extracted from the Road Maintenance Client System (RMCS). 
</b></br>
</b></br>
(LGD boundaries may not coincide exactly with boundaries used for road lengths but are a close approximation).
`
        ]
    );
    // BuildR info boxes end


})
