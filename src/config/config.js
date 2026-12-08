export const config = {
    // Dashboard title
    "title": "Northern Ireland road network and condition",

    // Set order of page links and display text in navigation bar
    "navigation": [
  {
    "href": "index.html",
    "text": "Home"
  },
  {
    "href": "road-network.html",
    "text": "Road network"
  },
  {
    "href": "road-conditions-a-roads.html",
    "text": "Road conditions (A-roads)"
  },
  {
    "href": "road-conditions-b-roads.html",
    "text": "Road conditions (B-roads)"
  },
  {
    "href": "road-conditions-c-roads.html",
    "text": "Road conditions (C-roads)"
  },
  {
    "href": "surface-defects-instructed.html",
    "text": "Surface defects instructed"
  },
  {
    "href": "surface-defects-repaired.html",
    "text": "Surface defects repaired"
  },
  {
    "href": "user-notes.html",
    "text": "User Notes"
  }
],
    
    // Version of NISRA Data portal to use.
    // Enter "data" for the live portal or "pp" for the pre-production portal.
    "portal": "data",

    // Departmental abbreviations. See departments.js for available options
    "department": "DfI",

    // Data portal tables to use in the dashboard.
    // Re-run "src/r/data.R" script after each update to list below
    "matrix": ["SCANNERLGD", "SDRLGD", "SDILGD", "SDILGDCLASS", "SDRLGDCLASS", "RDLENGLGD"],
    
    "rateit": "link-to-rateit"
    
}
