const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// User Database including official Admin credentials
const validUsers = {
    'Nitidarpana2026@gmail.com': { password: 'Nitidarpana@20267', name: 'Niti-Darpana Official Admin', role: 'Super Admin HQ', ward: 'State HQ - Gandhinagar' },
    'admin': { password: 'admin123', name: 'Municipal Administrator', role: 'Super Admin', ward: 'Ward 01 - Secretariat' },
    'citizen': { password: 'user123', name: 'Rajesh Patel', role: 'Citizen User', ward: 'Ward 05 - Gandhinagar' }
};

// Official List of Municipalities & Sidebar Data
const municipalitiesData = {
    list: [
        { srNo: 1, zone: "Ahmedabad", district: "Ahmedabad", municipality: "Dholka", class: "A", email: "np_dholka@yahoo.co.in" },
        { srNo: 2, zone: "Ahmedabad", district: "Ahmedabad", municipality: "Viramgam", class: "B", email: "np_vgam@yahoo.co.in" },
        { srNo: 3, zone: "Ahmedabad", district: "Ahmedabad", municipality: "Bavla", class: "B", email: "np_bavla@yahoo.co.in" },
        { srNo: 4, zone: "Ahmedabad", district: "Ahmedabad", municipality: "Dhandhuka", class: "C", email: "np_dhandhuka@yahoo.co.in" },
        { srNo: 5, zone: "Ahmedabad", district: "Ahmedabad", municipality: "Sanand", class: "A", email: "np_sanand@yahoo.co.in" },
        { srNo: 6, zone: "Ahmedabad", district: "Ahmedabad", municipality: "Bareja", class: "C", email: "np_bareja@yahoo.co.in" },
        { srNo: 7, zone: "Ahmedabad", district: "Kheda", municipality: "Chaklasi", class: "B", email: "chaklasinp@yahoo.com" },
        { srNo: 8, zone: "Ahmedabad", district: "Kheda", municipality: "Kapadvanj", class: "B", email: "np_kapadvanj@yahoo.co.in" },
        { srNo: 9, zone: "Ahmedabad", district: "Kheda", municipality: "Mahemdayad", class: "C", email: "np_mbad@yahoo.co.in" },
        { srNo: 10, zone: "Ahmedabad", district: "Kheda", municipality: "Dakor", class: "B", email: "dakor_np@yahoo.com" },
        { srNo: 11, zone: "Ahmedabad", district: "Kheda", municipality: "Kheda", class: "C", email: "np_kheda@yahoo.co.in" },
        { srNo: 12, zone: "Ahmedabad", district: "Kheda", municipality: "Kanjari", class: "D", email: "np_kanjari@yahoo.co.in" },
        { srNo: 13, zone: "Ahmedabad", district: "Kheda", municipality: "Kathlal", class: "C", email: "kathlalnagarpalika2005@gmail.com" },
        { srNo: 14, zone: "Gandhinagar", district: "Gandhinagar", municipality: "Kalol", class: "A", email: "np_kalol@yahoo.co.in" },
        { srNo: 15, zone: "Gandhinagar", district: "Gandhinagar", municipality: "Dahegam", class: "C", email: "np_dahegam@yahoo.co.in" }
    ],
    resolutions: [
        { title: "6th Salary Pay", url: "https://udd.gujarat.gov.in/" },
        { title: "Laguttam", url: "https://udd.gujarat.gov.in/" },
        { title: "Laguttam Mahekam", url: "https://udd.gujarat.gov.in/" },
        { title: "Mahekam Kharch", url: "https://udd.gujarat.gov.in/" },
        { title: "Rahem Rahe Nokri Pratibandh", url: "https://udd.gujarat.gov.in/" }
    ],
    rulesAndNotifications: [
        { title: "RTI Notification", url: "https://rtionline.gujarat.gov.in/" },
        { title: "Urban Housing & Urban Development Notification", url: "https://udd.gujarat.gov.in/" },
        { title: "Urban Housing & Urban Development Fee Notification", url: "https://enagar.gujarat.gov.in/" },
        { title: "Urban Housing & Urban Development Time Limit Notification", url: "https://udd.gujarat.gov.in/" }
    ],
    usefulLinks: [
        { title: "Urban Development and Urban Housing Department, Government of Gujarat", url: "https://udd.gujarat.gov.in/" },
        { title: "e-Nagar Portal", url: "https://enagar.gujarat.gov.in/" },
        { title: "Gujarat Urban Development Mission (GUDM)", url: "https://gudm.gujarat.gov.in/" },
        { title: "Official Gujarat State Portal", url: "https://gujaratindia.gov.in/" }
    ]
};

