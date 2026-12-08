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
import { barChart } from "./charts/bar-chart.js";
import { plotMap } from "./charts/plot-map.js";

window.addEventListener("DOMContentLoaded", async () => {

    await insertHead("Road conditions (C-roads)");
    initCookieConsent();
    insertHeader();
    insertNavButtons();
    insertFooter();
    insertExpandButtons();

    // Insert values into page cards below

    // Content for card 1

    const [SCANNERLGD_data, SCANNERLGD_meta] = await readData("SCANNERLGD");
    updateYearSpans(SCANNERLGD_data, SCANNERLGD_meta);

    const card_1_raw = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Good" &&
row["Financial Year"] == latest_year &&
row["Local Government District"] == "Northern Ireland")
        .map(col => col["C Class"])[0];

    // BuildR display value: 60.9
    const card_1_value = card_1_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    insertValue("card-1-value", card_1_value);


    // Content for card 2


    const card_2_raw = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Average" &&
row["Financial Year"] == latest_year &&
row["Local Government District"] == "Northern Ireland")
        .map(col => col["C Class"])[0];

    // BuildR display value: 32.8
    const card_2_value = card_2_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    insertValue("card-2-value", card_2_value);


    // Content for card 3

    const card_3_raw = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Poor" &&
row["Financial Year"] == latest_year &&
row["Local Government District"] == "Northern Ireland")
        .map(col => col["C Class"])[0];

    // BuildR display value: 6.3
    const card_3_value = card_3_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    insertValue("card-3-value", card_3_value);


    // Content for card 4

    const card_4_raw = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Good" &&
row["Financial Year"] == first_year &&
row["Local Government District"] == "Northern Ireland")
        .map(col => col["C Class"])[0];

    // BuildR display value: 62.8
    const card_4_value = card_4_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    insertValue("card-4-value", card_4_value);


    // Content for card 5

    const card_5_raw = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Average" &&
row["Financial Year"] == first_year &&
row["Local Government District"] == "Northern Ireland")
        .map(col => col["C Class"])[0];

    // BuildR display value: 31.9
    const card_5_value = card_5_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    insertValue("card-5-value", card_5_value);


    // Content for card 6

    const card_6_raw = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Poor" &&
row["Financial Year"] == first_year &&
row["Local Government District"] == "Northern Ireland")
        .map(col => col["C Class"])[0];

    // BuildR display value: 5.3
    const card_6_value = card_6_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    insertValue("card-6-value", card_6_value);


    // End page card content

    // Insert chart content below

    // Content for chart 1
    // BuildR chart type: bar
    // BuildR matrix: SCANNERLGD

    // BuildR bar chart config start
    const bar_chart_1_data = SCANNERLGD_data
        .filter(row => row["Local Government District"] == "Northern Ireland" &&
                       row["Local Government District"] == "Northern Ireland");

    barChart({
        data: bar_chart_1_data,
        value: "C Class",
        bars: "Statistic",
        categories: "Financial Year",
        canvas_id: "bar-canvas-1",
        expanded_canvas_id: "bar-canvas-1-expanded",
        label_format: ",",
        stacked: true,
        align: "vertical",
        y_label: "%",
        unit: "%",
        comma_separator: true,
        label_dp: "1"
    });

    const bar_chart_1_query = {
        "Local Government District": "Northern Ireland",
        "Statistic": ["Good", "Average", "Poor"],
        "Road Class": "C Class"
    };

    downloadButton(
        "chart-1-capture",
        "SCANNERLGD",
        dateFormat(SCANNERLGD_meta.updated),
        bar_chart_1_query
    );
    // BuildR bar chart config end

    // Content for chart 2
    // BuildR chart type: map
    // BuildR matrix: SCANNERLGD

    // BuildR map chart config start
    const map_chart_2_data = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Good" &&
                       row["Financial Year"] == latest_year &&
                       row["Local Government District"] != "Northern Ireland");

    plotMap({
        elementId: "map-container-2",
        legendId: "map-legend-2",
        data: map_chart_2_data,
        meta: SCANNERLGD_meta,
        area: "Local Government District",
        value: "C Class",
        unit: "%",
        label_dp: "1"
    });

    const map_chart_2_query = {
        "Statistic": "Good",
        "Financial Year": latest_year,
        "Road Class": "C Class"
    };

    downloadButton(
        "chart-2-capture",
        "SCANNERLGD",
        dateFormat(SCANNERLGD_meta.updated),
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
            `<b>A roads -</b> major roads intended to provide large-scale transport links within or between areas.
<br></br>

<b>B roads -</b> roads intended to connect different areas, and to feed traffic between A roads and smaller roads on the network.
<br></br>

<b>C roads -</b> smaller roads intended to connect together unclassified roads with A and B roads.
<br></br>

<b>SCANNER -</b> Surface Condition Assessment for the National Network of Roads.
`,

            // SOURCE BOX
            `<p> <b>Publication -</b> <a href='https://www.infrastructure-ni.gov.uk/topics/road-network-and-condition'>Road network and condition<a/> </p>

<p> <b>Data Portal Table -</b> <a href='https://data.nisra.gov.uk/table/SCANNERLGD'>Condition of roads by road class </a></p>
`,

            // DATA MEANING BOX
            `<b>SCANNER - </b>Surface Condition Assessment for the National Network of Roads is a nationally accredited survey used to collect a wide range of data on the condition of the roads, from cracking to rutting to edge condition. 
<br></br>

The outputs from the SCANNER are combined to produce a Road Condition Index (RCI). 
<br></br>

An RCI greater than 100 indicates poor road conditions and a requirement to plan maintenance soon; an RCI between 40 and 100 suggests the road is in average condition and should be investigated soon; and an RCI less than 40 means the road is in good condition.
<br></br>

Data are presented on the percentage of A, B and C class roads in good, average or poor condition.`
        ]
    );
    // BuildR info boxes end


})
