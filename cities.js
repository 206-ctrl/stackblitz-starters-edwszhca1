const realCitiesLibrary = {
  "Alabama": [
      { name: "Huntsville", lat: 34.7304, lng: -86.5861, population: 221933, strat_importance: 95, ind_output: 90 }, // Aerospace/Missile Defense Hub
      { name: "Birmingham", lat: 33.5186, lng: -86.8104, population: 196575, strat_importance: 80, ind_output: 85 }, // Industrial/Steel & Health Core
      { name: "Montgomery", lat: 32.3774, lng: -86.3006, population: 198014, strat_importance: 90, ind_output: 70 }, // Capital / Maxwell AFB Logistics
      { name: "Mobile", lat: 30.6954, lng: -88.0399, population: 184852, strat_importance: 88, ind_output: 82 }, // Major Deepwater Seaport / Shipbuilding
      { name: "Tuscaloosa", lat: 33.2098, lng: -87.5692, population: 100618, strat_importance: 65, ind_output: 75 }, // Manufacturing & Education
      { name: "Hoover", lat: 33.4054, lng: -86.8114, population: 92435, strat_importance: 55, ind_output: 60 },
      { name: "Auburn", lat: 32.6099, lng: -85.4808, population: 78564, strat_importance: 60, ind_output: 58 },
      { name: "Dothan", lat: 31.2232, lng: -85.3905, population: 71301, strat_importance: 62, ind_output: 64 }, // Regional Agricultural Logistics
      { name: "Madison", lat: 34.6993, lng: -86.7483, population: 58275, strat_importance: 70, ind_output: 78 }, // High-Tech Spillover
      { name: "Florence", lat: 34.8012, lng: -87.6773, population: 40488, strat_importance: 50, ind_output: 55 }
  ],
  "Alaska": [
      { name: "Anchorage", lat: 61.2181, lng: -149.9003, population: 287145, strat_importance: 98, ind_output: 85 }, // Joint Base Elmendorf-Richardson / Global Air Cargo
      { name: "Fairbanks", lat: 64.8378, lng: -147.7164, population: 32703, strat_importance: 92, ind_output: 75 }, // Fort Wainwright / Arctic Defense Operations
      { name: "Juneau", lat: 58.3019, lng: -134.4197, population: 31974, strat_importance: 85, ind_output: 50 }, // Territorial Capital
      { name: "Sitka", lat: 57.0514, lng: -135.3300, population: 8391, strat_importance: 68, ind_output: 55 }, // Coast Guard Air Station
      { name: "Ketchikan", lat: 55.3422, lng: -131.6461, population: 8089, strat_importance: 62, ind_output: 60 }, // Maritime Gateway
      { name: "Wasilla", lat: 61.5814, lng: -149.4394, population: 9355, strat_importance: 50, ind_output: 52 },
      { name: "Kenai", lat: 60.5544, lng: -151.2583, population: 7421, strat_importance: 60, ind_output: 68 }, // Energy / Natural Gas Infrastructure
      { name: "Kodiak", lat: 57.7900, lng: -152.4072, population: 5431, strat_importance: 75, ind_output: 58 }, // Major Pacific Coast Guard Base
      { name: "Bethel", lat: 60.7922, lng: -161.7558, population: 6272, strat_importance: 70, ind_output: 40 }, // Western Logistics Hub
      { name: "Palmer", lat: 61.5997, lng: -149.1128, population: 6003, strat_importance: 45, ind_output: 48 }
  ],
  "Arizona": [
      { name: "Phoenix", lat: 33.4484, lng: -112.0740, population: 1624569, strat_importance: 96, ind_output: 94 }, // Capital / Tech, Semiconductor, Industrial Power
      { name: "Tucson", lat: 32.2226, lng: -110.9747, population: 543242, strat_importance: 90, ind_output: 85 }, // Davis-Monthan AFB / Aerospace / Defense Production
      { name: "Mesa", lat: 33.4152, lng: -111.8315, population: 509475, strat_importance: 78, ind_output: 82 }, // Aerospace Manufacturing
      { name: "Chandler", lat: 33.3062, lng: -111.8413, population: 279458, strat_importance: 82, ind_output: 90 }, // Major Semiconductor Hub
      { name: "Scottsdale", lat: 33.4942, lng: -111.9261, population: 242753, strat_importance: 70, ind_output: 75 },
      { name: "Glendale", lat: 33.5387, lng: -112.1860, population: 249630, strat_importance: 85, ind_output: 72 }, // Luke AFB (F-35 Training Command)
      { name: "Gilbert", lat: 33.3528, lng: -111.7890, population: 273136, strat_importance: 65, ind_output: 70 },
      { name: "Tempe", lat: 33.4255, lng: -111.9400, population: 184118, strat_importance: 75, ind_output: 80 }, // High-Tech Industry / Logistics Center
      { name: "Peoria", lat: 33.5806, lng: -112.2374, population: 194917, strat_importance: 60, ind_output: 65 },
      { name: "Surprise", lat: 33.6292, lng: -112.3679, population: 149191, strat_importance: 58, ind_output: 60 }
  ],
  "Arkansas": [
      { name: "Little Rock", lat: 34.7465, lng: -92.2896, population: 202952, strat_importance: 95, ind_output: 80 }, // Capital / Little Rock AFB Airlift Hub
      { name: "Fort Smith", lat: 35.3859, lng: -94.3985, population: 89431, strat_importance: 75, ind_output: 78 }, // Border Logistics / Manufacturing Base
      { name: "Fayetteville", lat: 36.0822, lng: -94.1719, population: 95230, strat_importance: 70, ind_output: 65 },
      { name: "Springdale", lat: 36.1867, lng: -94.1288, population: 87401, strat_importance: 72, ind_output: 82 }, // Food Production Industrial Complex
      { name: "Jonesboro", lat: 35.8423, lng: -90.7043, population: 79344, strat_importance: 68, ind_output: 72 }, // Regional Trade Hub
      { name: "Rogers", lat: 36.3320, lng: -94.1185, population: 71112, strat_importance: 65, ind_output: 70 },
      { name: "North Little Rock", lat: 34.7695, lng: -92.2679, population: 64591, strat_importance: 78, ind_output: 75 }, // Major Rail Yards and Transload Hubs
      { name: "Conway", lat: 35.0887, lng: -92.4421, population: 66649, strat_importance: 60, ind_output: 64 },
      { name: "Bentonville", lat: 36.3724, lng: -94.2088, population: 56901, strat_importance: 85, ind_output: 60 }, // Global Corporate HQ Hub
      { name: "Pine Bluff", lat: 34.2284, lng: -92.0032, population: 40243, strat_importance: 70, ind_output: 68 } // Pine Bluff Arsenal Security Asset
  ],
  "California": [
      { name: "Los Angeles", lat: 34.0522, lng: -118.2437, population: 3822238, strat_importance: 100, ind_output: 98 }, // Port Complex / Aerospace / Tech Manufacturing
      { name: "San Diego", lat: 32.7157, lng: -117.1611, population: 1381162, strat_importance: 100, ind_output: 92 }, // Major Naval Base & Shipyards / Biotech
      { name: "San Jose", lat: 37.3382, lng: -121.8863, population: 1013240, strat_importance: 95, ind_output: 100 }, // Silicon Valley Semiconductor & Tech Center
      { name: "San Francisco", lat: 37.7749, lng: -122.4194, population: 815201, strat_importance: 92, ind_output: 88 }, // Global Maritime Bay Logistics
      { name: "Fresno", lat: 36.7378, lng: -119.7871, population: 544510, strat_importance: 80, ind_output: 85 }, // Central Valley Agricultural / Food Supply Core
      { name: "Sacramento", lat: 38.5816, lng: -121.4944, population: 525041, strat_importance: 95, ind_output: 78 }, // Capital City Command Center
      { name: "Long Beach", lat: 33.7701, lng: -118.1937, population: 451307, strat_importance: 94, ind_output: 90 }, // Port of Long Beach Gateway
      { name: "Oakland", lat: 37.8044, lng: -122.2712, population: 433823, strat_importance: 88, ind_output: 84 }, // Major Container Port Terminal
      { name: "Bakersfield", lat: 35.3733, lng: -119.0187, population: 407615, strat_importance: 82, ind_output: 92 }, // Energy / Refining / Extraction Hub
      { name: "Anaheim", lat: 33.8366, lng: -117.9143, population: 345940, strat_importance: 76, ind_output: 80 }
  ],
  "Colorado": [
    { name: "Denver", lat: 39.7392, lng: -104.9903, population: 711463, strat_importance: 96, ind_output: 88 }, // Capital / Aerospace & Telecom Center
    { name: "Colorado Springs", lat: 38.8339, lng: -104.8214, population: 483956, strat_importance: 100, ind_output: 82 }, // NORAD / Space Force Command / Air Force Academy
    { name: "Aurora", lat: 39.7294, lng: -104.8319, population: 390126, strat_importance: 88, ind_output: 78 }, // Buckley Space Force Base
    { name: "Fort Collins", lat: 40.5853, lng: -105.0844, population: 168538, strat_importance: 70, ind_output: 84 }, // Clean Energy Research / Tech Hub
    { name: "Lakewood", lat: 39.7047, lng: -105.0814, population: 156120, strat_importance: 75, ind_output: 65 }, // Denver Federal Center Hub
    { name: "Thornton", lat: 39.8680, lng: -104.9878, population: 142645, strat_importance: 60, ind_output: 68 },
    { name: "Arvada", lat: 39.8028, lng: -105.0875, population: 121773, strat_importance: 58, ind_output: 62 },
    { name: "Westminster", lat: 39.8367, lng: -105.0372, population: 114563, strat_importance: 62, ind_output: 70 },
    { name: "Pueblo", lat: 38.2544, lng: -104.6091, population: 112029, strat_importance: 80, ind_output: 85 }, // Heavy Manufacturing / Pueblo Chemical Depot
    { name: "Centennial", lat: 39.5792, lng: -104.8769, population: 106965, strat_importance: 68, ind_output: 74 }
],
"Connecticut": [
    { name: "Bridgeport", lat: 41.1792, lng: -73.1894, population: 148333, strat_importance: 82, ind_output: 80 }, // Industrial Seaport Center
    { name: "Stamford", lat: 41.0534, lng: -73.5387, population: 136341, strat_importance: 78, ind_output: 75 }, // Major Corporate Finance Center
    { name: "New Haven", lat: 41.3083, lng: -72.9279, population: 135081, strat_importance: 80, ind_output: 70 }, // Deepwater Port / Rail Hub
    { name: "Hartford", lat: 41.7637, lng: -72.6851, population: 120576, strat_importance: 90, ind_output: 78 }, // Capital / Aerospace Components / Insurance Hub
    { name: "Waterbury", lat: 41.5582, lng: -73.0515, population: 113783, strat_importance: 65, ind_output: 72 }, // Historic Manufacturing/Metalworking
    { name: "Norwalk", lat: 41.1176, lng: -73.4079, population: 91101, strat_importance: 62, ind_output: 66 },
    { name: "Danbury", lat: 41.3948, lng: -73.4540, population: 86711, strat_importance: 68, ind_output: 74 }, // Industrial Technology Manufacturing
    { name: "New Britain", lat: 41.6676, lng: -72.7834, population: 73841, strat_importance: 60, ind_output: 70 }, // Hardware Manufacturing
    { name: "Bristol", lat: 41.6718, lng: -72.9493, population: 60695, strat_importance: 70, ind_output: 68 }, // Media/Broadcasting Hub
    { name: "Meriden", lat: 41.5381, lng: -72.8070, population: 60638, strat_importance: 58, ind_output: 62 }
],
"Delaware": [
    { name: "Wilmington", lat: 39.7459, lng: -75.5466, population: 70635, strat_importance: 85, ind_output: 82 }, // Port of Wilmington / Corporate Hub / Chemical Sector
    { name: "Dover", lat: 39.1582, lng: -75.5244, population: 38594, strat_importance: 95, ind_output: 70 }, // Capital / Dover AFB (Strategic Airlift Command)
    { name: "Newark", lat: 39.6837, lng: -75.7497, population: 31155, strat_importance: 70, ind_output: 76 }, // Automotive/Chemical Engineering Research
    { name: "Middletown", lat: 39.4496, lng: -75.7163, population: 24525, strat_importance: 65, ind_output: 68 }, // Rapid Logistics Centers
    { name: "Smyrna", lat: 39.2998, lng: -75.6055, population: 13580, strat_importance: 58, ind_output: 55 },
    { name: "Milford", lat: 38.9126, lng: -75.4266, population: 11790, strat_importance: 60, ind_output: 62 }, // Agricultural Processing
    { name: "Seaford", lat: 38.6412, lng: -75.6110, population: 8432, strat_importance: 55, ind_output: 60 },
    { name: "Georgetown", lat: 38.6907, lng: -75.3857, population: 7561, strat_importance: 62, ind_output: 52 }, // County Seat / Aviation Logistics
    { name: "Elsmere", lat: 39.7404, lng: -75.6024, population: 6185, strat_importance: 50, ind_output: 54 },
    { name: "New Castle", lat: 39.6596, lng: -75.5666, population: 5410, strat_importance: 72, ind_output: 65 } // Historic Delaware River Port Terminal
],
"Florida": [
    { name: "Jacksonville", lat: 30.3322, lng: -81.6557, population: 954614, strat_importance: 95, ind_output: 90 }, // Massive Seaport / NS Mayport / NAS Jacksonville
    { name: "Miami", lat: 25.7617, lng: -80.1918, population: 444211, strat_importance: 98, ind_output: 88 }, // PortMiami Infrastructure / US Southern Command HQ
    { name: "Tampa", lat: 27.9506, lng: -82.4572, population: 387970, strat_importance: 96, ind_output: 86 }, // MacDill AFB (CENTCOM HQ) / Major Gulf Port
    { name: "Orlando", lat: 28.5383, lng: -81.3792, population: 309154, strat_importance: 85, ind_output: 82 }, // Core Rail/Highway Crossroads / Military Simulation Command
    { name: "St. Petersburg", lat: 27.7676, lng: -82.6403, population: 257903, strat_importance: 75, ind_output: 78 }, // Marine Research Base / Coast Guard Base
    { name: "Hialeah", lat: 25.8576, lng: -80.2781, population: 222442, strat_importance: 70, ind_output: 75 }, // High Industrial Density / Manufacturing Hub
    { name: "Tallahassee", lat: 30.4383, lng: -84.2807, population: 197102, strat_importance: 92, ind_output: 65 }, // State Capital Network Center
    { name: "Port St. Lucie", lat: 27.2730, lng: -80.3582, population: 211514, strat_importance: 68, ind_output: 70 },
    { name: "Cape Coral", lat: 26.5629, lng: -81.9495, population: 201726, strat_importance: 65, ind_output: 68 },
    { name: "Fort Lauderdale", lat: 26.1224, lng: -80.1373, population: 182025, strat_importance: 82, ind_output: 80 } // Port Everglades Petroleum Inlet
],
"Georgia": [
    { name: "Atlanta", lat: 33.7490, lng: -84.3880, population: 499104, strat_importance: 100, ind_output: 94 }, // Capital / Logistics Nexus / Hartsfield-Jackson Core
    { name: "Augusta", lat: 33.4735, lng: -82.0105, population: 202096, strat_importance: 95, ind_output: 84 }, // Fort Eisenhower (Cyber Command Core) / Nuclear Production
    { name: "Columbus", lat: 32.4610, lng: -84.9877, population: 202824, strat_importance: 92, ind_output: 80 }, // Fort Moore (Infantry Command Command Core)
    { name: "Macon", lat: 32.8407, lng: -83.6324, population: 157159, strat_importance: 85, ind_output: 82 }, // Robins AFB Logistics Depot Neighbor / Interstate Hub
    { name: "Savannah", lat: 32.0809, lng: -81.0912, population: 147915, strat_importance: 94, ind_output: 88 }, // Port of Savannah (Major Atlantic Container Hub) / Hunter AAF
    { name: "Athens", lat: 33.9519, lng: -83.3576, population: 127315, strat_importance: 68, ind_output: 72 }, // Biotech / Industrial Research Sector
    { name: "Sandy Springs", lat: 33.9304, lng: -84.3733, population: 107102, strat_importance: 72, ind_output: 78 }, // Corporate Operations Center
    { name: "South Fulton", lat: 33.6496, lng: -84.5317, population: 108025, strat_importance: 64, ind_output: 70 },
    { name: "Roswell", lat: 34.0232, lng: -84.3616, population: 92530, strat_importance: 60, ind_output: 66 },
    { name: "Johns Creek", lat: 34.0289, lng: -84.1986, population: 82203, strat_importance: 58, ind_output: 64 }
],
"Hawaii": [
  { name: "Honolulu", lat: 21.3069, lng: -157.8583, population: 350964, strat_importance: 100, ind_output: 82 }, // Pacific Command HQ / Pearl Harbor Naval Base
  { name: "East Honolulu", lat: 21.2892, lng: -157.7172, population: 49914, strat_importance: 60, ind_output: 45 },
  { name: "Pearl City", lat: 21.3973, lng: -157.9752, population: 45295, strat_importance: 90, ind_output: 70 }, // Strategic Fuel & Naval Logistics
  { name: "Hilo", lat: 19.7241, lng: -155.0868, population: 44181, strat_importance: 78, ind_output: 65 }, // Largest Port on Big Island / Aviation Hub
  { name: "Waipahu", lat: 21.3867, lng: -158.0092, population: 38234, strat_importance: 72, ind_output: 60 },
  { name: "Kailua", lat: 21.3973, lng: -157.7395, population: 37511, strat_importance: 85, ind_output: 48 }, // MCB Hawaii (Marine Corps Base)
  { name: "Kaneohe", lat: 21.4181, lng: -157.8036, population: 33810, strat_importance: 82, ind_output: 50 }, // Naval Air Operations Support
  { name: "Kahului", lat: 20.8893, lng: -156.4681, population: 28219, strat_importance: 76, ind_output: 68 }, // Maui Commercial Port & Aviation Hub
  { name: "Mililani Town", lat: 21.4501, lng: -158.0123, population: 27624, strat_importance: 70, ind_output: 55 }, // NSA Hawaii Cryptology Center Nearby
  { name: "Ewa Beach", lat: 21.3156, lng: -158.0090, population: 16415, strat_importance: 65, ind_output: 52 }
],
"Idaho": [
  { name: "Boise", lat: 43.6150, lng: -116.2023, population: 235684, strat_importance: 95, ind_output: 88 }, // Capital / Gowen Field ANGB / Technology Core
  { name: "Meridian", lat: 43.6121, lng: -116.3915, population: 117635, strat_importance: 75, ind_output: 80 }, // Rapid Commercial/Logistics Hub
  { name: "Nampa", lat: 43.5807, lng: -116.5601, population: 100200, strat_importance: 78, ind_output: 84 }, // Industrial Processing / Rail Transload
  { name: "Idaho Falls", lat: 43.4927, lng: -112.0408, population: 64818, strat_importance: 90, ind_output: 86 }, // Idaho National Laboratory (Nuclear Research)
  { name: "Caldwell", lat: 43.6629, lng: -116.6874, population: 59996, strat_importance: 68, ind_output: 74 },
  { name: "Pocatello", lat: 42.8712, lng: -112.4455, population: 56320, strat_importance: 82, ind_output: 80 }, // Major Union Pacific Rail Yard Hub
  { name: "Coeur d'Alene", lat: 47.6778, lng: -116.7804, population: 54628, strat_importance: 72, ind_output: 70 }, // Northern Panhandle Trade Hub
  { name: "Twin Falls", lat: 42.5628, lng: -114.4602, population: 51897, strat_importance: 74, ind_output: 78 }, // Agricultural Supply/Logistics Center
  { name: "Post Falls", lat: 47.7121, lng: -116.9416, population: 38485, strat_importance: 62, ind_output: 68 },
  { name: "Lewiston", lat: 46.4165, lng: -117.0177, population: 34203, strat_importance: 76, ind_output: 72 } // Inland Seaport (Snake River Navigation)
],
"Illinois": [
  { name: "Chicago", lat: 41.8781, lng: -87.6298, population: 2746388, strat_importance: 100, ind_output: 100 }, // Global Logistics, Rail, Steel, Telecom, Tech
  { name: "Aurora", lat: 41.7606, lng: -88.3201, population: 180542, strat_importance: 78, ind_output: 85 }, // Heavy Manufacturing Center
  { name: "Joliet", lat: 41.5250, lng: -88.0817, population: 150362, strat_importance: 88, ind_output: 92 }, // Major Inland Port / Oil Refining / Rail Crossing
  { name: "Naperville", lat: 41.7503, lng: -88.1538, population: 149540, strat_importance: 74, ind_output: 88 }, // Tech & Science Corridor Center
  { name: "Rockford", lat: 42.2711, lng: -89.0940, population: 148655, strat_importance: 84, ind_output: 90 }, // Aerospace, Automotive Components, Heavy Tools
  { name: "Springfield", lat: 39.7817, lng: -89.6501, population: 114394, strat_importance: 92, ind_output: 70 }, // State Capital Network Hub
  { name: "Elgin", lat: 42.0354, lng: -88.2826, population: 114797, strat_importance: 68, ind_output: 75 },
  { name: "Peoria", lat: 40.6936, lng: -89.5890, population: 113150, strat_importance: 82, ind_output: 88 }, // Heavy Machinery & Engine Manufacturing
  { name: "Champaign", lat: 40.1164, lng: -88.2434, population: 88302, strat_importance: 76, ind_output: 80 }, // Supercomputing / High-Tech Innovation Center
  { name: "Waukegan", lat: 42.3636, lng: -87.8448, population: 89321, strat_importance: 80, ind_output: 78 } // Great Lakes Naval Station Base Neighbor
],
"Indiana": [
  { name: "Indianapolis", lat: 39.7684, lng: -86.1581, population: 887642, strat_importance: 98, ind_output: 94 }, // Capital / Major Rail-Highway Nexus / Aerospace
  { name: "Fort Wayne", lat: 41.0793, lng: -85.1394, population: 263886, strat_importance: 82, ind_output: 88 }, // Defense Electronics & Automotive Manufacturing
  { name: "Evansville", lat: 37.9716, lng: -87.5711, population: 117298, strat_importance: 85, ind_output: 86 }, // Ohio River Commercial Port / Manufacturing
  { name: "South Bend", lat: 41.6764, lng: -86.2520, population: 103453, strat_importance: 80, ind_output: 82 }, // Component Manufacturing & Logistics Corridor
  { name: "Carmel", lat: 39.9784, lng: -86.1180, population: 99757, strat_importance: 65, ind_output: 75 },
  { name: "Fishers", lat: 39.9556, lng: -86.0139, population: 98977, strat_importance: 62, ind_output: 72 },
  { name: "Bloomington", lat: 39.1653, lng: -86.5264, population: 84981, strat_importance: 70, ind_output: 74 }, // Crane Naval Surface Warfare Center Support
  { name: "Hammond", lat: 41.6834, lng: -87.5000, population: 77152, strat_importance: 86, ind_output: 92 }, // Calumet Industrial Complex / Heavy Steel Refining
  { name: "Gary", lat: 41.5934, lng: -87.3464, population: 69093, strat_importance: 88, ind_output: 95 }, // Major US Steel Production Mills / Deepwater Port
  { name: "Lafayette", lat: 40.4167, lng: -86.8753, population: 70783, strat_importance: 78, ind_output: 85 } // Heavy Machinery & Aerospace Research Hub
],
"Iowa": [
  { name: "Des Moines", lat: 41.5911, lng: -93.6037, population: 214133, strat_importance: 95, ind_output: 85 }, // Capital / Data Centers / National Logistics Crossroads
  { name: "Cedar Rapids", lat: 41.9779, lng: -91.6656, population: 137710, strat_importance: 84, ind_output: 90 }, // Aerospace Avionics (Collins) / Bio-Processing
  { name: "Davenport", lat: 41.5236, lng: -90.5776, population: 101724, strat_importance: 88, ind_output: 86 }, // Quad Cities / Mississippi Port / Rock Island Arsenal
  { name: "Sioux City", lat: 42.4964, lng: -96.4059, population: 85797, strat_importance: 76, ind_output: 80 }, // Missouri River Tri-State Trade/Agri Hub
  { name: "Iowa City", lat: 41.6611, lng: -91.5302, population: 74828, strat_importance: 72, ind_output: 68 }, // Medical & Scientific Infrastructure
  { name: "Waterloo", lat: 42.4928, lng: -92.3426, population: 67314, strat_importance: 74, ind_output: 82 }, // Heavy Tractor / Drivetrain Manufacturing
  { name: "Council Bluffs", lat: 41.2619, lng: -95.8524, population: 62799, strat_importance: 82, ind_output: 78 }, // Major Omaha Rail Hub Border Gateway
  { name: "Ames", lat: 42.0308, lng: -93.6319, population: 66427, strat_importance: 78, ind_output: 72 }, // National Animal Disease Center / Tech Research
  { name: "Dubuque", lat: 42.5006, lng: -90.6646, population: 59667, strat_importance: 75, ind_output: 76 }, // Mississippi River Lock & Dam Manufacturing Hub
  { name: "Ankeny", lat: 41.7297, lng: -93.6033, population: 67887, strat_importance: 64, ind_output: 74 }
],
"Kansas": [
  { name: "Wichita", lat: 37.6872, lng: -97.3301, population: 397532, strat_importance: 96, ind_output: 95 }, // Air Capital of the World / McConnell AFB (Refueling)
  { name: "Overland Park", lat: 38.9822, lng: -94.6708, population: 197238, strat_importance: 72, ind_output: 80 }, // Telecom & Corporate Infrastructure
  { name: "Kansas City", lat: 39.1141, lng: -94.6275, population: 156607, strat_importance: 90, ind_output: 92 }, // Massive Rail Yards / Auto Assembly / Logistics
  { name: "Olathe", lat: 38.8814, lng: -94.8191, population: 141290, strat_importance: 76, ind_output: 82 }, // Aviation Electronics (Garmin HQ) / Distribution
  { name: "Topeka", lat: 39.0474, lng: -95.6816, population: 126587, strat_importance: 94, ind_output: 72 }, // State Capital / Forbes Field Air National Guard
  { name: "Lawrence", lat: 38.9717, lng: -95.2353, population: 94934, strat_importance: 68, ind_output: 65 },
  { name: "Shawnee", lat: 39.0228, lng: -94.7152, population: 67311, strat_importance: 60, ind_output: 70 },
  { name: "Lenexa", lat: 38.9514, lng: -94.7336, population: 57434, strat_importance: 70, ind_output: 78 }, // Logistics & Distribution Warehousing Hub
  { name: "Manhattan", lat: 39.1836, lng: -96.5717, population: 54100, strat_importance: 88, ind_output: 60 }, // Fort Riley Border (1st Infantry Division) / Biosecurity
  { name: "Salina", lat: 38.8403, lng: -97.6114, population: 46889, strat_importance: 78, ind_output: 75 } // Regional Crossroads / Aviation Training Base
],
"Kentucky": [
  { name: "Louisville", lat: 38.2527, lng: -85.7585, population: 633045, strat_importance: 98, ind_output: 96 }, // UPS Worldport Air Hub / Ford Assembly / Ohio River Port
  { name: "Lexington", lat: 38.0406, lng: -84.5037, population: 322570, strat_importance: 82, ind_output: 85 }, // Lexmark HQ / Aerospace & Tech Manufacturing
  { name: "Bowling Green", lat: 36.9903, lng: -86.4436, population: 72294, strat_importance: 76, ind_output: 88 }, // Corvette Assembly / Automotive Manufacturing Core
  { name: "Owensboro", lat: 37.7742, lng: -87.1133, population: 60183, strat_importance: 70, ind_output: 75 }, // Ohio River Trade / Aluminum & Manufacturing
  { name: "Covington", lat: 39.0837, lng: -84.5086, population: 40961, strat_importance: 80, ind_output: 78 }, // Cincinnati Border Rail/Logistics Gateway
  { name: "Richmond", lat: 37.7448, lng: -84.2938, population: 34580, strat_importance: 85, ind_output: 68 }, // Blue Grass Army Depot (Munitions Storage)
  { name: "Georgetown", lat: 38.2098, lng: -84.5588, population: 37086, strat_importance: 74, ind_output: 94 }, // Massive Toyota Manufacturing Complex
  { name: "Florence", lat: 38.9989, lng: -84.6266, population: 31946, strat_importance: 72, ind_output: 80 }, // Northern KY Logistics Corridor
  { name: "Hopkinsville", lat: 36.8656, lng: -87.4889, population: 31577, strat_importance: 90, ind_output: 70 }, // Fort Campbell Border (101st Airborne Division)
  { name: "Frankfort", lat: 38.2009, lng: -84.8733, population: 28602, strat_importance: 92, ind_output: 60 } // State Capital Network Hub
],
"Louisiana": [
  { name: "New Orleans", lat: 29.9511, lng: -90.0715, population: 383997, strat_importance: 100, ind_output: 92 }, // Massive Mississippi River Seaport / NASA Michoud Facility
  { name: "Baton Rouge", lat: 30.4515, lng: -91.1871, population: 227470, strat_importance: 96, ind_output: 98 }, // Capital / Major Deepwater Port / Major Chemical Refining
  { name: "Shreveport", lat: 32.5149, lng: -93.7503, population: 187593, strat_importance: 95, ind_output: 82 }, // Barksdale AFB (Air Force Global Strike Command / B-52s)
  { name: "Lafayette", lat: 30.2241, lng: -92.0198, population: 121374, strat_importance: 80, ind_output: 88 }, // Energy Sector Supply Hub / Gulf Operations
  { name: "Lake Charles", lat: 30.2266, lng: -93.2174, population: 74903, strat_importance: 86, ind_output: 95 }, // Critical LNG Export Terminals & Petrochemical Core
  { name: "Kenner", lat: 29.9946, lng: -90.2417, population: 66448, strat_importance: 78, ind_output: 70 }, // MSY International Airport Hub
  { name: "Bossier City", lat: 32.5159, lng: -93.7321, population: 62701, strat_importance: 92, ind_output: 75 }, // Directly adjoins Barksdale Strategic Bomber Base
  { name: "Monroe", lat: 32.5093, lng: -92.1193, population: 47702, strat_importance: 72, ind_output: 74 }, // Delta Logistics / Telecom Infrastructure
  { name: "Alexandria", lat: 31.3113, lng: -92.4451, population: 45275, strat_importance: 84, ind_output: 70 }, // Central Crossroads / Fort Johnson Support Hub
  { name: "Houma", lat: 29.5958, lng: -90.7195, population: 33406, strat_importance: 78, ind_output: 85 } // Maritime Fabrication / Offshore Energy Base
],
"Maine": [
  { name: "Portland", lat: 43.6591, lng: -70.2568, population: 68408, strat_importance: 90, ind_output: 82 }, // Principal Marine Seaport / Energy Transshipment Port
  { name: "Lewiston", lat: 44.1003, lng: -70.2148, population: 37121, strat_importance: 70, ind_output: 75 }, // Manufacturing and Logistics Hub
  { name: "Bangor", lat: 44.8016, lng: -68.7778, population: 31753, strat_importance: 92, ind_output: 70 }, // Bangor ANGB (Transatlantic Military Refueling Airspace)
  { name: "South Portland", lat: 43.6415, lng: -70.2417, population: 26498, strat_importance: 84, ind_output: 80 }, // Petroleum Pipeline Marine Terminal / Semiconductor Fab
  { name: "Auburn", lat: 44.0979, lng: -70.2312, population: 24033, strat_importance: 65, ind_output: 72 }, // Intermodal Rail Yard Complex
  { name: "Biddeford", lat: 43.4926, lng: -70.4534, population: 21505, strat_importance: 62, ind_output: 68 },
  { name: "Augusta", lat: 44.3106, lng: -69.7795, population: 18899, strat_importance: 88, ind_output: 55 }, // State Capital Infrastructure Command
  { name: "Saco", lat: 43.5009, lng: -70.4428, population: 20381, strat_importance: 58, ind_output: 66 }, // Defense Systems Ordnance Manufacturing
  { name: "Westbrook", lat: 43.6767, lng: -70.3717, population: 20400, strat_importance: 60, ind_output: 74 }, // Paper & Bio-Tech Processing Plants
  { name: "Waterville", lat: 44.5520, lng: -69.6317, population: 15828, strat_importance: 64, ind_output: 62 }
],
"Maryland": [
  { name: "Baltimore", lat: 39.2904, lng: -76.6122, population: 585708, strat_importance: 98, ind_output: 95 }, // Massive Seaport / Major Rail Corridors / Logistics Gateway
  { name: "Frederick", lat: 39.4143, lng: -77.4105, population: 78171, strat_importance: 94, ind_output: 85 }, // Fort Detrick (US Biological Defense Command Core)
  { name: "Gaithersburg", lat: 39.1434, lng: -77.1999, population: 69655, strat_importance: 88, ind_output: 90 }, // NIST / Advanced Biotech & Technology Corridor
  { name: "Rockville", lat: 39.0840, lng: -77.1528, population: 67117, strat_importance: 86, ind_output: 84 }, // High-Density Bio-Defense and Tech Companies
  { name: "Bowie", lat: 38.9650, lng: -76.7314, population: 58329, strat_importance: 68, ind_output: 60 },
  { name: "Hagerstown", lat: 39.6418, lng: -77.7200, population: 43493, strat_importance: 82, ind_output: 80 }, // Critical Interstate/Rail Junction & Aircraft Components
  { name: "Annapolis", lat: 38.9784, lng: -76.4922, population: 40812, strat_importance: 95, ind_output: 50 }, // State Capital / US Naval Academy Command Structure
  { name: "College Park", lat: 38.9897, lng: -76.9378, population: 34740, strat_importance: 80, ind_output: 75 }, // Intelligence/Defense Advanced Research Center
  { name: "Salisbury", lat: 38.3607, lng: -75.5994, population: 33050, strat_importance: 74, ind_output: 78 }, // Eastern Shore Logistics & Food Distribution Axis
  { name: "Laurel", lat: 39.0993, lng: -76.8483, population: 30060, strat_importance: 92, ind_output: 72 } // Fort Meade Proximity (NSA / Cyber Command Hub)
],
"Massachusetts": [
  { name: "Boston", lat: 42.3601, lng: -71.0589, population: 675647, strat_importance: 100, ind_output: 92 }, // Capital / Major Atlantic Seaport / Tech & Bio-Defense Core
  { name: "Worcester", lat: 42.2626, lng: -71.8023, population: 206518, strat_importance: 82, ind_output: 85 }, // Major Rail Freight Hub / Advanced Biotech & Precision Manufacturing
  { name: "Springfield", lat: 42.1015, lng: -72.5898, population: 155929, strat_importance: 88, ind_output: 84 }, // Westover ARB (Massive Strategic Airlift) / Firearms Manufacturing
  { name: "Cambridge", lat: 42.3736, lng: -71.1097, population: 118403, strat_importance: 90, ind_output: 95 }, // Global AI, Robotics, and Defense Innovation Research
  { name: "Lowell", lat: 42.6334, lng: -71.3162, population: 115554, strat_importance: 72, ind_output: 78 }, // Precision Instruments / Electronics Development
  { name: "Brockton", lat: 42.0834, lng: -71.0184, population: 105643, strat_importance: 64, ind_output: 70 },
  { name: "Quincy", lat: 42.2529, lng: -71.0023, population: 101636, strat_importance: 78, ind_output: 75 }, // Historic Naval Shipbuilding Yards & Marine Access
  { name: "Lynn", lat: 42.4668, lng: -70.9495, population: 101253, strat_importance: 74, ind_output: 82 }, // GE Aircraft Engine Plant Facility
  { name: "New Bedford", lat: 41.6362, lng: -70.9342, population: 101079, strat_importance: 80, ind_output: 76 }, // Major Deepwater Fishing Seaport / Maritime Shipping Hub
  { name: "Fall River", lat: 41.7015, lng: -71.1550, population: 94000, strat_importance: 70, ind_output: 72 }
],
"Michigan": [
  { name: "Detroit", lat: 42.3314, lng: -83.0458, population: 639111, strat_importance: 98, ind_output: 100 }, // Heavy Industrial Center / Automotive / Major International Border Crossing
  { name: "Grand Rapids", lat: 42.9634, lng: -85.6681, population: 198917, strat_importance: 84, ind_output: 92 }, // Aerospace Components / Advanced Tooling & Manufacturing
  { name: "Warren", lat: 42.4775, lng: -83.0277, population: 139387, strat_importance: 94, ind_output: 96 }, // US Army Tank-Automotive & Armaments Command (TACOM)
  { name: "Sterling Heights", lat: 42.5803, lng: -83.0302, population: 134346, strat_importance: 86, ind_output: 94 }, // Major Defense Contractor Vehicle Assembly (General Dynamics)
  { name: "Ann Arbor", lat: 42.2808, lng: -83.7430, population: 123851, strat_importance: 78, ind_output: 85 }, // Advanced Robotics, Automotive R&D, and Tech Incubator
  { name: "Lansing", lat: 42.7325, lng: -84.5555, population: 112644, strat_importance: 92, ind_output: 80 }, // State Capital Network / Major Auto Stampings
  { name: "Flint", lat: 43.0125, lng: -83.6875, population: 81252, strat_importance: 70, ind_output: 78 }, // Industrial Components & Engine Manufacturing
  { name: "Dearborn", lat: 42.3148, lng: -83.2127, population: 109976, strat_importance: 82, ind_output: 95 }, // Ford Rouge Industrial Complex Powerhouse
  { name: "Livonia", lat: 42.3684, lng: -83.3527, population: 95535, strat_importance: 68, ind_output: 82 }, // Distribution / Industrial Parts Production
  { name: "Troy", lat: 42.5798, lng: -83.1172, population: 87294, strat_importance: 72, ind_output: 84 }  // Automation Systems & Engineering HQ Hub
],
"Minnesota": [
  { name: "Minneapolis", lat: 44.9778, lng: -93.2650, population: 429954, strat_importance: 96, ind_output: 92 }, // Major Financial & Trade Hub / Rail Systems Junction
  { name: "St. Paul", lat: 44.9537, lng: -93.0900, population: 311527, strat_importance: 94, ind_output: 86 }, // State Capital / Major Mississippi River Bulk Cargo Terminal
  { name: "Rochester", lat: 44.0234, lng: -92.4629, population: 121395, strat_importance: 88, ind_output: 78 }, // Global Medical Infrastructure Core (Mayo Clinic)
  { name: "Duluth", lat: 46.7867, lng: -92.1005, population: 86697, strat_importance: 92, ind_output: 90 }, // Port of Duluth-Superior (Massive Great Lakes Iron Ore/Grain Gateway)
  { name: "Bloomington", lat: 44.8408, lng: -93.2983, population: 89987, strat_importance: 78, ind_output: 80 }, // Airport Logistics Nexus / Corporate Tech
  { name: "Brooklyn Park", lat: 45.0941, lng: -93.3563, population: 86000, strat_importance: 62, ind_output: 72 },
  { name: "Plymouth", lat: 45.0105, lng: -93.4555, population: 81026, strat_importance: 66, ind_output: 76 }, // High-Tech Medical Device Manufacturing
  { name: "Woodbury", lat: 44.9239, lng: -92.9594, population: 75102, strat_importance: 60, ind_output: 65 },
  { name: "Lakeville", lat: 44.6497, lng: -93.2427, population: 69490, strat_importance: 70, ind_output: 78 }, // Airlake Industrial Park Logistics Base
  { name: "St. Cloud", lat: 45.5608, lng: -94.1625, population: 68892, strat_importance: 76, ind_output: 75 }  // Regional Power Grid Junction / Granite Processing
],
"Mississippi": [
  { name: "Jackson", lat: 32.2988, lng: -90.1848, population: 153701, strat_importance: 94, ind_output: 76 }, // State Capital Network / Interstate Grid Intersect
  { name: "Gulfport", lat: 30.3674, lng: -89.0928, population: 72105, strat_importance: 95, ind_output: 85 }, // Major Deepwater Seaport / US Navy Seabee Construction Base
  { name: "Southaven", lat: 34.9918, lng: -89.9945, population: 54648, strat_importance: 78, ind_output: 80 }, // Memphis Rail/Logistics Overspill Hub
  { name: "Biloxi", lat: 30.3960, lng: -88.8903, population: 49449, strat_importance: 96, ind_output: 60 }, // Keesler AFB (Cyber Command & Electronics Training)
  { name: "Hattiesburg", lat: 31.3271, lng: -89.2903, population: 48735, strat_importance: 86, ind_output: 74 }, // Camp Shelby (Massive Regional Military Training Site)
  { name: "Olive Branch", lat: 34.9618, lng: -89.8295, population: 39711, strat_importance: 70, ind_output: 78 }, // Highly Dense Light Industrial Logistics Parks
  { name: "Tupelo", lat: 34.2576, lng: -88.7034, population: 38300, strat_importance: 72, ind_output: 82 }, // Advanced Automotive & Equipment Manufacturing
  { name: "Meridian", lat: 32.3643, lng: -88.7037, population: 35011, strat_importance: 88, ind_output: 70 }, // Naval Air Station Meridian (Jet Pilot Fleet Training)
  { name: "Greenville", lat: 33.3996, lng: -91.0618, population: 29688, strat_importance: 74, ind_output: 68 }, // Key Mississippi River Shipping Port Terminal
  { name: "Pascagoula", lat: 30.3658, lng: -88.5561, population: 22000, strat_importance: 92, ind_output: 98 }  // Ingalls Shipbuilding Core (US Navy Destroyer Construction)
],
"New Jersey": [
  { name: "Newark", lat: 40.7357, lng: -74.1724, population: 311549, strat_importance: 100, ind_output: 98 }, // Port Newark Container Hub / International Air Hub / Rail Nexus
  { name: "Jersey City", lat: 40.7178, lng: -74.0431, population: 292449, strat_importance: 92, ind_output: 84 }, // Global Financial Tech Pipeline Nodes
  { name: "Paterson", lat: 40.9168, lng: -74.1718, population: 159732, strat_importance: 75, ind_output: 78 }, // Textile & Heavy Industrial Infrastructure
  { name: "Elizabeth", lat: 40.6640, lng: -74.2107, population: 137283, strat_importance: 96, ind_output: 95 }, // Direct Seaport Container Terminal Access / Chemical Hub
  { name: "Trenton", lat: 40.2206, lng: -74.7597, population: 90871, strat_importance: 94, ind_output: 70 }, // State Capital Network Command Nodes
  { name: "Clifton", lat: 40.8607, lng: -74.1607, population: 90296, strat_importance: 68, ind_output: 76 },
  { name: "Camden", lat: 39.9260, lng: -75.1224, population: 71791, strat_importance: 82, ind_output: 80 }, // Delaware River Industrial Port Facility Access
  { name: "Passaic", lat: 40.8568, lng: -74.1285, population: 70537, strat_importance: 60, ind_output: 68 },
  { name: "Bayonne", lat: 40.6687, lng: -74.1143, population: 71686, strat_importance: 88, ind_output: 86 }, // Military Ocean Terminal Area / Petrochemical Piers
  { name: "Vineland", lat: 39.4862, lng: -75.0257, population: 60780, strat_importance: 70, ind_output: 74 }  // Southern Regional Food Processing Industrial Core
],
"New Mexico": [
  { name: "Albuquerque", lat: 35.0844, lng: -106.6511, population: 564559, strat_importance: 96, ind_output: 90 }, // Kirtland AFB / Sandia National Labs / Key Electronics Core
  { name: "Las Cruces", lat: 32.3123, lng: -106.7784, population: 111385, strat_importance: 88, ind_output: 78 }, // White Sands Missile Range Proximity / Aerospace Research
  { name: "Rio Rancho", lat: 35.2328, lng: -106.6631, population: 104046, strat_importance: 70, ind_output: 82 }, // Semiconductor Fabrication / High-Tech Production
  { name: "Santa Fe", lat: 35.6870, lng: -105.9378, population: 87505, strat_importance: 92, ind_output: 55 }, // State Capital Network Command Structure
  { name: "Roswell", lat: 33.3943, lng: -104.5230, population: 48422, strat_importance: 76, ind_output: 70 }, // Regional Aviation Logistics / Intermodal Center
  { name: "Farmington", lat: 36.7281, lng: -108.2187, population: 46624, strat_importance: 78, ind_output: 88 }, // San Juan Basin Energy / Coal & Gas Extraction Hub
  { name: "Clovis", lat: 34.4048, lng: -103.2052, population: 38567, strat_importance: 90, ind_output: 65 }, // Cannon AFB (Special Operations Command Wings)
  { name: "Hobbs", lat: 32.7018, lng: -103.1366, population: 40508, strat_importance: 72, ind_output: 92 }, // Permian Basin Oil Operations Core
  { name: "Alamogordo", lat: 32.8995, lng: -105.9603, population: 31384, strat_importance: 88, ind_output: 60 }, // Holloman AFB / Remotely Piloted Aircraft Center
  { name: "Carlsbad", lat: 32.4207, lng: -104.2288, population: 32238, strat_importance: 82, ind_output: 85 }  // Waste Isolation Pilot Plant (WIPP) Nuclear Security Asset
],
"New York": [
  { name: "New York City", lat: 40.7128, lng: -74.0060, population: 8335897, strat_importance: 100, ind_output: 94 }, // Global Financial Pipeline / Global Communications Backbone
  { name: "Buffalo", lat: 42.8864, lng: -78.8784, population: 278349, strat_importance: 92, ind_output: 95 }, // Major Canadian Border Crossing / Hydroelectric Power Nexus
  { name: "Rochester", lat: 43.1566, lng: -77.6088, population: 211328, strat_importance: 84, ind_output: 90 }, // Optics, Imaging, and Precision Instrument Production
  { name: "Yonkers", lat: 40.9312, lng: -73.8987, population: 211569, strat_importance: 76, ind_output: 78 }, // Industrial Expansion Bordering NYC Sector
  { name: "Syracuse", lat: 43.0481, lng: -76.1474, population: 148620, strat_importance: 85, ind_output: 86 }, // Major Rail-Highway Crossroads / Military Radar Systems
  { name: "Albany", lat: 42.6526, lng: -73.7562, population: 99224, strat_importance: 96, ind_output: 82 }, // State Capital Command / Tech Valley Nanotech Fabrication
  { name: "New Rochelle", lat: 40.9115, lng: -73.7824, population: 79726, strat_importance: 64, ind_output: 68 },
  { name: "Mount Vernon", lat: 40.9126, lng: -73.8371, population: 73893, strat_importance: 62, ind_output: 70 },
  { name: "Schenectady", lat: 42.8142, lng: -73.9396, population: 67047, strat_importance: 80, ind_output: 84 }, // Industrial Machinery & Power Systems Engineering Core
  { name: "Utica", lat: 43.1009, lng: -75.2327, population: 65283, strat_importance: 75, ind_output: 74 }  // Air Force Research Lab (Information Directorate Security Asset)
],
"North Carolina": [
  { name: "Charlotte", lat: 35.2271, lng: -80.8431, population: 874579, strat_importance: 96, ind_output: 92 }, // National Financial Infrastructure Network / Energy Sector HQ
  { name: "Raleigh", lat: 35.7796, lng: -78.6382, population: 467665, strat_importance: 98, ind_output: 95 }, // Capital / Research Triangle Park Tech & Software Core
  { name: "Greensboro", lat: 36.0726, lng: -79.7920, population: 299035, strat_importance: 86, ind_output: 88 }, // Regional Logistics Pipeline Crossroads / Aviation Design
  { name: "Durham", lat: 35.9940, lng: -78.8986, population: 283506, strat_importance: 88, ind_output: 94 }, // Bio-Defense, Pharmaceuticals, and Research Triangle Core
  { name: "Winston-Salem", lat: 36.0999, lng: -80.2442, population: 249545, strat_importance: 78, ind_output: 84 }, // Advanced Manufacturing / Commercial Materials
  { name: "Fayetteville", lat: 35.0527, lng: -78.8784, population: 208501, strat_importance: 100, ind_output: 70 }, // Fort Liberty (Airborne & Special Operations Command Hub)
  { name: "Cary", lat: 35.7915, lng: -78.7811, population: 174721, strat_importance: 74, ind_output: 86 }, // Industrial Analytics & Enterprise Software Systems
  { name: "Wilmington", lat: 34.2257, lng: -77.9447, population: 115451, strat_importance: 90, ind_output: 82 }, // Deepwater Atlantic Seaport / Military Shipping Access Terminal
  { name: "High Point", lat: 35.9557, lng: -80.0053, population: 114059, strat_importance: 72, ind_output: 80 }, // Commercial Furnishings & Manufacturing Base
  { name: "Concord", lat: 35.4088, lng: -80.5795, population: 105240, strat_importance: 70, ind_output: 85 }  // Motor Sports Engineering / Advanced Machinery Hub
],
"North Dakota": [
  { name: "Fargo", lat: 46.8772, lng: -96.7898, population: 125990, strat_importance: 88, ind_output: 84 }, // Primary Transport Hub / Tech Research & Software Centers
  { name: "Bismarck", lat: 46.8083, lng: -100.7837, population: 73622, strat_importance: 94, ind_output: 72 }, // State Capital Network Control Base
  { name: "Grand Forks", lat: 47.9253, lng: -97.0329, population: 59166, strat_importance: 95, ind_output: 75 }, // Grand Forks AFB (Global Reconnaissance Unmanned Systems)
  { name: "Minot", lat: 48.2330, lng: -101.2923, population: 48377, strat_importance: 98, ind_output: 78 }, // Minot AFB (Strategic Nuclear Bomber & ICBM Command Wings)
  { name: "West Fargo", lat: 46.8741, lng: -96.9004, population: 38626, strat_importance: 62, ind_output: 70 },
  { name: "Williston", lat: 48.1470, lng: -103.6180, population: 29160, strat_importance: 82, ind_output: 98 }, // Bakken Formation Energy & Oil Production Powerhouse
  { name: "Dickinson", lat: 46.8792, lng: -102.7896, population: 25679, strat_importance: 74, ind_output: 88 }, // Western Energy Support Core
  { name: "Mandans", lat: 46.8267, lng: -100.8896, population: 24204, strat_importance: 70, ind_output: 78 }, // Oil Refining and Rail Infrastructure
  { name: "Jamestown", lat: 46.9105, lng: -98.7084, population: 15849, strat_importance: 68, ind_output: 72 }, // Central Transportation/Agri-Processing Hub
  { name: "Wahpeton", lat: 46.2652, lng: -96.6059, population: 8007, strat_importance: 58, ind_output: 68 }
],
"Ohio": [
  { name: "Columbus", lat: 39.9612, lng: -82.9988, population: 905748, strat_importance: 98, ind_output: 92 }, // Capital / Massive Logistics Infrastructure / Defense Supply Center
  { name: "Cleveland", lat: 41.4993, lng: -81.6944, population: 372624, strat_importance: 94, ind_output: 96 }, // Manufacturing Powerhouse / Great Lakes Port Terminal / NASA Glenn
  { name: "Cincinnati", lat: 39.1031, lng: -84.5120, population: 309317, strat_importance: 94, ind_output: 95 }, // Ohio River Commerce Nexus / GE Aerospace Engines / Rail Core
  { name: "Toledo", lat: 41.6528, lng: -83.5379, population: 270871, strat_importance: 88, ind_output: 94 }, // Port of Toledo Heavy Shipping / Automotive Powertrain & Glass
  { name: "Akron", lat: 41.0814, lng: -81.5190, population: 190469, strat_importance: 80, ind_output: 88 }, // Advanced Polymers & Tech Materials Production Hub
  { name: "Dayton", lat: 39.7589, lng: -84.1916, population: 137644, strat_importance: 100, ind_output: 90 }, // Wright-Patterson AFB (Air Force Materiel Command HQ)
  { name: "Parma", lat: 41.4048, lng: -81.7232, population: 81106, strat_importance: 65, ind_output: 78 },
  { name: "Canton", lat: 40.7989, lng: -81.3784, population: 70872, strat_importance: 74, ind_output: 82 }, // Specialty Alloys and Steel Production Steel Mills
  { name: "Youngstown", lat: 41.0998, lng: -80.6495, population: 60068, strat_importance: 76, ind_output: 80 }, // Advanced Additive/3D Manufacturing Tech Hub
  { name: "Lorain", lat: 41.4528, lng: -82.1824, population: 65211, strat_importance: 72, ind_output: 78 }
],
"Oklahoma": [
  { name: "Oklahoma City", lat: 35.4676, lng: -97.5164, population: 681054, strat_importance: 98, ind_output: 92 }, // Capital / Tinker AFB (Massive Air Logistics Center)
  { name: "Tulsa", lat: 36.1540, lng: -95.9928, population: 413066, strat_importance: 88, ind_output: 94 }, // Port of Catoosa (Inland Seaport) / Aerospace Manufacturing
  { name: "Norman", lat: 35.2226, lng: -97.4395, population: 128026, strat_importance: 80, ind_output: 72 }, // National Weather Center Radar Operations
  { name: "Broken Arrow", lat: 36.0293, lng: -95.7905, population: 113540, strat_importance: 68, ind_output: 80 }, // Precision Machine Tools & Manufacturing
  { name: "Lawton", lat: 34.6036, lng: -98.3959, population: 90371, strat_importance: 96, ind_output: 60 }, // Fort Sill (US Army Artillery & Air Defense Command)
  { name: "Edmond", lat: 35.6562, lng: -97.4773, population: 94428, strat_importance: 62, ind_output: 65 },
  { name: "Moore", lat: 35.3395, lng: -97.4867, population: 62793, strat_importance: 60, ind_output: 64 },
  { name: "Midwest City", lat: 35.4495, lng: -97.3967, population: 58409, strat_importance: 90, ind_output: 75 }, // Directly adjoins Tinker AFB Complex
  { name: "Enid", lat: 36.3956, lng: -97.8784, population: 50566, strat_importance: 84, ind_output: 78 }, // Vance AFB (Pilot Training Command) / Grain Logistics
  { name: "Stillwater", lat: 36.1156, lng: -97.0584, population: 48394, strat_importance: 70, ind_output: 72 }
],
"Oregon": [
  { name: "Portland", lat: 45.5152, lng: -122.6784, population: 652503, strat_importance: 96, ind_output: 95 }, // Port of Portland Marine Gateway / Semiconductor Infrastructure
  { name: "Salem", lat: 44.9429, lng: -123.0351, population: 175535, strat_importance: 94, ind_output: 78 }, // State Capital Network Control Center
  { name: "Eugene", lat: 44.0521, lng: -123.0868, population: 176654, strat_importance: 82, ind_output: 80 }, // Major Regional Rail Yards / Distribution Hub
  { name: "Gresham", lat: 45.4998, lng: -122.4309, population: 114247, strat_importance: 68, ind_output: 76 }, // Silicon Forest Electronics Extension
  { name: "Hillsboro", lat: 45.5229, lng: -122.9898, population: 106449, strat_importance: 88, ind_output: 98 }, // Advanced Semiconductor Manufacturing (Intel Core)
  { name: "Beaverton", lat: 45.4871, lng: -122.8037, population: 97494, strat_importance: 74, ind_output: 86 }, // Tech & Athletic Corporate HQ Infrastructure
  { name: "Bend", lat: 44.0582, lng: -121.3153, population: 99179, strat_importance: 72, ind_output: 68 }, // Central Oregon Logistics / Aviation Components
  { name: "Medford", lat: 42.3265, lng: -122.8756, population: 85824, strat_importance: 78, ind_output: 74 }, // Interstate-5 Interstate Supply Gateway
  { name: "Springfield", lat: 44.0462, lng: -123.0220, population: 61851, strat_importance: 64, ind_output: 75 }, // Timber Processing & Heavy Industrial Logistics
  { name: "Albany", lat: 44.6365, lng: -123.1059, population: 56472, strat_importance: 70, ind_output: 82 } // Rare Metals Metallurgy Manufacturing Center
],
"Pennsylvania": [
  { name: "Philadelphia", lat: 39.9526, lng: -75.1652, population: 1603797, strat_importance: 98, ind_output: 94 }, // Major Deepwater Seaport / Rail Terminal / Defense Logistics
  { name: "Pittsburgh", lat: 40.4406, lng: -79.9959, population: 300435, strat_importance: 92, ind_output: 96 }, // Robotics & Autonomous Tech Hub / Advanced Steel Processing
  { name: "Allentown", lat: 40.6084, lng: -75.4902, population: 125845, strat_importance: 84, ind_output: 86 }, // Northeast Regional Freight Logistics Crossroads
  { name: "Reading", lat: 40.3356, lng: -75.9269, population: 95112, strat_importance: 72, ind_output: 78 }, // Battery & Industrial Materials Production
  { name: "Erie", lat: 42.1292, lng: -80.0851, population: 94831, strat_importance: 80, ind_output: 88 }, // Great Lakes Port / Locomotive & Heavy Forge Industry
  { name: "Scranton", lat: 41.4089, lng: -75.6624, population: 76328, strat_importance: 85, ind_output: 82 }, // Scranton Army Ammunition Plant (Heavy Artillery Shells)
  { name: "Bethlehem", lat: 40.6259, lng: -75.3705, population: 75781, strat_importance: 76, ind_output: 80 }, // Specialized Industrial Alloys Production
  { name: "Lancaster", lat: 40.0379, lng: -76.3055, population: 58039, strat_importance: 70, ind_output: 78 }, // High Agriculture Logistics Supply Base
  { name: "Harrisburg", lat: 40.2732, lng: -76.8867, population: 50135, strat_importance: 96, ind_output: 74 }, // State Capital / Major Defense Distribution Depot
  { name: "York", lat: 39.9626, lng: -76.7277, population: 44800, strat_importance: 82, ind_output: 90 }  // Heavy Combat Vehicle Production (BAE Systems Tanks)
],
"Rhode Island": [
  { name: "Providence", lat: 41.8240, lng: -71.4128, population: 190934, strat_importance: 94, ind_output: 80 }, // State Capital Network / Atlantic Seaport Navigation
  { name: "Cranston", lat: 41.7798, lng: -71.4373, population: 82934, strat_importance: 68, ind_output: 72 },
  { name: "Warwick", lat: 41.7001, lng: -71.4162, population: 82823, strat_importance: 85, ind_output: 78 }, // PVD International Airport Terminal Hub / Quonset Overspill
  { name: "Pawtucket", lat: 41.8787, lng: -71.3825, population: 75604, strat_importance: 64, ind_output: 74 }, // Textile Machinery & Metals Manufacturing Base
  { name: "East Providence", lat: 41.8137, lng: -71.3701, population: 47139, strat_importance: 70, ind_output: 76 }, // Marine Fuel Oil Marine Terminals
  { name: "Woonsocket", lat: 42.0007, lng: -71.5148, population: 43240, strat_importance: 60, ind_output: 68 }, // Pharmacy/Corporate Supply Chain Infrastructure
  { name: "Coventry", lat: 41.6732, lng: -71.5917, population: 35014, strat_importance: 55, ind_output: 62 },
  { name: "Cumberland", lat: 41.9201, lng: -71.4326, population: 36405, strat_importance: 58, ind_output: 66 },
  { name: "North Providence", lat: 41.8601, lng: -71.4651, population: 34114, strat_importance: 52, ind_output: 58 },
  { name: "Newport", lat: 41.4901, lng: -71.3128, population: 25163, strat_importance: 95, ind_output: 50 }  // Naval Station Newport (Naval War College & Undersea Systems)
],
"South Carolina": [
  { name: "Charleston", lat: 32.7765, lng: -79.9311, population: 150233, strat_importance: 100, ind_output: 95 }, // Joint Base Charleston / Critical Seaport / Boeing Aerospace
  { name: "Columbia", lat: 34.0007, lng: -81.0348, population: 136632, strat_importance: 98, ind_output: 82 }, // Capital / Fort Jackson (Massive Army Training Complex)
  { name: "North Charleston", lat: 32.8546, lng: -80.0053, population: 114852, strat_importance: 92, ind_output: 94 }, // Heavy Aerospace Assembly, Rail Intermodal, Seaport
  { name: "Mount Pleasant", lat: 32.7941, lng: -79.8626, population: 90801, strat_importance: 70, ind_output: 55 }, // High-Speed Coast Guard Access Points
  { name: "Rock Hill", lat: 34.9249, lng: -81.0251, population: 74372, strat_importance: 76, ind_output: 84 }, // Charlotte Transport Corridor Manufacturing
  { name: "Greenville", lat: 34.8526, lng: -82.3940, population: 70720, strat_importance: 84, ind_output: 92 }, // Automotive Engineering (BMW Complex Hub) / Gas Turbines
  { name: "Sumter", lat: 33.9204, lng: -80.3414, population: 43463, strat_importance: 95, ind_output: 70 }, // Shaw AFB (9th Air Force HQ / F-16 Tactical Fighters)
  { name: "Goose Creek", lat: 32.9482, lng: -80.0332, population: 45946, strat_importance: 88, ind_output: 78 }, // Naval Weapons Station Charleston Proximity
  { name: "Spartanburg", lat: 34.9496, lng: -81.9320, population: 38732, strat_importance: 78, ind_output: 90 }, // Chemical Processing & Automotive Manufacturing Base
  { name: "Florence", lat: 34.1954, lng: -79.7626, population: 38531, strat_importance: 80, ind_output: 76 }  // Strategic Rail Intersection & Regional Medical Hub
],
"South Dakota": [
  { name: "Pierre", lat: 44.3683, lng: -100.3510, population: 14091, strat_importance: 75, ind_output: 55 }, // State Capital,
  { name: "Sioux Falls", lat: 43.5460, lng: -96.7313, population: 192876, strat_importance: 88, ind_output: 84 }, // Major Upper Midwest Commerce & Data Center Intersection
  { name: "Rapid City", lat: 44.0805, lng: -103.2310, population: 74703, strat_importance: 98, ind_output: 80 }, // Ellsworth AFB (B-1B / B-21 Strategic Bomber Wings)
  { name: "Aberdeen", lat: 45.4647, lng: -98.4865, population: 28434, strat_importance: 72, ind_output: 75 }, // Northern Logistics & Agri-Process Terminal
  { name: "Brookings", lat: 44.3114, lng: -96.7984, population: 23377, strat_importance: 74, ind_output: 82 }, // Advanced Scientific Instrumentation Production Hub
  { name: "Watertown", lat: 44.8994, lng: -97.1151, population: 22655, strat_importance: 68, ind_output: 74 }, // Heavy Equipment Manufacturing Components
  { name: "Mitchell", lat: 43.7094, lng: -98.0298, population: 15660, strat_importance: 60, ind_output: 68 },
  { name: "Yankton", lat: 42.8711, lng: -97.3973, population: 15411, strat_importance: 65, ind_output: 72 }, // Missouri River Hydroelectric Control Proximity
  { name: "Pierre", lat: 44.3673, lng: -100.3514, population: 14091, strat_importance: 92, ind_output: 50 }, // State Capital Network Control Base
  { name: "Huron", lat: 44.3625, lng: -98.2142, population: 14263, strat_importance: 62, ind_output: 70 },
  { name: "Spearfish", lat: 44.4908, lng: -103.8594, population: 12193, strat_importance: 58, ind_output: 62 }
],
"Tennessee": [
  { name: "Nashville", lat: 36.1627, lng: -86.7816, population: 689447, strat_importance: 98, ind_output: 90 }, // Capital / Major Transportation & Banking Pipeline Nexus
  { name: "Memphis", lat: 35.1495, lng: -90.0490, population: 633104, strat_importance: 100, ind_output: 96 }, // Global Air Cargo Hub (FedEx) / Massive Rail & Mississippi Seaport
  { name: "Knoxville", lat: 35.9606, lng: -83.9207, population: 190740, strat_importance: 95, ind_output: 94 }, // TVA Energy Management Core / Oak Ridge Nuclear National Lab Security Area
  { name: "Chattanooga", lat: 35.0456, lng: -85.3097, population: 181099, strat_importance: 88, ind_output: 92 }, // Critical Heavy Industrial Rail Corridor Grid
  { name: "Clarksville", lat: 36.5298, lng: -87.3598, population: 166722, strat_importance: 96, ind_output: 75 }, // Fort Campbell (101st Airborne Strike Division Force Base)
  { name: "Murfreesboro", lat: 35.8461, lng: -86.3903, population: 152769, strat_importance: 74, ind_output: 82 }, // Rapidly Expanding Regional Distribution Axis
  { name: "Franklin", lat: 35.9251, lng: -86.8689, population: 83454, strat_importance: 70, ind_output: 78 }, // Corporate Management & Health Systems HQ
  { name: "Jackson", lat: 35.6145, lng: -88.8139, population: 68205, strat_importance: 80, ind_output: 84 }, // Interstates Crossroads Network / Major Manufacturing Base
  { name: "Johnson City", lat: 36.3134, lng: -82.3535, population: 71046, strat_importance: 72, ind_output: 76 }, // Tri-Cities Appalachian Transport Gateway
  { name: "Bartlett", lat: 35.2045, lng: -89.8434, population: 57794, strat_importance: 62, ind_output: 70 }
],
"Texas": [
  { name: "Houston", lat: 29.7604, lng: -95.3698, population: 2304580, strat_importance: 100, ind_output: 100 }, // Energy Capital / Critical Port / NASA Johnson Space Center
  { name: "San Antonio", lat: 29.4241, lng: -98.4936, population: 1434625, strat_importance: 100, ind_output: 88 }, // Joint Base San Antonio (Fort Sam Houston, Lackland AFB, Randolph AFB)
  { name: "Dallas", lat: 32.7767, lng: -96.7970, population: 1304379, strat_importance: 98, ind_output: 96 }, // Telecommunications Backbone / Defense Contractors (Lockheed/Raytheon Core)
  { name: "Austin", lat: 30.2672, lng: -97.7431, population: 961855, strat_importance: 96, ind_output: 95 }, // Capital / Army Futures Command HQ / Advanced Semiconductor Fabrication
  { name: "Fort Worth", lat: 32.7555, lng: -97.3308, population: 918915, strat_importance: 95, ind_output: 98 }, // Naval Air Station JRB Fort Worth / Fighter Jet Assembly (F-35 Line)
  { name: "El Paso", lat: 31.7619, lng: -106.4850, population: 677456, strat_importance: 98, ind_output: 84 }, // Fort Bliss (Massive Combat Maneuver & Air Defense Area) / International Border
  { name: "Arlington", lat: 32.7357, lng: -97.1081, population: 394266, strat_importance: 78, ind_output: 90 }, // Automotive Assembly & Industrial Tooling Infrastructure
  { name: "Corpus Christi", lat: 27.8006, lng: -97.3964, population: 317863, strat_importance: 94, ind_output: 96 }, // Deepwater Refining Seaport / Corpus Christi Army Depot (Heli Repair)
  { name: "Plano", lat: 33.0198, lng: -96.6989, population: 285494, strat_importance: 76, ind_output: 88 }, // Major Enterprise Systems Technology HQs
  { name: "Lubbock", lat: 33.5779, lng: -101.8552, population: 257141, strat_importance: 82, ind_output: 85 } // South Plains Agri-Logistics Axis / Power Grid Node
],
"Utah": [
  { name: "Salt Lake City", lat: 40.7608, lng: -111.8910, population: 200591, strat_importance: 98, ind_output: 90 }, // Capital / Critical Intermountain Rail Crossroads / Telecom Grid
  { name: "West Valley City", lat: 40.6916, lng: -112.0011, population: 140230, strat_importance: 72, ind_output: 82 }, // Distribution & Commercial Infrastructure
  { name: "West Jordan", lat: 40.6062, lng: -111.9761, population: 116961, strat_importance: 70, ind_output: 80 },
  { name: "Provo", lat: 40.2338, lng: -111.6585, population: 115162, strat_importance: 84, ind_output: 88 }, // Tech Software & Advanced Computing Sector Network
  { name: "Orem", lat: 40.2969, lng: -111.6946, population: 98129, strat_importance: 72, ind_output: 84 },  // Technology Expansion Corridor
  { name: "Sandy", lat: 40.5708, lng: -111.8560, population: 96903, strat_importance: 64, ind_output: 70 },
  { name: "Ogden", lat: 41.2230, lng: -111.9738, population: 87321, strat_importance: 95, ind_output: 92 }, // Hill AFB Proximity (Massive Logistics & ICBM Support Depot)
  { name: "St. George", lat: 37.0965, lng: -113.5684, population: 95342, strat_importance: 76, ind_output: 72 }, // Southwest Border Supply Line Axis
  { name: "Layton", lat: 41.0602, lng: -111.9649, population: 78111, strat_importance: 92, ind_output: 80 }, // Bordering Hill AFB Aerospace Operations
  { name: "South Jordan", lat: 40.5622, lng: -111.9297, population: 77487, strat_importance: 68, ind_output: 78 } // Advanced Copper Refining Access Infrastructure
],
"Vermont": [
  { name: "Burlington", lat: 44.4759, lng: -73.2121, population: 44743, strat_importance: 92, ind_output: 85 }, // Primary Communications Hub / Burlington ANGB (F-35 Fighter Fleet)
  { name: "South Burlington", lat: 44.4678, lng: -73.1707, population: 20292, strat_importance: 86, ind_output: 82 }, // Adjoins Strategic Air Guard Facility / Tech Sector
  { name: "Rutland", lat: 43.6101, lng: -72.9726, population: 15807, strat_importance: 74, ind_output: 75 }, // Western Corridor Rail Crossroads / Machinery
  { name: "Barre", lat: 44.1970, lng: -72.5020, population: 8491, strat_importance: 68, ind_output: 78 }, // Industrial Rock/Materials Processing Center
  { name: "Montpelier", lat: 44.2601, lng: -72.5754, population: 8074, strat_importance: 90, ind_output: 45 }, // State Capital Network Command Nodes
  { name: "Winooski", lat: 44.4951, lng: -73.1874, population: 7997, strat_importance: 60, ind_output: 68 },
  { name: "St. Albans", lat: 44.8109, lng: -73.0835, population: 6877, strat_importance: 82, ind_output: 72 }, // Critical Canadian Border Rail Freight Terminal Axis
  { name: "Newport", lat: 44.9364, lng: -72.2048, population: 4455, strat_importance: 76, ind_output: 60 }, // International Boundary Pipeline Access Points
  { name: "Vergennes", lat: 44.1681, lng: -73.2546, population: 2553, strat_importance: 70, ind_output: 80 }, // Advanced Aerospace Controls & Sensor Manufacturing
  { name: "Bennington", lat: 42.8781, lng: -73.1968, population: 9074, strat_importance: 72, ind_output: 74 }  // Southern Logistics Gateway
],
"Virginia": [
  { name: "Virginia Beach", lat: 36.8529, lng: -75.9780, population: 459470, strat_importance: 98, ind_output: 80 }, // Joint Expeditionary Base Little Creek / NAS Oceana
  { name: "Chesapeake", lat: 36.7682, lng: -76.2875, population: 249422, strat_importance: 88, ind_output: 86 }, // Extensive Intermodal Transport Infrastructure / Communications Center
  { name: "Norfolk", lat: 36.8508, lng: -76.2859, population: 238005, strat_importance: 100, ind_output: 95 }, // Naval Station Norfolk (World's Largest Naval Base) / Major Shipyards
  { name: "Arlington", lat: 38.8783, lng: -77.0687, population: 238643, strat_importance: 100, ind_output: 75 }, // The Pentagon / DoD Headquarters Command Centers
  { name: "Richmond", lat: 37.5407, lng: -77.4360, population: 226610, strat_importance: 96, ind_output: 84 }, // State Capital Network / Federal Reserve Bank Supply Node
  { name: "Newport News", lat: 37.0871, lng: -76.4730, population: 186247, strat_importance: 96, ind_output: 98 }, // Huntington Ingalls Industries (Nuclear Aircraft Carrier Shipbuilding)
  { name: "Alexandria", lat: 38.8048, lng: -77.0469, population: 159467, strat_importance: 92, ind_output: 70 }, // Critical DoD/Intelligence Consulting Pipeline Hub
  { name: "Hampton", lat: 37.0299, lng: -76.3452, population: 137148, strat_importance: 95, ind_output: 88 }, // Langley AFB (Air Combat Command HQ) / NASA Langley Research
  { name: "Roanoke", lat: 37.2710, lng: -79.9414, population: 100011, strat_importance: 82, ind_output: 84 }, // Western Virginia Rail Transload Hub & Manufacturing Base
  { name: "Portsmouth", lat: 36.8354, lng: -76.2983, population: 97915, strat_importance: 94, ind_output: 92 }  // Norfolk Naval Shipyard (Nuclear Submarine Maintenance)
],
"Washington": [
  { name: "Olympia", lat: 47.0379, lng: -122.9007, population: 55605, strat_importance: 80, ind_output: 60 }, // State Capital,
  { name: "Seattle", lat: 47.6062, lng: -122.3321, population: 749256, strat_importance: 98, ind_output: 96 }, // Global Tech Backbone / Major Pacific Seaport Gateway
  { name: "Spokane", lat: 47.6588, lng: -117.4260, population: 228989, strat_importance: 92, ind_output: 85 }, // Fairchild AFB (Air Refueling Command Hub) / Inland Rail Grid
  { name: "Tacoma", lat: 47.2529, lng: -122.4443, population: 219346, strat_importance: 98, ind_output: 94 }, // Joint Base Lewis-McChord Adjacent / Port of Tacoma Infrastructure
  { name: "Vancouver", lat: 45.6387, lng: -122.6615, population: 190915, strat_importance: 84, ind_output: 86 }, // Columbia River Industrial Navigation & Electronics Core
  { name: "Bellevue", lat: 47.6101, lng: -122.2015, population: 151854, strat_importance: 80, ind_output: 95 }, // Global Cloud Architecture & Software Tech Core
  { name: "Kent", lat: 47.3809, lng: -122.2348, population: 136588, strat_importance: 85, ind_output: 92 }, // Major Aerospace Manufacturing & Warehousing Valley Complex
  { name: "Everett", lat: 47.9790, lng: -122.2021, population: 110629, strat_importance: 96, ind_output: 98 }, // Naval Station Everett / Boeing wide-body Assembly Plant
  { name: "Renton", lat: 47.4829, lng: -122.2170, population: 106785, strat_importance: 82, ind_output: 94 }, // Commercial Aircraft & Defense Variant Assembly Line
  { name: "Federal Way", lat: 47.3223, lng: -122.3126, population: 101030, strat_importance: 68, ind_output: 72 },
  { name: "Yakima", lat: 46.6021, lng: -120.5059, population: 96999, strat_importance: 86, ind_output: 80 }  // Yakima Training Center (Maneuver Area) / Food Logistics Axis
],
"West Virginia": [
  { name: "Charleston", lat: 38.3498, lng: -81.6326, population: 48864, strat_importance: 94, ind_output: 84 }, // State Capital / Kanawha Valley Chemical Manufacturing Core
  { name: "Huntington", lat: 38.4192, lng: -82.4452, population: 46842, strat_importance: 86, ind_output: 88 }, // Port of Huntington (Busiest Inland River Port) / Steel & Refining
  { name: "Morgantown", lat: 39.6295, lng: -79.9559, population: 30347, strat_importance: 80, ind_output: 76 }, // Biometrics Research / Department of Energy NETL Core
  { name: "Parkersburg", lat: 39.2667, lng: -81.5615, population: 29738, strat_importance: 76, ind_output: 85 }, // Specialty Plastics & Fluoroproducts Chemical Output
  { name: "Wheeling", lat: 40.0640, lng: -80.7208, population: 27052, strat_importance: 74, ind_output: 78 }, // Ohio River Transport Corridor / Metal Fabrications
  { name: "Martinsburg", lat: 39.2743, lng: -77.9639, population: 18791, strat_importance: 88, ind_output: 72 }, // 167th Airlift Wing (Air National Guard Strategic Transport Base)
  { name: "Weirton", lat: 40.4187, lng: -80.5898, population: 19163, strat_importance: 72, ind_output: 82 }, // Steel Finishing & Metal Coating Industrial Sector
  { name: "Fairmont", lat: 39.4851, lng: -80.1426, population: 18311, strat_importance: 82, ind_output: 78 }, // NASA Independent Verification and Validation Facility
  { name: "Beckley", lat: 37.7782, lng: -81.1882, population: 17239, strat_importance: 75, ind_output: 80 }, // Central Transportation Matrix / Metallurgical Coal Logistics
  { name: "Clarksburg", lat: 39.2806, lng: -80.3445, population: 16039, strat_importance: 92, ind_output: 60 }  // FBI Criminal Justice Information Services (CJIS Division)
],
"Wisconsin": [
  { name: "Milwaukee", lat: 43.0389, lng: -87.9065, population: 577222, strat_importance: 95, ind_output: 98 }, // Major Lake Michigan Seaport / Heavy Machinery / Engine Production
  { name: "Madison", lat: 43.0731, lng: -89.4012, population: 269747, strat_importance: 94, ind_output: 88 }, // State Capital Network / Truax Field ANGB / Biotech Core
  { name: "Green Bay", lat: 44.5133, lng: -88.0133, population: 107395, strat_importance: 84, ind_output: 90 }, // Deepwater Port Gateway / Heavy Paper & Shipping Container Sector
  { name: "Kenosha", lat: 42.5847, lng: -87.8212, population: 99986, strat_importance: 78, ind_output: 84 }, // Chicago-Milwaukee Logistic Integration Corridor
  { name: "Racine", lat: 42.7261, lng: -87.7829, population: 77816, strat_importance: 74, ind_output: 86 }, // Chemical Formulations & Mechanical Tool Output
  { name: "Appleton", lat: 44.2619, lng: -88.4154, population: 75644, strat_importance: 72, ind_output: 80 }, // Fox River Industrial Production Corridor Matrix
  { name: "Waukesha", lat: 43.0117, lng: -88.2315, population: 71158, strat_importance: 68, ind_output: 82 }, // Industrial Electric Gear & Diagnostics Production
  { name: "Eau Claire", lat: 44.8113, lng: -91.4985, population: 69421, strat_importance: 76, ind_output: 75 }, // Northwestern Transportation Junction / Electronics
  { name: "Oshkosh", lat: 44.0247, lng: -88.5427, population: 66816, strat_importance: 92, ind_output: 95 }, // Oshkosh Defense HQ (Tactical Combat Wheeled Vehicles Production)
  { name: "Janesville", lat: 42.6828, lng: -89.0187, population: 65615, strat_importance: 70, ind_output: 78 }  // Rail Intermodal Grid Hub / Assembly Infrastructure
],
"Wyoming": [
  { name: "Cheyenne", lat: 41.1400, lng: -104.8203, population: 65132, strat_importance: 98, ind_output: 84 }, // Capital / F.E. Warren AFB (90th Missile Wing Strategic ICBM Core)
  { name: "Casper", lat: 42.8501, lng: -106.3252, population: 59038, strat_importance: 85, ind_output: 96 }, // "The Oil City" / Major Refining & Energy Pipeline Infrastructure
  { name: "Laramie", lat: 41.3114, lng: -105.5911, population: 31407, strat_importance: 78, ind_output: 72 }, // Advanced Supercomputing & Atmospheric Research Grid Node
  { name: "Gillette", lat: 44.2911, lng: -105.5022, population: 33403, strat_importance: 80, ind_output: 100 }, // Powder River Basin (Critical Coal/Energy Extraction Base)
  { name: "Rock Springs", lat: 41.5875, lng: -109.2029, population: 23520, strat_importance: 82, ind_output: 92 }, // Interstates Crossroads Network / Major Trona & Gas Refining
  { name: "Sheridan", lat: 44.7972, lng: -106.9562, population: 18737, strat_importance: 70, ind_output: 74 }, // Northern Border Transportation Axis
  { name: "Green River", lat: 41.5286, lng: -109.4662, population: 11825, strat_importance: 76, ind_output: 88 }, // Major Union Pacific Rail Infrastructure Node
  { name: "Evanston", lat: 41.2683, lng: -111.0044, population: 11747, strat_importance: 72, ind_output: 78 }, // Southwest Border Gas Pipeline Extraction Link
  { name: "Riverton", lat: 43.0244, lng: -108.3802, population: 10682, strat_importance: 68, ind_output: 70 }, // Central Uranium/Mineral Exploration Base
  { name: "Jackson", lat: 43.4799, lng: -110.7624, population: 10760, strat_importance: 65, ind_output: 50 }   // Regional Aviation Hub / Critical High-Profile Gathering Nodes
],
"New Hampshire": [
  { name: "Concord", lat: 43.2081, lng: -71.5376, population: 43976, strat_importance: "95", ind_output: "85" },
  { name: "Manchester", lat: 42.9956, lng: -71.4548, population: 115644, strat_importance: "90", ind_output: "95" },
  { name: "Nashua", lat: 42.7654, lng: -71.4676, population: 91322, strat_importance: "80", ind_output: "85" },
  { name: "Derry", lat: 42.8806, lng: -71.3273, population: 34317, strat_importance: "65", ind_output: "60" },
  { name: "Dover", lat: 43.1979, lng: -70.8737, population: 32741, strat_importance: "70", ind_output: "75" },
  { name: "Rochester", lat: 43.3045, lng: -70.9756, population: 32492, strat_importance: "60", ind_output: "70" },
  { name: "Salem", lat: 42.7884, lng: -71.2006, population: 30089, strat_importance: "55", ind_output: "65" },
  { name: "Merrimack", lat: 42.8679, lng: -71.4937, population: 26632, strat_importance: "50", ind_output: "60" },
  { name: "Londonderry", lat: 42.8651, lng: -71.3739, population: 25826, strat_importance: "55", ind_output: "55" },
  { name: "Hudson", lat: 42.7643, lng: -71.4406, population: 25394, strat_importance: "50", ind_output: "50" }
],
"Missouri": [
  { name: "Jefferson City", lat: 38.5767, lng: -92.1735, population: 42564, strat_importance: "95", ind_output: "80" },
  { name: "Kansas City", lat: 39.0997, lng: -94.5786, population: 516032, strat_importance: "90", ind_output: "95" },
  { name: "St. Louis", lat: 38.6270, lng: -90.1994, population: 279695, strat_importance: "90", ind_output: "90" },
  { name: "Springfield", lat: 37.2089, lng: -93.2923, population: 170596, strat_importance: "85", ind_output: "80" },
  { name: "Columbia", lat: 38.9517, lng: -92.3341, population: 130900, strat_importance: "80", ind_output: "75" },
  { name: "Independence", lat: 39.0911, lng: -94.4155, population: 121629, strat_importance: "70", ind_output: "75" },
  { name: "Lee's Summit", lat: 38.9108, lng: -94.3822, population: 106419, strat_importance: "65", ind_output: "70" },
  { name: "O'Fallon", lat: 38.8106, lng: -90.6998, population: 95355, strat_importance: "60", ind_output: "65" },
  { name: "St. Charles", lat: 38.7839, lng: -90.4812, population: 72458, strat_importance: "65", ind_output: "70" },
  { name: "St. Joseph", lat: 39.7675, lng: -94.8467, population: 71098, strat_importance: "70", ind_output: "65" }
],
"Montana": [
  { name: "Helena", lat: 46.5891, lng: -112.0391, population: 32091, strat_importance: "95", ind_output: "75" },
  { name: "Billings", lat: 45.7833, lng: -108.5007, population: 117116, strat_importance: "90", ind_output: "90" },
  { name: "Missoula", lat: 46.8721, lng: -113.9940, population: 73489, strat_importance: "85", ind_output: "80" },
  { name: "Great Falls", lat: 47.5053, lng: -111.3008, population: 60442, strat_importance: "80", ind_output: "85" },
  { name: "Bozeman", lat: 45.6796, lng: -111.0386, population: 53293, strat_importance: "75", ind_output: "70" },
  { name: "Butte", lat: 46.0038, lng: -112.5347, population: 34494, strat_importance: "70", ind_output: "80" },
  { name: "Kalispell", lat: 48.1958, lng: -114.3129, population: 24558, strat_importance: "65", ind_output: "60" },
  { name: "Havre", lat: 48.5500, lng: -109.6841, population: 9362, strat_importance: "60", ind_output: "55" },
  { name: "Miles City", lat: 46.4083, lng: -105.8406, population: 8410, strat_importance: "55", ind_output: "50" },
  { name: "Livingston", lat: 45.6624, lng: -110.5613, population: 7401, strat_importance: "50", ind_output: "50" }
],
"Nebraska": [
  { name: "Lincoln", lat: 40.8136, lng: -96.7026, population: 300619, strat_importance: "95", ind_output: "90" },
  { name: "Omaha", lat: 41.2565, lng: -95.9345, population: 489265, strat_importance: "90", ind_output: "95" },
  { name: "Bellevue", lat: 41.1392, lng: -95.9219, population: 64777, strat_importance: "75", ind_output: "80" },
  { name: "Grand Island", lat: 40.9264, lng: -98.3420, population: 53250, strat_importance: "80", ind_output: "75" },
  { name: "Kearney", lat: 40.6975, lng: -99.0815, population: 34741, strat_importance: "70", ind_output: "65" },
  { name: "Fremont", lat: 41.4333, lng: -96.4981, population: 28190, strat_importance: "65", ind_output: "70" },
  { name: "Norfolk", lat: 42.0328, lng: -97.4139, population: 26162, strat_importance: "65", ind_output: "60" },
  { name: "Papillion", lat: 41.1544, lng: -96.0411, population: 25248, strat_importance: "55", ind_output: "60" },
  { name: "Hastings", lat: 40.5845, lng: -98.3881, population: 25152, strat_importance: "60", ind_output: "60" },
  { name: "Columbus", lat: 41.4297, lng: -97.3556, population: 25126, strat_importance: "60", ind_output: "65" }
],
"Nevada": [
  { name: "Carson City", lat: 39.1638, lng: -119.7674, population: 58639, strat_importance: "95", ind_output: "80" },
  { name: "Las Vegas", lat: 36.1716, lng: -115.1398, population: 641903, strat_importance: "90", ind_output: "90" },
  { name: "Henderson", lat: 36.0395, lng: -114.9817, population: 317610, strat_importance: "85", ind_output: "85" },
  { name: "Reno", lat: 39.5296, lng: -119.8138, population: 264165, strat_importance: "85", ind_output: "85" },
  { name: "North Las Vegas", lat: 36.1989, lng: -115.1175, population: 262527, strat_importance: "75", ind_output: "80" },
  { name: "Sparks", lat: 39.5349, lng: -119.7527, population: 108445, strat_importance: "70", ind_output: "75" },
  { name: "Fernley", lat: 39.6080, lng: -119.2479, population: 22895, strat_importance: "60", ind_output: "65" },
  { name: "Elko", lat: 40.8324, lng: -115.7631, population: 20564, strat_importance: "65", ind_output: "70" },
  { name: "Mesquite", lat: 36.8055, lng: -114.0672, population: 20471, strat_importance: "55", ind_output: "55" },
  { name: "Boulder City", lat: 35.9786, lng: -114.8325, population: 14885, strat_importance: "60", ind_output: "60" }
,
  "Puerto Rico": [
      { name: "San Juan", lat: 18.4655, lng: -66.1057, population: 318441, strat_importance: 90, ind_output: 75 },
      { name: "Bayamon", lat: 18.3794, lng: -66.1635, population: 208116, strat_importance: 80, ind_output: 78 },
      { name: "Carolina", lat: 18.3809, lng: -65.9574, population: 157453, strat_importance: 75, ind_output: 70 },
      { name: "Ponce", lat: 18.0111, lng: -66.6141, population: 143926, strat_importance: 82, ind_output: 72 },
      { name: "Caguas", lat: 18.2341, lng: -66.0353, population: 127202, strat_importance: 72, ind_output: 68 }
  ]
};

// At the very bottom of cities.js
window.realCitiesLibrary = realCitiesLibrary;