const serviceData = {
    srvBirth: { title: "Birth Certificate Portal (eNagar Gujarat)", description: "Apply for new birth registration or download digitally signed certificates.", requirements: ["Hospital Birth Intimation Form", "Parents ID Proof", "Residential Address Proof"], processingTime: "3 to 5 Working Days", fee: "₹50 (Standard Fee as per Gujarat Municipal Act)", redirectUrl: "https://enagar.gujarat.gov.in/" },
    srvDeath: { title: "Death Certificate Portal (eNagar Gujarat)", description: "Register death records or apply for official municipal copies online.", requirements: ["Medical Cause of Death Certificate", "Deceased Identity Proof", "Applicant Identity Proof"], processingTime: "2 to 4 Working Days", fee: "₹0 (Free if registered within 21 days)", redirectUrl: "https://enagar.gujarat.gov.in/" },
    srvPropTax: { title: "Property Tax Payment Gateway", description: "Calculate property tax dues and pay online using Gujarat Cyber Treasury Payment Gateway.", dues: "₹2,450 (Current Financial Year)", discount: "10% Early Bird Rebate Applied under ULB Rules", redirectUrl: "https://enagar.gujarat.gov.in/" },
    srvWater: { title: "Water Bill Payment System", description: "View meter readings, pay bills, or request new commercial/residential water connections.", recentBill: "₹420 (Billing Period: June-July)", dueDate: "15th August", status: "Unpaid", redirectUrl: "https://enagar.gujarat.gov.in/" },
    srvBuilding: { title: "Building Plan Approval System (BPAS)", description: "Submit CAD structural drawings and architectural plans for municipal approval.", requirements: ["Property Ownership Title", "Registered Architect License", "Fire Dept NOC"], processingTime: "15 Working Days", redirectUrl: "https://enagar.gujarat.gov.in/" },
    srvTrade: { title: "Trade & Business Licensing Portal", description: "Apply for new commercial trade licenses or renew existing municipal shop permits.", requirements: ["GST Registration Certificate", "Premises Lease/Ownership Proof", "Fire Safety Clearance"], validity: "1 Year (Renewable online)", redirectUrl: "https://enagar.gujarat.gov.in/" },
    srvGrievance: { title: "Public Grievance Redressal Portal", description: "Lodge civic complaints regarding sanitation, roads, streetlights, or drainage.", averageResolution: "24 to 48 Hours", activeComplaintsCount: 142, redirectUrl: "https://enagar.gujarat.gov.in/" },
    srvHealth: { title: "Municipal Health Services & OPD Booking", description: "Find municipal health centers across Gujarat, check doctors availability, and book tokens.", hospitalsCount: 8, freeVaccinationCenters: 14, redirectUrl: "https://enagar.gujarat.gov.in/" },
    srvAgri: { title: "Agriculture & Soil Health Advisory", description: "Access local soil testing results, crop advisories, and weather forecasts.", currentAdvisory: "Monsoon Sowing Period: Optimal soil moisture detected across Gandhinagar and Ahmedabad agri belts.", redirectUrl: "https://enagar.gujarat.gov.in/" },
    srvSubsidy: { title: "Agricultural & Rural Subsidy Schemes", description: "Check eligibility for solar pumps, drip irrigation, and farm equipment subsidies.", activeSchemes: ["Solar Pump Scheme 2026 (80% Subsidy)", "Micro-Irrigation Incentive"], redirectUrl: "https://enagar.gujarat.gov.in/" },
    srvMarket: { title: "Market Yards & Daily Crop Prices (APMC Gujarat)", description: "Real-time crop price discovery across nearby government market yards.", prices: [{ crop: "Wheat", price: "₹2,275 / Quintal" }, { crop: "Soybean", price: "₹4,650 / Quintal" }, { crop: "Cotton", price: "₹7,100 / Quintal" }], redirectUrl: "https://enagar.gujarat.gov.in/" },
    srvTraining: { title: "Farmer Training Programs & Workshops", description: "Register for upcoming organic farming and modern equipment workshops.", nextEvent: "Drone Farming & Precision Spraying Workshop — Aug 20, 2026", redirectUrl: "https://enagar.gujarat.gov.in/" }
};

