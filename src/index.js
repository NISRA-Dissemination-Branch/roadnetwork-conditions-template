import { insertHeader, insertFooter, insertHead, insertNavButtons } from "./utils/page-layout.js";
import { readData } from "./utils/read-data.js";
import { insertValue } from "./utils/insert-value.js";
import { latest_year, updateYearSpans, first_year } from "./utils/update-years.js";
import { config } from "./config/config.js";
import { initCookieConsent } from "./utils/cookies.js";

window.addEventListener("DOMContentLoaded", async () => {

    await insertHead("Home");
    initCookieConsent();
    insertHeader();
    insertNavButtons();
    insertFooter();


    // Insert values into homepage cards below

    // Content for card 1

    const [RDLENGLGD_data, RDLENGLGD_meta] = await readData("RDLENGLGD");
    updateYearSpans(RDLENGLGD_data, RDLENGLGD_meta);

    const headline_1_raw = RDLENGLGD_data
        .filter(row => row["Statistic"] == "Total length of roads" && row["Financial Year"] == latest_year && row["Local Government District"] == "Northern Ireland")
        .map(col => col["All Road Type"])[0];

    // BuildR display value: 25,970
    const headline_1 = headline_1_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("headline-1-value", headline_1);


    // Content for card 2

    const [SDILGDCLASS_data, SDILGDCLASS_meta] = await readData("SDILGDCLASS");

    const headline_2_raw = SDILGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["All road types"])[0];

    // BuildR display value: 91,715
    const headline_2 = headline_2_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("headline-2-value", headline_2);


    // Content for card 3

    const [SDRLGDCLASS_data, SDRLGDCLASS_meta] = await readData("SDRLGDCLASS");

    const headline_3_raw = SDRLGDCLASS_data
        .filter(row => row["Local Government District"] == "Northern Ireland")
        .map(col => col["All road types"])[0];

    // BuildR display value: 81,483
    const headline_3 = headline_3_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("headline-3-value", headline_3);


    // Content for card 4

    const [SCANNERLGD_data, SCANNERLGD_meta] = await readData("SCANNERLGD");

    const headline_4_raw = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Good" && row["Financial Year"] == latest_year && row["Local Government District"] == "Northern Ireland")
        .map(col => col["A Class"])[0];

    // BuildR display value: 80.0
    const headline_4 = headline_4_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    insertValue("headline-4-value", headline_4);


    // Content for card 5

    const headline_5_raw = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Good" && row["Financial Year"] == latest_year && row["Local Government District"] == "Northern Ireland")
        .map(col => col["B Class"])[0];

    // BuildR display value: 72.9
    const headline_5 = headline_5_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    insertValue("headline-5-value", headline_5);


    // Content for card 6

    const headline_6_raw = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Good" && row["Financial Year"] == latest_year && row["Local Government District"] == "Northern Ireland")
        .map(col => col["C Class"])[0];

    // BuildR display value: 60.9
    const headline_6 = headline_6_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    insertValue("headline-6-value", headline_6);


    // Content for card 7

    const headline_7_raw = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Poor" && row["Financial Year"] == latest_year && row["Local Government District"] == "Northern Ireland")
        .map(col => col["A Class"])[0];

    // BuildR display value: 2.4
    const headline_7 = headline_7_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    insertValue("headline-7-value", headline_7);


    // Content for card 8

    const headline_8_raw = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Poor" && row["Financial Year"] == latest_year && row["Local Government District"] == "Northern Ireland")
        .map(col => col["B Class"])[0];

    // BuildR display value: 3.6
    const headline_8 = headline_8_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    insertValue("headline-8-value", headline_8);


    // Content for card 9

    const headline_9_raw = SCANNERLGD_data
        .filter(row => row["Statistic"] == "Poor" && row["Financial Year"] == latest_year && row["Local Government District"] == "Northern Ireland")
        .map(col => col["C Class"])[0];

    // BuildR display value: 6.3
    const headline_9 = headline_9_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
    insertValue("headline-9-value", headline_9);


})