app.get('/api/accessibility', (req, res) => {
    res.json({
        success: true,
        title: "Accessibility & Screen Reader Access Portal",
        guidelines: "Compliant with Guidelines for Indian Government Websites (GIGW) and Web Content Accessibility Guidelines (WCAG) 2.1 AA.",
        screenReaderInfo: [
            { tool: "NVDA (NonVisual Desktop Access)", status: "Fully Supported (NVDA 2024.1+)" },
            { tool: "JAWS (Job Access With Speech)", status: "Fully Supported (JAWS 2023+)" },
            { tool: "VoiceOver (macOS / iOS)", status: "Fully Supported" },
            { tool: "TalkBack (Android OS)", status: "Fully Supported" }
        ],
        keyboardShortcuts: [
            { action: "Skip to Main Content", key: "Alt + S" },
            { action: "Open Accessibility Options", key: "Alt + A" },
            { action: "Toggle Dark / Light Theme", key: "Alt + D" },
            { action: "Change Portal Language", key: "Alt + L" }
        ]
    });
});

app.get('/api/municipalities', (req, res) => {
    res.json({
        success: true,
        title: "Commissionerate of Municipalities Administration, Gandhinagar",
        data: municipalitiesData
    });
});

app.get('/api/tenders', (req, res) => {
    res.json({
        success: true,
        tenders: [
            { id: "TND-GUJ-2026-001", title: "Installation of Smart Solar Micro-Grids across Rural Wards 1 to 15", estValue: "₹4.85 Crores", eMD: "₹97,000", dueDate: "25th August 2026", dept: "Gujarat Urban Development Mission (GUDM)" },
            { id: "TND-GUJ-2026-002", title: "Supply & Commissioning of AI Drone Soil Moisture Sensors", estValue: "₹1.20 Crores", eMD: "₹24,000", dueDate: "30th August 2026", dept: "Department of Agriculture, Gujarat" },
            { id: "TND-GUJ-2026-003", title: "Construction of Underground Storm Water Drainage - Sector 10/A", estValue: "₹8.50 Crores", eMD: "₹1,70,000", dueDate: "05th September 2026", dept: "Municipal Engineering Cell" }
        ]
    });
});

app.get('/api/notices', (req, res) => {
    res.json({
        success: true,
        notices: [
            { id: "NTC-01", tag: "IMPORTANT", date: "Aug 05, 2026", title: "Mandatory Wet & Dry Waste Segregation Compliance Order 2026", body: "All residential societies and commercial establishments must segregate waste. Non-compliance incurs penalty under Section 44-A." },
            { id: "NTC-02", tag: "SCHEME", date: "Aug 02, 2026", title: "Subsidized Solar Pump Distribution Drive Phase II", body: "Farmers with registered Krishi Aadhaar profiles can apply for 80% subsidized solar pumps on eNagar portal." },
            { id: "NTC-03", tag: "TAX REBATE", date: "Jul 28, 2026", title: "10% Early Bird Discount on Property Tax Payments Extended", body: "Pay your annual property tax before August 31st to avail 10% rebate." }
        ]
    });
});

app.get('/api/search', (req, res) => {
    const query = (req.query.q || '').toLowerCase();
    
    const db = [
        { title: "Birth Certificate Application", category: "Citizen Services", link: "https://enagar.gujarat.gov.in/" },
        { title: "Death Certificate Registration", category: "Citizen Services", link: "https://enagar.gujarat.gov.in/" },
        { title: "Property Tax Online Payment", category: "Citizen Services", link: "https://enagar.gujarat.gov.in/" },
        { title: "Water Bill Payment & Metering", category: "Citizen Services", link: "https://enagar.gujarat.gov.in/" },
        { title: "Building Plan Approval System (BPAS)", category: "Citizen Services", link: "https://enagar.gujarat.gov.in/" },
        { title: "Trade & Business Licensing Portal", category: "Citizen Services", link: "https://enagar.gujarat.gov.in/" },
        { title: "Public Grievance Redressal Portal", category: "Citizen Services", link: "https://enagar.gujarat.gov.in/" },
        { title: "Municipal Health Services & OPD Booking", category: "Citizen Services", link: "https://enagar.gujarat.gov.in/" },
        { title: "Agriculture & Soil Health Support", category: "Citizen Services", link: "https://enagar.gujarat.gov.in/" },
        { title: "Solar Pump & Rural Subsidy Schemes", category: "Citizen Services", link: "https://enagar.gujarat.gov.in/" },
        { title: "APMC Market Yards & Daily Crop Prices", category: "Citizen Services", link: "https://enagar.gujarat.gov.in/" },
        { title: "Farmer Training Programs & Workshops", category: "Citizen Services", link: "https://enagar.gujarat.gov.in/" },
        { title: "List Of Municipalities in Gujarat", category: "Municipalities", link: "https://udd.gujarat.gov.in/" },
        { title: "Urban Development & Urban Housing Dept", category: "Government Dept", link: "https://udd.gujarat.gov.in/" },
        { title: "e-Nagar Gujarat State Portal", category: "State Portal", link: "https://enagar.gujarat.gov.in/" },
        { title: "Gujarat Urban Development Mission (GUDM)", category: "Corporation", link: "https://gudm.gujarat.gov.in/" },
        { title: "Right to Information (RTI) Online Gujarat", category: "RTI Portal", link: "https://rtionline.gujarat.gov.in/" },
        { title: "Vegetation & GIS Satellite Monitoring Map", category: "GIS Telemetry", link: "https://server.arcgisonline.com/" }
    ];

    const filtered = db.filter(item => item.title.toLowerCase().includes(query) || item.category.toLowerCase().includes(query));
    
    res.json({
        success: true,
        query: req.query.q,
        results: filtered.length > 0 ? filtered : db
    });
});

app.get('/api/services/:id', (req, res) => {
    const serviceId = req.params.id;
    if (serviceData[serviceId]) {
        res.json({ success: true, data: serviceData[serviceId] });
    } else {
        res.status(404).json({ success: false, message: "Service data not found." });
    }
});

// LOGIN AUTHENTICATION ENDPOINT
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const trimmedUser = (username || '').trim();
    const trimmedPass = (password || '').trim();

    if (validUsers[trimmedUser] && validUsers[trimmedUser].password === trimmedPass) {
        const user = validUsers[trimmedUser];
        res.json({
            success: true,
            message: "Authentication Successful",
            user: { username: trimmedUser, name: user.name, role: user.role, ward: user.ward }
        });
    } else {
        res.status(401).json({
            success: false,
            message: "Invalid credentials. Use 'Nitidarpana2026@gmail.com' and 'Nitidarpana@20267'."
        });
    }
});

app.post('/api/track', (req, res) => {
    const { trackingId } = req.body;
    if (!trackingId || trackingId.trim() === '') {
        return res.status(400).json({ success: false, message: "Please provide a valid Tracking or Application ID." });
    }
    
    res.json({
        success: true,
        trackingId: trackingId.toUpperCase(),
        status: "In Progress (Verified by ULB)",
        stage: "Document Verification Completed at Gandhinagar HQ",
        assignedOfficer: "Ramesh Patel (Senior Ward Inspector)",
        estimatedCompletion: "14th August 2026"
    });
});

app.post('/api/rewards/action', (req, res) => {
    const { actionType } = req.body;
    const rewardResponses = {
        claim: { title: "Green Rewards Program (Gujarat Municipal Act)", policy: "Section 44-A: Environmental Conservation Incentives", message: "Your 120 Green Points have been credited.", rules: ["Tree Plantation Drive: +50 Points per verified sapling.", "Wet & Dry Waste Segregation: +30 Points monthly."] },
        penaltyNotice: { title: "Environmental Violation Penalty Framework", policy: "Gujarat Urban Waste Management Rules 2026", message: "Your record shows 0 active unpaid penalties.", rules: ["Illegal Tree Cutting: Penalty up to ₹10,000.", "Public Littering: Penalty ₹500 to ₹2,000."] },
        redeem: { title: "Citizen Eco Score Benefit Redemption", policy: "State Urban Development Department Circular #UDD-2026", message: "Eco Voucher #GUJ-ECO-9921 active! 15% Municipal Tax Rebate applied.", rules: ["Score 80+: Eligible for 15% Property Tax Subsidy."] },
        ranking: { title: "Ward Green Ranking Methodology", policy: "Swachh City & Urban Forest Metric Index - Gujarat State", message: "Ward #05 (Gandhinagar Belt) is currently ranked #05 out of 150 Wards.", rules: ["Top 10 Wards receive ₹50 Lakhs additional infrastructure grant."] }
    };
    res.json({ success: true, data: rewardResponses[actionType] || { title: "Success", message: "Action executed successfully." } });
});

// MAP TELEMETRY ENDPOINT
app.get('/api/map-data', (req, res) => {
    res.json({
        success: true,
        region: "State of Gujarat (Full Coverage GIS Telemetry)",
        center: [22.2587, 71.1924],
        zoom: 7,
        gujaratForestPercentage: "11.03% (21,648.93 Sq. Km. Total Green Cover)",
        forestCover: "15,016.64 Sq. Km. (7.65%)",
        treeCover: "6,632.29 Sq. Km. (3.38%)",
        mangroveCover: "1,164.06 Sq. Km.",
        activeSensors: 840,
        satelliteTileUrl: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        attribution: "Tiles &copy; Esri World Imagery — Gujarat GIS Forest Telemetry",
        markers: [
            { lat: 23.2156, lng: 72.6369, name: "Gandhinagar Capital Green Belt", status: "Urban Canopy: 58.3% (342 Sensors Active)" },
            { lat: 21.1242, lng: 70.5215, name: "Gir National Park Reserve (Junagadh)", status: "Dense Forest: 74.2% (Lion Sanctuary Zone)" },
            { lat: 20.8997, lng: 73.6931, name: "Dangs Dense Rainforest Zone (Ahwa)", status: "Forest Cover: 83.1% (Highest Density in State)" },
            { lat: 23.8315, lng: 69.8312, name: "Kachchh Mangrove & Coastal Reserve", status: "Mangrove Cover: 708.42 Sq. Km. (Coastal Defense)" },
            { lat: 23.0225, lng: 72.5714, name: "Ahmedabad Municipal Eco Corridor", status: "Urban Canopy: 34.1% (Tree Plantation Zone)" },
            { lat: 21.1702, lng: 72.8311, name: "Surat Tapi River Green Belt", status: "Urban Canopy: 41.5% (Vegetation Telemetry Active)" },
            { lat: 22.3072, lng: 73.1812, name: "Vadodara Vishwamitri Eco Corridor", status: "Green Cover: 38.9% (Canopy Density Monitored)" },
            { lat: 22.3039, lng: 70.8022, name: "Rajkot Urban Forest Belt", status: "Green Cover: 29.4% (Afforestation Site)" },
            { lat: 21.7645, lng: 72.1519, name: "Bhavnagar Blackbuck Reserve Zone", status: "Grassland & Canopy Cover: 46.2%" },
            { lat: 21.6417, lng: 69.6293, name: "Porbandar Coastal Green Reserve", status: "Coastal Vegetation: 42.1%" },
            { lat: 24.1724, lng: 72.4346, name: "Banaskantha Balaram Ambaji Sanctuary", status: "Forest Cover: 62.8% (Wildlife Sanctuary)" },
            { lat: 23.6000, lng: 72.9667, name: "Sabarkantha Polo Forest Corridor", status: "Dense Forest Cover: 78.5% (Heritage Forest)" }
        ]
    });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});