import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../Lesson.css";
import HumanSkeleton from "../components/HumanSkeleton";

const lessons = {
    "ancient-egypt": [
        {
            accession: "EGY-0104 • GIZA PLATEAU",
            title: "Monumental Pyramid Engineering",
            subtitle: "Nile & Dynastic Gallery • Old Kingdom Architecture",
            era: "c. 2600–2500 BCE",
            visual: "🔺",
            sceneKey: "pyramid_giza",
            animLabel: "INTERACTIVE SPECIMEN: GREAT PYRAMID CROSS-SECTION",
            overview:
                "Built during the Old and Middle Kingdoms, royal pyramids were engineered as eternal tombs and solar monuments aligned with cardinal directions.",
            impact:
                "Pyramid complexes demonstrate precision surveying, quarrying, ramp logistics, and monumental stone masonry.",
            takeaway:
                "The Great Pyramid of Giza originally rose 146.6 meters high and remained the tallest human-made structure for over 3,800 years.",
            hotspots: [
                {
                    id: "apex",
                    x: 160,
                    y: 44,
                    label: "1. Limestone Casing & Apex",
                    detail: "Originally clad in polished white Tura limestone that reflected sunlight across the Nile valley like a beacon."
                },
                {
                    id: "chamber",
                    x: 160,
                    y: 96,
                    label: "2. Relieving Chambers & Vault",
                    detail: "Granite beams and gabled relieving chambers above the King's Chamber redistributed immense stone weight outward."
                },
                {
                    id: "base",
                    x: 96,
                    y: 134,
                    label: "3. Cardinal Base & Ramps",
                    detail: "Surveyors leveled the bedrock and aligned the four sides within fractions of a degree of true north, south, east, and west."
                }
            ],
            checkQuestion: "What was the primary purpose of Ancient Egypt's pyramids?",
            checkOptions: [
                {
                    label: "Monumental royal tombs",
                    correct: true,
                    feedback: "Yes! They served as elaborate royal burial monuments."
                },
                {
                    label: "Indoor grain silos for the whole population",
                    correct: false,
                    feedback: "Grain was stored in separate granaries—pyramids were royal tombs."
                }
            ]
        },
        {
            accession: "EGY-0219 • NILE BASIN",
            title: "The Nile & Flood-Cycle Agriculture",
            subtitle: "Nile & Dynastic Gallery • River Ecology",
            era: "c. 3100–30 BCE",
            visual: "🏜️",
            sceneKey: "nile_valley",
            animLabel: "INTERACTIVE SPECIMEN: NILE INUNDATION & IRRIGATION BASINS",
            overview:
                "Ancient Egypt thrived for three millennia along the Nile River, whose annual summer flood deposited fertile black silt across desert-bordered plains.",
            impact:
                "Reliable grain surpluses supported cities, specialized artisans, scribes, and monumental architecture.",
            takeaway:
                "Egyptians divided the year into three seasons: Akhet (Flooding), Peret (Planting), and Shemu (Harvest).",
            hotspots: [
                {
                    id: "channel",
                    x: 162,
                    y: 52,
                    label: "1. Main Nile Navigation Channel",
                    detail: "Prevailing winds blew southward while the current flowed northward, turning the river into a two-way highway."
                },
                {
                    id: "silt",
                    x: 118,
                    y: 92,
                    label: "2. Kemet (Black Fertile Silt)",
                    detail: "Mineral-rich sediment washed down from the Ethiopian highlands renewed soil fertility naturally every year."
                },
                {
                    id: "basins",
                    x: 214,
                    y: 114,
                    label: "3. Flood Basins & Canals",
                    detail: "Earthen dikes trapped floodwaters in stepped basins so moisture soaked deeply into fields before sowing."
                }
            ],
            checkQuestion: "Why was the Nile River so important to daily life in Ancient Egypt?",
            checkOptions: [
                {
                    label: "It provided fertile soil, water for crops, and a main transport route",
                    correct: true,
                    feedback: "Spot on! Seasonal floods left fertile silt and the river connected communities."
                },
                {
                    label: "It prevented all seasonal changes across Africa",
                    correct: false,
                    feedback: "Not quite—Egypt still had distinct seasons tied to flooding, planting, and harvest."
                }
            ]
        }
    ],
    "roman-empire": [
        {
            accession: "ROM-0108 • IMPERIAL INFRASTRUCTURE",
            title: "Aqueducts, Arches & Pozzolana Concrete",
            subtitle: "Classical Antiquity Gallery • Roman Civil Engineering",
            era: "312 BCE–5th Century CE",
            visual: "🏛️",
            sceneKey: "aqueduct_flow",
            animLabel: "INTERACTIVE SPECIMEN: MULTI-TIERED GRAVITY AQUEDUCT",
            overview:
                "Roman engineers combined semicircular stone arches with volcanic-ash concrete (opus caementicium) to carry fresh spring water across valleys into cities.",
            impact:
                "Continuous running water supplied public fountains, baths, mills, and urban sanitation for hundreds of thousands of residents.",
            takeaway:
                "Roman marine concrete actually grew stronger over time as seawater reacted with volcanic ash to form interlocking crystals.",
            hotspots: [
                {
                    id: "specus",
                    x: 82,
                    y: 52,
                    label: "1. Covered Water Channel (Specus)",
                    detail: "A waterproof lime-plastered channel sloped gently at just a few meters per kilometer so gravity moved water smoothly."
                },
                {
                    id: "arch",
                    x: 160,
                    y: 86,
                    label: "2. Load-Bearing Arcade Arches",
                    detail: "Semicircular arches channeled downward weight into stone piers, spanning deep valleys without massive solid walls."
                },
                {
                    id: "castellum",
                    x: 248,
                    y: 74,
                    label: "3. Urban Distribution Tank",
                    detail: "At the city edge, settling tanks filtered sediment before lead and terracotta pipes fed public basins and baths."
                }
            ],
            checkQuestion: "How did most Roman aqueducts move water over long distances?",
            checkOptions: [
                {
                    label: "Using a continuous, slight downward slope driven by gravity",
                    correct: true,
                    feedback: "Correct! Engineers relied on precise gravity gradients."
                },
                {
                    label: "Using electric submersible pumps",
                    correct: false,
                    feedback: "Electric pumps came much later—aqueducts relied on gravity."
                }
            ]
        }
    ],
    "world-war-ii": [
        {
            accession: "ARC-1942 • GLOBAL OPERATIONS ROOM",
            title: "Global Theaters & Strategic Shifts",
            subtitle: "20th-Century Global Archive • Multi-Ocean Strategy",
            era: "1939–1945",
            visual: "🌍",
            sceneKey: "compass_needle",
            animLabel: "INTERACTIVE SPECIMEN: THEATER BEARINGS & SUPPLY ARCS",
            overview:
                "World War II spanned Europe, the Atlantic, North Africa, East and Southeast Asia, and the Pacific—making logistics, sea lanes, and industrial production decisive.",
            impact:
                "Turning points across 1942–1944 shifted strategic initiative and reshaped post-1945 international institutions.",
            takeaway:
                "Control of maritime convoy routes and air-sea supply lines linked distant continents into one interconnected conflict.",
            hotspots: [
                {
                    id: "atlantic",
                    x: 128,
                    y: 56,
                    label: "1. North Atlantic Convoy Lanes",
                    detail: "Allied merchant convoys, escort carriers, and codebreaking kept vital supplies moving between North America and Europe."
                },
                {
                    id: "europe",
                    x: 194,
                    y: 58,
                    label: "2. European & Mediterranean Fronts",
                    detail: "Massive land, air, and amphibious campaigns across Eastern Europe, North Africa, Italy, and Western Europe."
                },
                {
                    id: "pacific",
                    x: 202,
                    y: 84,
                    label: "3. Asia-Pacific Oceanic Theater",
                    detail: "Vast distances across island chains made carrier aviation, naval logistics, and amphibious landings decisive."
                }
            ],
            checkQuestion: "Why is World War II described as a global conflict?",
            checkOptions: [
                {
                    label: "Fighting and mobilization spanned multiple continents and oceans",
                    correct: true,
                    feedback: "Correct! Operations occurred across Europe, Asia-Pacific, Africa, and surrounding seas."
                },
                {
                    label: "It lasted only a single month on one island",
                    correct: false,
                    feedback: "It lasted six years (1939–1945) across multiple regions."
                }
            ]
        }
    ],
    "indus-valley-civilization": [
        {
            accession: "IVC-2500 • MOHENJO-DARO & DHOLAVIRA",
            title: "Planned Cities & Standard Brick",
            subtitle: "Bronze Age Urban Gallery • Indus Basin",
            era: "c. 2600–1900 BCE",
            visual: "🧱",
            sceneKey: "brick_grid",
            animLabel: "INTERACTIVE SPECIMEN: 1:2:4 STANDARDIZED MASONRY & DRAINAGE",
            overview:
                "Indus cities featured grid-aligned streets, raised citadels, kiln-baked bricks in a 1:2:4 ratio, and covered brick street drains.",
            impact:
                "Shared weights, seals, and urban engineering stretched across more than a million square kilometers.",
            takeaway:
                "Even small houses connected to covered street drainage channels—unusual for the Bronze Age world.",
            hotspots: [
                {
                    id: "ratio",
                    x: 108,
                    y: 45,
                    label: "1. Standardized 1:2:4 Baked Bricks",
                    detail: "Uniform height-to-width-to-length ratios across distant cities allowed strong interlocking bonds and rapid construction."
                },
                {
                    id: "drain",
                    x: 176,
                    y: 76,
                    label: "2. Covered Brick Street Drains",
                    detail: "Corbeled brick drains with removable inspection slabs carried wastewater away from residential lanes."
                },
                {
                    id: "citadel",
                    x: 232,
                    y: 105,
                    label: "3. Great Bath & Water Engineering",
                    detail: "Bitumen-sealed brickwork and deep wells kept public bathing tanks and reservoirs watertight."
                }
            ],
            checkQuestion: "What is a notable feature of Indus Valley cities like Mohenjo-daro?",
            checkOptions: [
                {
                    label: "Planned layouts with standardized bricks and covered drainage systems",
                    correct: true,
                    feedback: "Correct! Urban planning and drainage are hallmarks of Indus cities."
                },
                {
                    label: "Floating ice palaces in the Arctic",
                    correct: false,
                    feedback: "Indus cities were built in river valleys of South Asia using mud and baked brick."
                }
            ]
        }
    ],
    "the-solar-system": [
        {
            accession: "AST-0001 • HELIOCENTRIC ORRERY",
            title: "The Sun & Orbital Mechanics",
            subtitle: "Solar & Planetary Gallery • Mechanical Orrery Exhibit",
            era: "4.6 Billion Years Old",
            visual: "🪐",
            sceneKey: "solar_orbits",
            animLabel: "INTERACTIVE SPECIMEN: PLANETARY ORRERY & GRAVITY WELL",
            overview:
                "Bound by the Sun's gravity, eight major planets, dwarf planets, moons, and asteroids follow elliptical orbits shaped by conservation of angular momentum.",
            impact:
                "Solar radiation powers Earth's climate and biosphere while orbital spacing separates rocky inner worlds from giant outer planets.",
            takeaway:
                "The Sun contains over 99.8% of all the mass in our entire Solar System.",
            hotspots: [
                {
                    id: "sun",
                    x: 160,
                    y: 78,
                    label: "1. Solar Core & Fusion",
                    detail: "Hydrogen nuclei fuse into helium at ~15 million °C, releasing energy that takes ~8 minutes 20 seconds to reach Earth."
                },
                {
                    id: "inner",
                    x: 224,
                    y: 78,
                    label: "2. Inner Terrestrial Orbit",
                    detail: "Mercury, Venus, Earth, and Mars orbit closer and faster, built mostly of silicate rock and iron-nickel cores."
                },
                {
                    id: "outer",
                    x: 265,
                    y: 78,
                    label: "3. Outer Giant & Kuiper Zone",
                    detail: "Beyond the frost line, Jupiter, Saturn, Uranus, and Neptune captured thick hydrogen, helium, and icy envelopes."
                }
            ],
            checkQuestion: "What force keeps the planets orbiting the Sun?",
            checkOptions: [
                {
                    label: "Gravity",
                    correct: true,
                    feedback: "Right! The Sun's gravity holds the Solar System together."
                },
                {
                    label: "Household magnetism from compasses",
                    correct: false,
                    feedback: "Orbital motion is governed by gravity and inertia."
                }
            ]
        }
    ],
    "electricity": [
        {
            accession: "PHY-1800 • VOLTAIC & CONDUCTOR BENCH",
            title: "Electron Drift & Conventional Current",
            subtitle: "Electromagnetism & Optics Gallery • Circuit Apparatus",
            era: "19th Century to Modern Grid",
            visual: "⚡",
            sceneKey: "electron_flow",
            animLabel: "INTERACTIVE SPECIMEN: METALLIC CONDUCTOR & CHARGE CARRIERS",
            overview:
                "In a closed metallic circuit, a voltage source establishes an electric field that pushes negatively charged electrons through the lattice of metal atoms.",
            impact:
                "Controlling current, voltage, and resistance underpins every electric motor, power grid, and microchip.",
            takeaway:
                "Conventional current (+) is drawn from positive to negative by historical convention, opposite to actual electron (−) drift in metals.",
            hotspots: [
                {
                    id: "electrons",
                    x: 110,
                    y: 76,
                    label: "1. Conduction Electrons (−)",
                    detail: "Delocalized valence electrons drift toward the positive terminal whenever a closed conductive path exists."
                },
                {
                    id: "conventional",
                    x: 210,
                    y: 44,
                    label: "2. Conventional Current (+)",
                    detail: "Defined before the electron was discovered, circuit diagrams still trace conventional current from + to −."
                },
                {
                    id: "lattice",
                    x: 255,
                    y: 76,
                    label: "3. Resistance & Energy Transfer",
                    detail: "Collisions within the conductor convert electrical potential energy into heat, light, or mechanical work."
                }
            ],
            checkQuestion: "What stops current in a simple series circuit?",
            checkOptions: [
                {
                    label: "Opening the loop or breaking the path",
                    correct: true,
                    feedback: "Right! A closed path is needed for current in a simple series loop."
                },
                {
                    label: "Painting the metal wire blue",
                    correct: false,
                    feedback: "Surface color doesn't break electrical continuity."
                }
            ]
        }
    ],
    "continents-and-oceans": [
        {
            accession: "GEO-0705 • TECTONIC GLOBE SPECIMEN",
            title: "Seven Continents & Tectonic Plates",
            subtitle: "Tectonics & Marine Gallery • Lithospheric Globe",
            era: "Deep Geological Time",
            visual: "🗺️",
            sceneKey: "continents_plates",
            animLabel: "INTERACTIVE SPECIMEN: CONTINENTAL CRUST & DIVERGENT RIDGE",
            overview:
                "Earth's outer lithosphere is broken into shifting tectonic plates carrying seven major continents across the globe over millions of years.",
            impact:
                "Plate drift builds mountain belts, opens ocean basins, and shapes global climate and biodiversity.",
            takeaway:
                "Around 250 million years ago, today's continents were joined in a single supercontinent called Pangaea.",
            hotspots: [
                {
                    id: "americas",
                    x: 134,
                    y: 62,
                    label: "1. Americas Plate (Westward Drift)",
                    detail: "North and South America ride westward as new basaltic ocean floor forms along the Mid-Atlantic Ridge."
                },
                {
                    id: "ridge",
                    x: 156,
                    y: 76,
                    label: "2. Divergent Plate Boundary",
                    detail: "Upwelling magma along mid-ocean ridges creates new oceanic crust and slowly pushes plates apart a few centimeters per year."
                },
                {
                    id: "eurasia",
                    x: 184,
                    y: 54,
                    label: "3. Eurasia, Africa & Indo-Australian Plates",
                    detail: "Continental collisions—such as India meeting Eurasia—uplifted the Himalayas and Tibetan Plateau."
                }
            ],
            checkQuestion: "Which continent is the largest by both land area and population?",
            checkOptions: [
                {
                    label: "Asia",
                    correct: true,
                    feedback: "Correct! Asia leads both in land area and population."
                },
                {
                    label: "Antarctica",
                    correct: false,
                    feedback: "Antarctica is mostly ice-covered and has no permanent population."
                }
            ]
        },
        {
            accession: "GEO-0710 • HYDROSPHERE BASIN",
            title: "Five Connected Oceans",
            subtitle: "Tectonics & Marine Gallery • Global Circulation",
            era: "71% Ocean Coverage",
            visual: "🌊",
            sceneKey: "ocean_waves",
            animLabel: "INTERACTIVE SPECIMEN: SURFACE CURRENTS & DEEP THERMOHALINE FLOW",
            overview:
                "The Pacific, Atlantic, Indian, Southern, and Arctic oceans form one interconnected global ocean covering ~71% of Earth.",
            impact:
                "Ocean currents transport equatorial heat toward higher latitudes and drive the global water cycle.",
            takeaway:
                "The Pacific Ocean alone covers more area than all of Earth's landmasses combined.",
            hotspots: [
                {
                    id: "surface",
                    x: 100,
                    y: 62,
                    label: "1. Wind-Driven Surface Gyres",
                    detail: "Trade winds and Earth's rotation (Coriolis effect) spin vast circular currents in each ocean basin."
                },
                {
                    id: "thermal",
                    x: 185,
                    y: 86,
                    label: "2. High Heat Capacity Buffer",
                    detail: "Water absorbs and releases heat slowly, moderating coastal climates compared to continental interiors."
                },
                {
                    id: "deep",
                    x: 245,
                    y: 110,
                    label: "3. Deep Ocean Conveyor",
                    detail: "Cold, dense salty water sinks near polar regions and circulates slowly through deep ocean basins."
                }
            ],
            checkQuestion: "Roughly how much of Earth's surface is covered by water/oceans?",
            checkOptions: [
                {
                    label: "About 70% (roughly two-thirds to three-quarters)",
                    correct: true,
                    feedback: "Right! Oceans cover just over 70% of Earth's surface."
                },
                {
                    label: "Less than 5%",
                    correct: false,
                    feedback: "Water covers the majority of Earth's surface—around 71%."
                }
            ]
        }
    ],
    "volcanoes": [
        {
            accession: "GEO-0812 • STRATOVOLCANO CUTAWAY",
            title: "Magma Chambers & Crustal Vents",
            subtitle: "Volcanology & Crustal Gallery • Subsurface Cutaway",
            era: "Active Geological Processes",
            visual: "🌋",
            sceneKey: "volcano_peak",
            animLabel: "INTERACTIVE SPECIMEN: CRUSTAL VENT, CONDUIT & ASH PLUME",
            overview:
                "Volcanoes form where buoyant magma rises through fractures in Earth's crust at tectonic plate boundaries or mantle hot spots.",
            impact:
                "Eruptions build volcanic islands and fertile mineral soils while posing ash, gas, and lava hazards.",
            takeaway:
                "Molten rock is called magma underground and lava once it erupts onto Earth's surface.",
            hotspots: [
                {
                    id: "plume",
                    x: 160,
                    y: 26,
                    label: "1. Gas & Tephra Plume",
                    detail: "Expanding water vapor, CO₂, and sulfur gases fragment magma into fine volcanic glass and mineral ash."
                },
                {
                    id: "crater",
                    x: 160,
                    y: 56,
                    label: "2. Summit Crater & Lava Flow",
                    detail: "Low-viscosity basaltic lava flows smoothly, while silica-rich sticky magma traps gas and erupts explosively."
                },
                {
                    id: "flank",
                    x: 112,
                    y: 98,
                    label: "3. Layered Strata & Fertile Soil",
                    detail: "Alternating layers of hardened lava and weathered ash break down over time into nutrient-rich agricultural soil."
                }
            ],
            checkQuestion: "What is molten rock called once it reaches Earth's surface?",
            checkOptions: [
                {
                    label: "Lava",
                    correct: true,
                    feedback: "Spot on! Molten rock on the surface is lava."
                },
                {
                    label: "Sediment",
                    correct: false,
                    feedback: "Sediment consists of broken rock/mineral particles deposited over time."
                }
            ]
        }
    ],
    "climate-and-weather": [
        {
            accession: "ATM-0903 • HYDROLOGIC CHAMBER",
            title: "Weather vs. Long-Term Climate",
            subtitle: "Atmospheric & Climate Gallery • Moisture & Solar Circulation",
            era: "Tropospheric Dynamics",
            visual: "🌦️",
            sceneKey: "water_cycle",
            animLabel: "INTERACTIVE SPECIMEN: CONDENSATION CLOUD & PRECIPITATION",
            overview:
                "Weather describes hour-by-hour atmospheric conditions, whereas climate captures multi-decade statistical patterns and seasonal cycles.",
            impact:
                "Uneven solar heating between equator and poles drives global wind belts, monsoons, and storm tracks.",
            takeaway:
                "Climate is what you expect over decades; weather is what you experience outside today.",
            hotspots: [
                {
                    id: "cloud",
                    x: 148,
                    y: 52,
                    label: "1. Adiabatic Cooling & Condensation",
                    detail: "Warm moist air rises, expands, and cools until water vapor condenses onto microscopic aerosols to form clouds."
                },
                {
                    id: "rain",
                    x: 156,
                    y: 102,
                    label: "2. Precipitation & Latent Heat",
                    detail: "When droplets coalesce and grow heavy enough to overcome updrafts, rain or snow returns water to the surface."
                },
                {
                    id: "trend",
                    x: 215,
                    y: 66,
                    label: "3. 30-Year Climate Baseline",
                    detail: "Climatologists average temperature and rainfall over 30-year windows to separate daily weather noise from long-term shifts."
                }
            ],
            checkQuestion: "Which statement best describes climate?",
            checkOptions: [
                {
                    label: "Long-term average weather patterns and seasonal behavior of a region",
                    correct: true,
                    feedback: "Correct! Climate describes long-term patterns rather than a single day's forecast."
                },
                {
                    label: "Whether it is raining right outside your window at this exact minute",
                    correct: false,
                    feedback: "Current conditions outside right now are weather."
                }
            ]
        }
    ],
    "algebra-basics": [
        {
            accession: "MTH-0820 • EQUATION BALANCE",
            title: "Algebra Basics & Balancing Equations",
            subtitle: "Equations & Balance Exhibit • Symbolic Reasoning",
            era: "9th Century CE to Modern Algebra",
            visual: "➗",
            sceneKey: "balance_scale",
            animLabel: "INTERACTIVE SPECIMEN: EQUIVALENCE SCALE (AL-JABR)",
            overview:
                "Algebra uses variables (symbols like x) to represent unknown or changing quantities and maintains equality by performing identical operations on both sides.",
            impact:
                "From physics formulas to computer algorithms and finance, algebraic equations model relationships cleanly.",
            takeaway:
                "An equation stays balanced as long as whatever you add, subtract, multiply, or divide on one side, you also do to the other.",
            hotspots: [
                {
                    id: "left",
                    x: 96,
                    y: 74,
                    label: "1. Left-Hand Expression (e.g., 2x + 3)",
                    detail: "Combines coefficients, variables, and constants into a structured mathematical expression."
                },
                {
                    id: "fulcrum",
                    x: 160,
                    y: 56,
                    label: "2. Equality Fulcrum (=)",
                    detail: "The equals sign asserts that both pans hold the exact same numerical value."
                },
                {
                    id: "right",
                    x: 224,
                    y: 74,
                    label: "3. Inverse Operations (Isolating x)",
                    detail: "Applying inverse operations undoes additions and multiplications step by step until x stands alone."
                }
            ],
            checkQuestion: "How do you keep an algebraic equation true while solving for x?",
            checkOptions: [
                {
                    label: "Apply the exact same valid operation to both sides of the equals sign",
                    correct: true,
                    feedback: "Spot on! Performing the same operation on both sides preserves equality."
                },
                {
                    label: "Change numbers on only one side whenever you like",
                    correct: false,
                    feedback: "Changing only one side breaks the balance of the equation."
                }
            ]
        }
    ],
    "geometry": [
        {
            accession: "MTH-0300 • EUCLIDEAN COMPASS & TRIANGLE",
            title: "Geometry & Deductive Proof",
            subtitle: "Euclidean Proof & Shapes Gallery • Spatial Measurement",
            era: "c. 300 BCE (Alexandria)",
            visual: "📐",
            sceneKey: "euclid_geometry",
            animLabel: "INTERACTIVE SPECIMEN: INSCRIBED CIRCLE & TRIANGLE CONSTRUCTION",
            overview:
                "Geometry studies points, lines, angles, surfaces, and solids—built by Euclid from simple definitions and postulates into rigorous deductive proofs.",
            impact:
                "Architects, astronomers, navigators, and 3D graphics engines all rely on Euclidean and coordinate geometry.",
            takeaway:
                "The interior angles of any flat Euclidean triangle always sum to 180 degrees.",
            hotspots: [
                {
                    id: "circle",
                    x: 92,
                    y: 62,
                    label: "1. Compass Locus (Equal Radii)",
                    detail: "Every point on a circle lies at a fixed radius from the center—Euclid's fundamental construction tool."
                },
                {
                    id: "altitude",
                    x: 132,
                    y: 72,
                    label: "2. Perpendicular Altitude",
                    detail: "Dropping a 90° perpendicular splits triangles into right triangles governed by the Pythagorean theorem (a² + b² = c²)."
                },
                {
                    id: "vertex",
                    x: 192,
                    y: 104,
                    label: "3. Interior Angles (Sum = 180°)",
                    detail: "Parallel-line angle theorems prove that the three corner angles of any planar triangle equal a straight line (180°)."
                }
            ],
            checkQuestion: "What do the three interior angles of a flat triangle always add up to?",
            checkOptions: [
                {
                    label: "180 degrees",
                    correct: true,
                    feedback: "Correct! Planar triangle angles always sum to 180°."
                },
                {
                    label: "50 degrees",
                    correct: false,
                    feedback: "The interior angles of a triangle always sum to 180°."
                }
            ]
        }
    ],
    "probability": [
        {
            accession: "MTH-1654 • PASCAL-FERMAT CHANCE CABINET",
            title: "Games of Chance & The Birth of Probability",
            subtitle: "Chance & Odds Cabinet • Measuring Uncertainty",
            era: "16th–17th Century CE",
            visual: "🎲",
            sceneKey: "dice_chance",
            animLabel: "INTERACTIVE SPECIMEN: FAIR DICE & SAMPLE SPACE OUTCOMES",
            overview:
                "Renaissance scholar Gerolamo Cardano and 17th-century mathematicians Blaise Pascal and Pierre de Fermat formalized probability while analyzing dice wagers and unfinished games.",
            impact:
                "Quantifying likelihood transformed statistics, insurance, weather forecasting, genetics, and machine learning.",
            takeaway:
                "For equally likely outcomes, P(event) = (favorable outcomes) ÷ (total possible outcomes).",
            hotspots: [
                {
                    id: "die1",
                    x: 122,
                    y: 76,
                    label: "1. Single Fair Die (6 Outcomes)",
                    detail: "Each face {1, 2, 3, 4, 5, 6} has an equal 1/6 probability on a fair six-sided die."
                },
                {
                    id: "die2",
                    x: 202,
                    y: 82,
                    label: "2. Combined Sample Space (36 Pairs)",
                    detail: "Rolling two dice creates 6 × 6 = 36 equally likely pairs—making a sum of 7 most likely (6/36 = 1/6)."
                },
                {
                    id: "trials",
                    x: 162,
                    y: 34,
                    label: "3. Law of Large Numbers",
                    detail: "Short runs can look streaky, but over hundreds of rolls empirical frequencies converge toward theoretical odds."
                }
            ],
            checkQuestion: "What sparked much of early formal probability theory in the 17th century?",
            checkOptions: [
                {
                    label: "Questions about games of chance and fairly dividing stakes in unfinished games",
                    correct: true,
                    feedback: "Spot on! Correspondence like Pascal and Fermat's on games of chance helped formalize probability."
                },
                {
                    label: "Inventing digital Wi-Fi routers in antiquity",
                    correct: false,
                    feedback: "Early probability grew out of analyzing chance, dice, and unfinished games."
                }
            ]
        }
    ],
    "ishango-bone-and-tallying": [
        {
            accession: "MTH-20K • ISHANGO TALLY BONE",
            title: "Prehistoric Tally Marks & Counting Bones",
            subtitle: "Prehistoric Counting Cabinet • Early Record-Keeping",
            era: "Upper Paleolithic (c. 20,000+ BCE)",
            visual: "🦴",
            sceneKey: "tally_bone",
            animLabel: "INTERACTIVE SPECIMEN: CARVED TALLY NOTCHES ON BONE",
            overview:
                "Before written numerals existed, early humans carved grouped notches into bone, antler, and wood to track quantities, supplies, or lunar cycles.",
            impact:
                "Recording counts physically freed human memory and laid the earliest foundation for arithmetic.",
            takeaway:
                "Discovered near Lake Edward in Central Africa, the Ishango bone features distinct columns of grouped tally notches.",
            hotspots: [
                {
                    id: "group1",
                    x: 86,
                    y: 75,
                    label: "1. Grouped Tally Notches",
                    detail: "Notches are clustered in deliberate sets rather than random scratches, showing structured counting."
                },
                {
                    id: "slash",
                    x: 162,
                    y: 75,
                    label: "2. Bundled Count Grouping",
                    detail: "Grouping marks into repeatable bundles made totals faster to read at a glance without recounting from one."
                },
                {
                    id: "quartz",
                    x: 244,
                    y: 75,
                    label: "3. Quartz Engraving Tip",
                    detail: "A small piece of quartz fixed at one end of the Ishango bone served as a built-in engraving tool."
                }
            ],
            checkQuestion: "Why were notched tally bones an important step in early mathematics?",
            checkOptions: [
                {
                    label: "They stored counts physically so people didn't have to rely only on memory",
                    correct: true,
                    feedback: "Spot on! Physical notches preserved counts reliably beyond immediate memory."
                },
                {
                    label: "They were used as pocket calculators with batteries",
                    correct: false,
                    feedback: "Early tallies were physical markings on bone or stone, not electronic devices."
                }
            ]
        }
    ],
    "babylonian-base-60": [
        {
            accession: "MTH-1800 • MESOPOTAMIAN CUNEIFORM TABLET",
            title: "Babylonian Clay Tablets & Base-60",
            subtitle: "Mesopotamian Tablet Gallery • Sexagesimal Notation",
            era: "c. 1900–1600 BCE",
            visual: "🏺",
            sceneKey: "tablet_inscription",
            animLabel: "INTERACTIVE SPECIMEN: WEDGE-PRESSED CLAY TABLET",
            overview:
                "Mesopotamian scribes pressed reed styluses into wet clay tablets, developing a positional base-60 (sexagesimal) number system.",
            impact:
                "Because 60 divides evenly by 2, 3, 4, 5, 6, 10, 12, 15, 20, and 30, fractions were remarkably clean—inspiring our 60-minute hours and 360° circles.",
            takeaway:
                "Clay tablets like Plimpton 322 show Babylonian scribes solving sophisticated right-triangle and reciprocal problems.",
            hotspots: [
                {
                    id: "wedges",
                    x: 120,
                    y: 50,
                    label: "1. Cuneiform Wedge Symbols",
                    detail: "Scribes combined just two stylus impressions—a vertical wedge for 1 and a corner wedge for 10—to write numbers up to 59."
                },
                {
                    id: "base60",
                    x: 160,
                    y: 74,
                    label: "2. Positional Base-60 Columns",
                    detail: "Each column to the left multiplied value by 60 (1s, 60s, 3,600s), making large astronomical calculations compact."
                },
                {
                    id: "circle",
                    x: 204,
                    y: 98,
                    label: "3. Legacy in Time & Angles",
                    detail: "Modern 60-second minutes, 60-minute hours, and 360-degree circles descend directly from Babylonian base-60."
                }
            ],
            checkQuestion: "Where do we still see the influence of ancient Babylonian base-60 math today?",
            checkOptions: [
                {
                    label: "In time (60 seconds/minute, 60 minutes/hour) and angle degrees (360°)",
                    correct: true,
                    feedback: "Correct! Base-60 divisions survive in modern timekeeping and angle measurement."
                },
                {
                    label: "Only in binary computer chips with two states",
                    correct: false,
                    feedback: "Binary uses base-2, while time and degrees reflect base-60 traditions."
                }
            ]
        }
    ],
    "zero-and-place-value": [
        {
            accession: "MTH-0628 • DECIMAL PLACE-VALUE MATRIX",
            title: "Zero & Decimal Place Value",
            subtitle: "Numeral Systems Gallery • Positional Arithmetic",
            era: "c. 5th–7th Century CE",
            visual: "⭕",
            sceneKey: "place_value_zero",
            animLabel: "INTERACTIVE SPECIMEN: POSITIONAL COLUMNS & ZERO",
            overview:
                "Mathematicians in ancient India—including Aryabhata and Brahmagupta—perfected positional decimal notation and formalized zero as a true number.",
            impact:
                "With just ten symbols (0–9), positional columns express arbitrarily large numbers and simplify addition, subtraction, and multiplication.",
            takeaway:
                "In 628 CE, Brahmagupta's Brahmasphutasiddhanta gave explicit rules for computing with zero and negative numbers.",
            hotspots: [
                {
                    id: "hundreds",
                    x: 122,
                    y: 78,
                    label: "1. Positional Weight (10² Column)",
                    detail: "A digit's value depends on its column—so '1' in the third column means 100 rather than 1."
                },
                {
                    id: "zero",
                    x: 198,
                    y: 78,
                    label: "2. Zero as Placeholder & Number",
                    detail: "Zero keeps empty columns distinct (separating 105 from 15) while obeying algebraic rules like a + 0 = a."
                },
                {
                    id: "global",
                    x: 272,
                    y: 78,
                    label: "3. Global Hindu-Arabic Numerals",
                    detail: "Transmitted through Baghdad scholars and Fibonacci's Liber Abaci, this system replaced clumsy additive numerals worldwide."
                }
            ],
            checkQuestion: "What makes positional place value so powerful compared to additive-only numerals?",
            checkOptions: [
                {
                    label: "The same small set of digits can represent huge numbers based on position",
                    correct: true,
                    feedback: "Exactly! Position gives digits place value without needing endless new symbols."
                },
                {
                    label: "It forbids writing numbers larger than nine",
                    correct: false,
                    feedback: "Place value allows numbers of any size using just ten digits (0–9)."
                }
            ]
        }
    ],
    "euclid-and-greek-geometry": [
        {
            accession: "MTH-0300B • ALEXANDRIAN ELEMENTS",
            title: "Euclid's Elements & Deductive Proof",
            subtitle: "Alexandrian Geometry Hall • Logical Axioms",
            era: "c. 300 BCE",
            visual: "📏",
            sceneKey: "euclid_geometry",
            animLabel: "INTERACTIVE SPECIMEN: STRAIGHTEDGE & COMPASS THEOREM",
            overview:
                "In Alexandria around 300 BCE, Euclid compiled Elements—deriving hundreds of geometric and number-theoretic theorems from a handful of definitions and five postulates.",
            impact:
                "Elements became the gold standard for logical proof in mathematics, science, and philosophy for over 2,000 years.",
            takeaway:
                "Deductive proof proves a statement holds in every possible case—not just in a few measured drawings.",
            hotspots: [
                {
                    id: "postulates",
                    x: 92,
                    y: 62,
                    label: "1. Five Geometric Postulates",
                    detail: "Basic building rules—like drawing a straight line between two points or a circle with any center and radius."
                },
                {
                    id: "proof",
                    x: 132,
                    y: 72,
                    label: "2. Step-by-Step Deductive Chain",
                    detail: "Each new proposition relies strictly on previously proved theorems and axioms without hidden assumptions."
                },
                {
                    id: "primes",
                    x: 192,
                    y: 104,
                    label: "3. Infinitude of Prime Numbers",
                    detail: "Book IX of Elements also contains Euclid's famous proof that there are infinitely many prime numbers."
                }
            ],
            checkQuestion: "What was Euclid's major contribution in Elements?",
            checkOptions: [
                {
                    label: "Systematically organizing geometry and number theory using deductive proof from axioms",
                    correct: true,
                    feedback: "Right! Elements modeled how broad mathematical systems follow from clear axioms."
                },
                {
                    label: "Inventing modern digital spreadsheets",
                    correct: false,
                    feedback: "Elements is a classical treatise on geometry and number theory."
                }
            ]
        }
    ],
    "al-khwarizmi-and-algebra": [
        {
            accession: "MTH-0820B • HOUSE OF WISDOM MANUSCRIPT",
            title: "Al-Khwarizmi & The Birth of Algebra",
            subtitle: "House of Wisdom Archive • Baghdad",
            era: "9th Century CE (c. 820 CE)",
            visual: "📜",
            sceneKey: "balance_scale",
            animLabel: "INTERACTIVE SPECIMEN: AL-JABR EQUATION RESTORATION",
            overview:
                "At Baghdad's House of Wisdom, Muhammad ibn Musa al-Khwarizmi wrote Al-Kitab al-Mukhtasar fi Hisab al-Jabr wal-Muqabala, establishing algebra as an independent discipline.",
            impact:
                "His name gave us the word 'algorithm', while 'al-jabr' (restoring/balancing terms) gave us 'algebra'.",
            takeaway:
                "Al-Khwarizmi classified linear and quadratic equations into standard forms and proved their solutions both rhetorically and geometrically.",
            hotspots: [
                {
                    id: "aljabr",
                    x: 96,
                    y: 74,
                    label: "1. Al-Jabr (Completion / Restoration)",
                    detail: "Eliminating subtracted terms by adding equal quantities to both sides of an equation."
                },
                {
                    id: "muqabala",
                    x: 160,
                    y: 56,
                    label: "2. Al-Muqabala (Balancing Like Terms)",
                    detail: "Canceling matching positive quantities from both sides to simplify equations to canonical form."
                },
                {
                    id: "algorithm",
                    x: 224,
                    y: 74,
                    label: "3. Algorithmic Step-by-Step Rules",
                    detail: "His clear step-by-step arithmetic procedures using Hindu-Arabic numerals inspired the modern word 'algorithm'."
                }
            ],
            checkQuestion: "Where does the word 'algebra' originate?",
            checkOptions: [
                {
                    label: "From 'al-jabr', a term in al-Khwarizmi's treatise referring to balancing/restoring equation terms",
                    correct: true,
                    feedback: "Spot on! 'Al-jabr' comes from al-Khwarizmi's foundational work on equations."
                },
                {
                    label: "From an ancient Roman sea-navigation chart",
                    correct: false,
                    feedback: "Algebra traces to al-Khwarizmi's mathematical treatise in 9th-century Baghdad."
                }
            ]
        }
    ],
    "the-abacus": [
        {
            accession: "MTH-1200 • SUANPAN & SOROBAN FRAME",
            title: "The Abacus & Counting Boards",
            subtitle: "Calculation Frames Exhibit • Mechanical Arithmetic",
            era: "Antiquity to Modern Era",
            visual: "🧮",
            sceneKey: "abacus_frame",
            animLabel: "INTERACTIVE SPECIMEN: PLACE-VALUE RODS & HEAVEN/EARTH BEADS",
            overview:
                "Used from ancient Mesopotamia and Rome to East Asia (suanpan and soroban), the abacus encodes place values as sliding beads along parallel rods.",
            impact:
                "Skilled operators execute multi-digit addition, subtraction, multiplication, and division at remarkable speed without paper.",
            takeaway:
                "Even today, soroban training helps students visualize place value and perform rapid mental arithmetic.",
            hotspots: [
                {
                    id: "heaven",
                    x: 135,
                    y: 38,
                    label: "1. Upper 'Heaven' Beads (Value = 5)",
                    detail: "Each upper bead pushed toward the central beam represents 5 units of that rod's place value."
                },
                {
                    id: "beam",
                    x: 180,
                    y: 54,
                    label: "2. Reckoning Beam & Place Rods",
                    detail: "Only beads touching the horizontal crossbar are counted; each column moves from ones to tens, hundreds, and thousands."
                },
                {
                    id: "earth",
                    x: 225,
                    y: 84,
                    label: "3. Lower 'Earth' Beads (Value = 1)",
                    detail: "Each lower bead pushed upward toward the beam adds 1 unit of that column's place value."
                }
            ],
            checkQuestion: "How do beads on an abacus help with calculation?",
            checkOptions: [
                {
                    label: "They represent place values and let users update totals quickly by sliding beads",
                    correct: true,
                    feedback: "Correct! Columns and bead positions track place value cleanly during fast calculations."
                },
                {
                    label: "They store internet webpages on a hard drive",
                    correct: false,
                    feedback: "An abacus is a manual counting/calculation frame using beads or markers."
                }
            ]
        }
    ],
    "chinese-counting-rods": [
        {
            accession: "MTH-0200 • NINE CHAPTERS ROD BOARD",
            title: "Chinese Counting Rods & Negative Numbers",
            subtitle: "Rod-Grid Arithmetic Cabinet • Ancient East Asia",
            era: "Warring States to Han–Song Dynasties",
            visual: "🥢",
            sceneKey: "counting_rods",
            animLabel: "INTERACTIVE SPECIMEN: POSITIONAL ROD ARRAY & SIGNED COLORS",
            overview:
                "Ancient Chinese mathematicians arranged bamboo or ivory rods on gridded counting boards to perform decimal arithmetic and solve simultaneous linear equations.",
            impact:
                "The Nine Chapters on the Mathematical Art used rod arrays much like modern matrices—centuries before Gaussian elimination in Europe.",
            takeaway:
                "Using red rods for positive numbers and black rods for negative numbers gave one of history's earliest operational systems for signed numbers.",
            hotspots: [
                {
                    id: "vertical",
                    x: 80,
                    y: 56,
                    label: "1. Alternating Vertical & Horizontal Rods",
                    detail: "Switching rod orientation between adjacent columns prevented digits like 21 from being misread as 3."
                },
                {
                    id: "matrix",
                    x: 152,
                    y: 54,
                    label: "2. Fangcheng (Matrix Elimination)",
                    detail: "Coefficients of linear equations were laid out in rectangular rod columns and eliminated step-by-step."
                },
                {
                    id: "signed",
                    x: 224,
                    y: 98,
                    label: "3. Positive & Negative Rod Colors",
                    detail: "Contrasting rod colors explicitly tracked positive ('zheng') and negative ('fu') quantities during subtraction."
                }
            ],
            checkQuestion: "How did ancient Chinese rod calculation distinguish positive and negative numbers?",
            checkOptions: [
                {
                    label: "By using contrasting colors (such as red and black rods)",
                    correct: true,
                    feedback: "Right! Color coding helped separate positive and negative quantities on the counting board."
                },
                {
                    label: "By melting the rods into glass lenses",
                    correct: false,
                    feedback: "Mathematicians used rod placement and color distinctions on a flat counting surface."
                }
            ]
        }
    ],
    "history-of-mathematics": [
        {
            accession: "MTH-0000 • GRAND MATHEMATICAL TIMELINE",
            title: "From Tallying to Abstract Proof",
            subtitle: "Grand Math Archive • Cross-Cultural Heritage",
            era: "Prehistory to Modern Era",
            visual: "🏛️",
            sceneKey: "astrolabe_sky",
            animLabel: "INTERACTIVE SPECIMEN: ASTRONOMICAL MEASUREMENT & NUMBER SYSTEMS",
            overview:
                "Across Mesopotamia, Egypt, China, India, Greece, and the Islamic world, practical challenges in astronomy, surveying, and trade sparked enduring mathematical ideas.",
            impact:
                "Each civilization contributed tools—base-60 angles, decimal zero, deductive geometry, and symbolic algebra—that unite in modern STEM.",
            takeaway:
                "Mathematics is a shared human achievement built step-by-step across continents and millennia.",
            hotspots: [
                {
                    id: "measure",
                    x: 124,
                    y: 76,
                    label: "1. Practical Surveying & Calendars",
                    detail: "Floodplain land measurement, architecture, and seasonal astronomy motivated early geometry and fractions."
                },
                {
                    id: "numerals",
                    x: 160,
                    y: 56,
                    label: "2. Place Value & Zero",
                    detail: "Positional notation made calculation scalable from everyday merchant ledgers to planetary orbits."
                },
                {
                    id: "abstraction",
                    x: 196,
                    y: 76,
                    label: "3. Deductive Proof & Generalization",
                    detail: "Moving from concrete recipes to general theorems turned mathematics into a universal language of science."
                }
            ],
            checkQuestion: "How did practical human activities shape the history of mathematics?",
            checkOptions: [
                {
                    label: "Surveying, astronomy, trade, and calendars motivated new mathematical tools",
                    correct: true,
                    feedback: "Correct! Real-world questions continually drove mathematical innovation."
                },
                {
                    label: "Mathematics appeared all at once without any historical development",
                    correct: false,
                    feedback: "Mathematical ideas evolved gradually across many cultures and eras."
                }
            ]
        }
    ],
    "artificial-intelligence": [
        {
            accession: "CMP-1958 • PERCEPTRON & NEURAL MATRIX",
            title: "From Logic Machines to Neural Networks",
            subtitle: "Neural & Logic Artifact Room • Machine Learning",
            era: "1950s–Present",
            visual: "🤖",
            sceneKey: "neural_layers",
            animLabel: "INTERACTIVE SPECIMEN: MULTI-LAYER NEURAL NETWORK",
            overview:
                "Modern neural networks pass numerical features through weighted layers to recognize patterns in images, text, and scientific data.",
            impact:
                "AI tools assist with translation, speech recognition, and protein folding, while requiring careful testing and human oversight.",
            takeaway:
                "Models learn statistical patterns from training data rather than understanding the world the way humans do.",
            hotspots: [
                {
                    id: "input",
                    x: 82,
                    y: 78,
                    label: "1. Input Feature Layer",
                    detail: "Raw signals—pixels, tokens, or sensor readings—are encoded into numerical vectors entering the network."
                },
                {
                    id: "hidden",
                    x: 160,
                    y: 78,
                    label: "2. Weighted Hidden Layers",
                    detail: "During training, gradient descent adjusts connection weights to minimize prediction errors on examples."
                },
                {
                    id: "output",
                    x: 238,
                    y: 78,
                    label: "3. Output Predictions & Evaluation",
                    detail: "The final layer outputs probabilities or values that must be validated on unseen test data."
                }
            ],
            checkQuestion: "Why is testing a trained model on unseen data essential?",
            checkOptions: [
                {
                    label: "To check whether it generalizes to new cases rather than just memorizing training examples",
                    correct: true,
                    feedback: "Correct! Unseen test data reveals true generalization."
                },
                {
                    label: "To permanently erase the training dataset from history",
                    correct: false,
                    feedback: "Evaluation tests performance without erasing training history."
                }
            ]
        }
    ],
    "how-the-internet-works": [
        {
            accession: "NET-1969 • PACKET SWITCHING ROUTER",
            title: "ARPANET, Packets & Open Protocols",
            subtitle: "Packet & Protocols Exhibit • Global Network Architecture",
            era: "1969–Modern Web",
            visual: "🌐",
            sceneKey: "packet_hops",
            animLabel: "INTERACTIVE SPECIMEN: MULTI-HOP PACKET ROUTING",
            overview:
                "Instead of reserving one dedicated wire per call, the Internet splits messages into small packets routed independently across interconnected networks.",
            impact:
                "Open standards (IP, TCP, DNS, HTTPS) let billions of diverse devices communicate reliably worldwide.",
            takeaway:
                "Packets from the same file can take different router paths and still reassemble in the exact right order at the destination.",
            hotspots: [
                {
                    id: "client",
                    x: 56,
                    y: 76,
                    label: "1. Client & DNS Lookup",
                    detail: "Your browser queries DNS to translate a human-friendly domain name into a numeric IP address."
                },
                {
                    id: "routers",
                    x: 170,
                    y: 75,
                    label: "2. Intermediate Packet Routers",
                    detail: "Routers inspect destination IP headers and forward each packet hop-by-hop along uncongested links."
                },
                {
                    id: "server",
                    x: 264,
                    y: 76,
                    label: "3. Server & TLS/HTTPS Encryption",
                    detail: "TCP reorders arriving packets while TLS encryption protects confidentiality and integrity in transit."
                }
            ],
            checkQuestion: "What does DNS do on the Internet?",
            checkOptions: [
                {
                    label: "Translates human-readable domain names into IP addresses",
                    correct: true,
                    feedback: "Spot on! DNS maps names to network addresses."
                },
                {
                    label: "Generates electricity inside fiber-optic glass",
                    correct: false,
                    feedback: "DNS handles name-to-address lookup."
                }
            ]
        }
    ],
    "cybersecurity": [
        {
            accession: "SEC-2048 • CRYPTOGRAPHIC VAULT",
            title: "Ciphers to Modern Digital Defense",
            subtitle: "Cryptography & Defense Gallery • Information Security",
            era: "Classical Ciphers to Public-Key Crypto",
            visual: "🔐",
            sceneKey: "cipher_lock",
            animLabel: "INTERACTIVE SPECIMEN: KEYED CIPHER & DEFENSE IN DEPTH",
            overview:
                "Protecting data combines mathematical encryption with strong authentication, software updates, and layered security controls.",
            impact:
                "Modern cryptography secures online banking, private messaging, and software integrity.",
            takeaway:
                "No single lock is enough—layered defenses protect accounts even if one password is exposed.",
            hotspots: [
                {
                    id: "shackle",
                    x: 160,
                    y: 44,
                    label: "1. Multi-Factor Authentication (MFA)",
                    detail: "Requiring a second factor beyond a password stops most automated credential-stuffing attacks."
                },
                {
                    id: "body",
                    x: 160,
                    y: 95,
                    label: "2. End-to-End Encryption",
                    detail: "Cryptographic keys scramble plaintext into ciphertext that only authorized keyholders can decrypt."
                },
                {
                    id: "backup",
                    x: 212,
                    y: 95,
                    label: "3. Backups & Least Privilege",
                    detail: "Offline backups and minimal access permissions ensure rapid recovery from ransomware or hardware loss."
                }
            ],
            checkQuestion: "What is the purpose of 'defense in depth' in security?",
            checkOptions: [
                {
                    label: "Using multiple overlapping safeguards so a single weakness doesn't expose everything",
                    correct: true,
                    feedback: "Correct! Layered controls reduce single-point failures."
                },
                {
                    label: "Relying on a single shared password for every account",
                    correct: false,
                    feedback: "Password reuse creates a single point of failure across accounts."
                }
            ]
        }
    ],
    "black-holes": [
        {
            accession: "SPC-1916 • SINGULARITY & ACCRETION DISK",
            title: "Gravity, Event Horizons & Relativistic Disks",
            subtitle: "Relativity & Spacetime Gallery • Compact Astrophysics",
            era: "General Relativity to Event Horizon Imaging",
            visual: "🕳️",
            sceneKey: "black_hole_well",
            animLabel: "INTERACTIVE SPECIMEN: EVENT HORIZON & ACCRETION RING",
            overview:
                "A black hole forms when mass is compressed so densely that escape velocity exceeds the speed of light inside its event horizon.",
            impact:
                "Supermassive black holes anchor galactic centers and power luminous quasars.",
            takeaway:
                "Astronomers observe black holes via glowing accretion disks, stellar orbits, and gravitational waves.",
            hotspots: [
                {
                    id: "disk",
                    x: 98,
                    y: 78,
                    label: "1. Superheated Accretion Disk",
                    detail: "Infalling gas spirals inward at relativistic speeds, heating to millions of degrees and glowing in X-rays and radio waves."
                },
                {
                    id: "horizon",
                    x: 160,
                    y: 78,
                    label: "2. Event Horizon Boundary",
                    detail: "The point of no return in spacetime—not a solid surface, but the threshold where escape requires faster-than-light speed."
                },
                {
                    id: "lensing",
                    x: 222,
                    y: 78,
                    label: "3. Gravitational Light Bending",
                    detail: "Extreme spacetime curvature bends light from behind the black hole into a bright photon ring."
                }
            ],
            checkQuestion: "Why can't even light escape past a black hole's event horizon?",
            checkOptions: [
                {
                    label: "Gravity inside that boundary is so strong that escape speed exceeds the speed of light",
                    correct: true,
                    feedback: "Correct! Nothing can travel faster than light to escape."
                },
                {
                    label: "Light is afraid of dark spaces",
                    correct: false,
                    feedback: "It is a consequence of extreme gravity and spacetime curvature."
                }
            ]
        }
    ],
    "the-milky-way": [
        {
            accession: "SPC-100K • GALACTIC DISK MODEL",
            title: "Our Barred Spiral Galaxy",
            subtitle: "Galactic Structure Gallery • Local Group Cosmology",
            era: "~13.6 Billion Years Old",
            visual: "🌌",
            sceneKey: "spiral_galaxy",
            animLabel: "INTERACTIVE SPECIMEN: BARRED SPIRAL ARMS & GALACTIC CORE",
            overview:
                "The Milky Way spans over 100,000 light-years across, housing 100–400 billion stars, star-forming nebulae, and a central supermassive black hole.",
            impact:
                "Spiral density waves compress interstellar gas clouds, triggering new generations of stars and planetary systems.",
            takeaway:
                "Our Sun orbits roughly 26,000 light-years from the galactic center, taking ~225–250 million years per orbit.",
            hotspots: [
                {
                    id: "core",
                    x: 160,
                    y: 78,
                    label: "1. Central Bulge & Sagittarius A*",
                    detail: "Dense older stars surround Sagittarius A*, a supermassive black hole ~4 million times the Sun's mass."
                },
                {
                    id: "arms",
                    x: 224,
                    y: 88,
                    label: "2. Spiral Star-Forming Arms",
                    detail: "Bright blue young stars and glowing nebulae trace spiral arms sweeping through the galactic disk."
                },
                {
                    id: "orion",
                    x: 102,
                    y: 66,
                    label: "3. Orion Spur (Our Neighborhood)",
                    detail: "Our Solar System resides in a minor arm between the Perseus and Sagittarius arms."
                }
            ],
            checkQuestion: "What type of galaxy is the Milky Way?",
            checkOptions: [
                {
                    label: "A barred spiral galaxy",
                    correct: true,
                    feedback: "Correct! The Milky Way is a barred spiral galaxy."
                },
                {
                    label: "A tiny single star system",
                    correct: false,
                    feedback: "A solar system is one star system; a galaxy contains billions of stars."
                }
            ]
        }
    ],
    "life-on-other-planets": [
        {
            accession: "SPC-2095 • EXOPLANET & RING SYSTEM",
            title: "Habitability, Rings & Exoplanet Worlds",
            subtitle: "Astrobiology & Exoplanets Gallery • Planetary Systems",
            era: "Modern Exoplanet Era",
            visual: "🪐",
            sceneKey: "ringed_planet",
            animLabel: "INTERACTIVE SPECIMEN: PLANETARY ATMOSPHERE & ORBITAL RINGS",
            overview:
                "Astrobiologists search for liquid water, energy gradients, and atmospheric biosignatures across icy moons and distant exoplanets.",
            impact:
                "Thousands of confirmed exoplanets show planetary systems are far more diverse than once imagined.",
            takeaway:
                "Starlight filtering through an exoplanet's atmosphere during a transit reveals chemical fingerprints of its gases.",
            hotspots: [
                {
                    id: "atmo",
                    x: 160,
                    y: 64,
                    label: "1. Atmospheric Transmission Spectra",
                    detail: "As a planet crosses its star, gases like water vapor, methane, or CO₂ absorb specific wavelengths of starlight."
                },
                {
                    id: "rings",
                    x: 218,
                    y: 72,
                    label: "2. Ice & Rock Ring Particles",
                    detail: "Planetary rings and icy moons like Enceladus and Europa harbor water ice and subsurface tidal heating."
                },
                {
                    id: "zone",
                    x: 112,
                    y: 92,
                    label: "3. Circumstellar Habitable Zone",
                    detail: "The orbital distance band where stellar warmth and atmospheric pressure could allow stable surface liquid water."
                }
            ],
            checkQuestion: "What is a 'habitable zone' around a star generally referring to?",
            checkOptions: [
                {
                    label: "A region where orbital warmth could allow liquid water on a suitable planet's surface",
                    correct: true,
                    feedback: "Correct! It focuses on conditions that could support liquid water."
                },
                {
                    label: "A zone where gravity does not exist",
                    correct: false,
                    feedback: "Gravity exists throughout the planetary system."
                }
            ]
        }
    ]
};

function InteractiveMuseumExhibit({ step, subject }) {
    const [activePinIndex, setActivePinIndex] = useState(0);
    const [inspectedPins, setInspectedPins] = useState([0]);
    const [turntableAngle, setTurntableAngle] = useState(0);
    const [zoomed, setZoomed] = useState(false);

    useEffect(() => {
        setActivePinIndex(0);
        setInspectedPins([0]);
        setTurntableAngle(0);
        setZoomed(false);
    }, [step]);

    const hotspots = step.hotspots || [];
    const activePin = hotspots[activePinIndex] || null;
    const scene = step.sceneKey || "solar_orbits";

    const selectHotspot = (idx) => {
        setActivePinIndex(idx);
        setInspectedPins((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
    };

    const renderSceneArt = () => {
        switch (scene) {
            case "pyramid_giza":
                return (
                    <>
                        <circle cx="252" cy="36" r="11" fill="#fbbf24" style={{ animation: "museonFloatUp 3s ease-in-out infinite" }} />
                        <polygon points="52,134 160,34 268,134" fill="rgba(251, 191, 36, 0.16)" stroke="#fde68a" strokeWidth="2.2" />
                        <polygon points="136,104 160,84 184,104" fill="rgba(167, 139, 250, 0.3)" stroke="#c4b5fd" strokeWidth="1.5" />
                        <line x1="160" y1="34" x2="160" y2="134" stroke="rgba(253, 230, 138, 0.4)" strokeDasharray="3 3" />
                        <line x1="24" y1="134" x2="296" y2="134" stroke="rgba(167, 139, 250, 0.5)" strokeWidth="2" />
                    </>
                );
            case "nile_valley":
                return (
                    <>
                        <rect x="24" y="24" width="272" height="110" rx="12" fill="rgba(245, 158, 11, 0.1)" />
                        <path d="M162 24 C118 58, 204 92, 152 134" fill="none" stroke="#38bdf8" strokeWidth="18" strokeLinecap="round" opacity="0.35" />
                        <path d="M162 24 C118 58, 204 92, 152 134" fill="none" stroke="#7dd3fc" strokeWidth="4" strokeDasharray="8 6" style={{ animation: "museonFloatUp 2.6s ease-in-out infinite" }} />
                        <ellipse cx="118" cy="92" rx="28" ry="12" fill="rgba(52, 211, 153, 0.2)" stroke="#6ee7b7" strokeWidth="1.2" />
                        <ellipse cx="214" cy="114" rx="30" ry="12" fill="rgba(52, 211, 153, 0.2)" stroke="#6ee7b7" strokeWidth="1.2" />
                    </>
                );
            case "aqueduct_flow":
                return (
                    <>
                        <line x1="28" y1="50" x2="292" y2="78" stroke="#c4b5fd" strokeWidth="7" />
                        <line x1="32" y1="46" x2="288" y2="74" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="10 8" style={{ animation: "museonPacketDash 2.8s linear infinite" }} />
                        {[75, 135, 195, 255].map((x) => (
                            <g key={x}>
                                <rect x={x - 8} y="58" width="16" height="72" fill="rgba(226, 232, 240, 0.18)" stroke="#cbd5e1" strokeWidth="1.3" />
                                <path d={`M${x + 8} 86 A22 18 0 0 1 ${x + 52} 86`} fill="none" stroke="#fde68a" strokeWidth="1.6" />
                            </g>
                        ))}
                    </>
                );
            case "compass_needle":
                return (
                    <>
                        <circle cx="160" cy="75" r="54" fill="rgba(56, 189, 248, 0.06)" stroke="#38bdf8" strokeWidth="1.6" />
                        <circle cx="160" cy="75" r="36" fill="none" stroke="rgba(196, 181, 253, 0.35)" strokeDasharray="3 4" strokeWidth="1.2" />
                        <text x="160" y="15" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">N</text>
                        <text x="160" y="143" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">S</text>
                        <text x="94" y="79" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">W</text>
                        <text x="226" y="79" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">E</text>
                        <path d="M128 56 Q 160 34, 194 58" fill="none" stroke="#fbbf24" strokeWidth="1.6" strokeDasharray="4 3" />
                        <path d="M124 92 Q 165 112, 202 84" fill="none" stroke="#c084fc" strokeWidth="1.6" strokeDasharray="4 3" />
                        <g style={{ transformOrigin: "160px 75px", animation: "museonPendulum 3.4s ease-in-out infinite" }}>
                            <polygon points="160,33 166,75 160,82 154,75" fill="#f87171" />
                            <polygon points="160,117 166,75 160,68 154,75" fill="#e2e8f0" />
                            <circle cx="160" cy="75" r="5" fill="#fde68a" stroke="#0f172a" strokeWidth="1.5" />
                        </g>
                    </>
                );
            case "brick_grid":
                return (
                    <>
                        {[0, 1, 2].map((row) => (
                            <g key={row}>
                                {[0, 1, 2, 3].map((col) => (
                                    <rect
                                        key={col}
                                        x={52 + col * 54 + (row % 2) * 14}
                                        y={32 + row * 32}
                                        width="48"
                                        height="24"
                                        rx="4"
                                        fill="rgba(217, 119, 6, 0.24)"
                                        stroke="#fbbf24"
                                        strokeWidth="1.5"
                                    />
                                ))}
                            </g>
                        ))}
                    </>
                );
            case "solar_orbits":
                return (
                    <>
                        <ellipse cx="160" cy="78" rx="108" ry="44" fill="none" stroke="rgba(167, 139, 250, 0.35)" strokeDasharray="4 4" strokeWidth="1.3" />
                        <ellipse cx="160" cy="78" rx="64" ry="26" fill="none" stroke="rgba(196, 181, 253, 0.55)" strokeWidth="1.3" />
                        <circle cx="160" cy="78" r="15" fill="#fbbf24" />
                        <g style={{ transformOrigin: "160px 78px", animation: "museonSpinSlow 8s linear infinite" }}>
                            <circle cx="224" cy="78" r="6" fill="#60a5fa" />
                        </g>
                        <g style={{ transformOrigin: "160px 78px", animation: "museonSpinSlow 14s linear infinite" }}>
                            <circle cx="265" cy="78" r="7.5" fill="#c084fc" />
                        </g>
                    </>
                );
            case "electron_flow":
                return (
                    <>
                        <rect x="34" y="54" width="252" height="44" rx="22" fill="rgba(245, 158, 11, 0.25)" stroke="#fde68a" strokeWidth="2" />
                        {[75, 135, 195, 255].map((x, i) => (
                            <g key={x} style={{ animation: `museonFloatUp 2.2s ease-in-out ${i * 0.3}s infinite` }}>
                                <circle cx={x} cy="76" r="10" fill="#fef08a" />
                                <text x={x} y="80" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="900">−</text>
                            </g>
                        ))}
                        <text x="160" y="38" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">← Conventional Current (+)</text>
                        <text x="160" y="120" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="700">Electron Drift (−) →</text>
                    </>
                );
            case "continents_plates":
                return (
                    <>
                        <circle cx="160" cy="75" r="56" fill="rgba(14, 165, 233, 0.14)" stroke="#38bdf8" strokeWidth="1.8" />
                        <ellipse cx="160" cy="75" rx="56" ry="20" fill="none" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1" />
                        <ellipse cx="160" cy="75" rx="24" ry="56" fill="none" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1" />
                        <g style={{ animation: "museonWavePath 3.4s ease-in-out infinite" }}>
                            <path d="M124 44 L138 42 L143 56 L132 68 L122 60 Z" fill="rgba(52, 211, 153, 0.38)" stroke="#6ee7b7" strokeWidth="1.5" />
                            <path d="M134 74 L146 78 L143 102 L133 108 L130 88 Z" fill="rgba(52, 211, 153, 0.38)" stroke="#6ee7b7" strokeWidth="1.5" />
                        </g>
                        <path d="M156 24 L152 52 L160 76 L154 102 L158 126" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="4 3" />
                        <g style={{ animation: "museonFloatUp 3.2s ease-in-out infinite" }}>
                            <path d="M168 40 L196 38 L204 54 L188 64 L168 58 Z" fill="rgba(167, 139, 250, 0.38)" stroke="#c4b5fd" strokeWidth="1.5" />
                            <path d="M168 66 L186 68 L188 92 L176 102 L166 84 Z" fill="rgba(251, 191, 36, 0.3)" stroke="#fde68a" strokeWidth="1.5" />
                            <path d="M194 88 L206 88 L208 98 L195 100 Z" fill="rgba(52, 211, 153, 0.38)" stroke="#6ee7b7" strokeWidth="1.4" />
                        </g>
                    </>
                );
            case "ocean_waves":
                return (
                    <>
                        <rect x="24" y="30" width="272" height="96" rx="12" fill="rgba(14, 165, 233, 0.14)" />
                        {[62, 86, 110].map((y, idx) => (
                            <path
                                key={y}
                                d={`M28 ${y} Q 64 ${y - 10}, 100 ${y} T 172 ${y} T 244 ${y} T 292 ${y}`}
                                fill="none"
                                stroke={idx === 0 ? "#7dd3fc" : "#38bdf8"}
                                strokeWidth="2.5"
                                style={{ animation: `museonWavePath ${2.8 + idx * 0.4}s ease-in-out infinite` }}
                            />
                        ))}
                    </>
                );
            case "volcano_peak":
                return (
                    <>
                        <polygon points="56,128 140,48 180,48 264,128" fill="rgba(167, 139, 250, 0.2)" stroke="#c4b5fd" strokeWidth="1.8" />
                        <polygon points="140,48 160,76 180,48" fill="#f97316" opacity="0.78" />
                        <path d="M160 44 C150 28, 170 20, 160 8" fill="none" stroke="#fde68a" strokeWidth="2.6" strokeDasharray="4 3" style={{ animation: "museonFloatUp 2.3s ease-in-out infinite" }} />
                    </>
                );
            case "water_cycle":
                return (
                    <>
                        <path d="M92 56 Q 112 34, 146 42 Q 178 32, 206 54 Q 228 62, 218 82 H96 Q 82 72, 92 56 Z" fill="rgba(148, 163, 184, 0.25)" stroke="#cbd5e1" strokeWidth="1.8" />
                        {[120, 156, 192].map((x, i) => (
                            <line key={x} x1={x} y1="88" x2={x - 6} y2="120" stroke="#38bdf8" strokeWidth="2.2" style={{ animation: `museonFloatUp 1.8s ease-in-out ${i * 0.3}s infinite` }} />
                        ))}
                    </>
                );
            case "balance_scale":
                return (
                    <>
                        <line x1="160" y1="34" x2="160" y2="126" stroke="#c4b5fd" strokeWidth="3" />
                        <line x1="124" y1="126" x2="196" y2="126" stroke="#a78bfa" strokeWidth="3.5" />
                        <g style={{ transformOrigin: "160px 56px", animation: "museonScaleTilt 3.2s ease-in-out infinite" }}>
                            <line x1="88" y1="56" x2="232" y2="56" stroke="#fde68a" strokeWidth="2.6" />
                            <circle cx="96" cy="74" r="12" fill="rgba(251, 191, 36, 0.25)" stroke="#fbbf24" strokeWidth="1.8" />
                            <circle cx="224" cy="74" r="12" fill="rgba(56, 189, 248, 0.25)" stroke="#38bdf8" strokeWidth="1.8" />
                        </g>
                    </>
                );
            case "euclid_geometry":
                return (
                    <>
                        <circle cx="132" cy="78" r="48" fill="none" stroke="rgba(167, 139, 250, 0.55)" strokeWidth="1.8" />
                        <polygon points="100,110 132,30 202,110" fill="rgba(167, 139, 250, 0.16)" stroke="#c4b5fd" strokeWidth="2.2" />
                        <line x1="132" y1="30" x2="132" y2="110" stroke="rgba(251, 191, 36, 0.7)" strokeDasharray="4 3" />
                    </>
                );
            case "dice_chance":
                return (
                    <>
                        <g style={{ transformOrigin: "122px 76px", animation: "museonFloatUp 2.4s ease-in-out infinite" }}>
                            <rect x="94" y="48" width="56" height="56" rx="12" fill="rgba(167, 139, 250, 0.16)" stroke="#c4b5fd" strokeWidth="2" />
                            <circle cx="110" cy="64" r="4" fill="#fde68a" />
                            <circle cx="134" cy="88" r="4" fill="#fde68a" />
                            <circle cx="122" cy="76" r="4" fill="#fbbf24" />
                        </g>
                        <g style={{ transformOrigin: "202px 82px", animation: "museonFloatUp 2.9s ease-in-out infinite" }}>
                            <rect x="174" y="54" width="56" height="56" rx="12" fill="rgba(56, 189, 248, 0.14)" stroke="#38bdf8" strokeWidth="2" />
                            <circle cx="190" cy="70" r="4" fill="#38bdf8" />
                            <circle cx="214" cy="70" r="4" fill="#38bdf8" />
                            <circle cx="190" cy="94" r="4" fill="#38bdf8" />
                            <circle cx="214" cy="94" r="4" fill="#38bdf8" />
                        </g>
                    </>
                );
            case "tally_bone":
                return (
                    <>
                        <rect x="36" y="54" width="248" height="42" rx="20" fill="rgba(254, 243, 199, 0.14)" stroke="#fde68a" strokeWidth="1.8" />
                        {[0, 1, 2, 3, 4].map((i) => (
                            <line key={`g1-${i}`} x1={66 + i * 10} y1="62" x2={66 + i * 10} y2="88" stroke="#fde68a" strokeWidth="2.4" />
                        ))}
                        {[0, 1, 2, 3, 4].map((i) => (
                            <line key={`g2-${i}`} x1={142 + i * 10} y1="62" x2={142 + i * 10} y2="88" stroke="#c4b5fd" strokeWidth="2.4" />
                        ))}
                        <line x1="138" y1="84" x2="186" y2="66" stroke="#fbbf24" strokeWidth="2.4" />
                    </>
                );
            case "tablet_inscription":
                return (
                    <>
                        <rect x="86" y="22" width="148" height="106" rx="14" fill="rgba(217, 119, 6, 0.2)" stroke="#fbbf24" strokeWidth="2" />
                        <line x1="108" y1="50" x2="212" y2="50" stroke="#fde68a" strokeWidth="2.2" />
                        <line x1="108" y1="74" x2="196" y2="74" stroke="#fde68a" strokeWidth="2.2" />
                        <line x1="108" y1="98" x2="204" y2="98" stroke="#c4b5fd" strokeWidth="2.2" />
                        <circle cx="206" cy="74" r="4" fill="#fbbf24" style={{ animation: "museonFloatUp 2.2s ease-in-out infinite" }} />
                    </>
                );
            case "place_value_zero":
                return (
                    <>
                        {[85, 160, 235].map((x) => (
                            <line key={x} x1={x} y1="24" x2={x} y2="128" stroke="rgba(167, 139, 250, 0.3)" strokeDasharray="4 4" />
                        ))}
                        <text x="122" y="88" textAnchor="middle" fill="#c4b5fd" fontSize="28" fontWeight="700">1</text>
                        <ellipse cx="198" cy="78" rx="17" ry="23" fill="none" stroke="#fbbf24" strokeWidth="3.5" style={{ animation: "museonFloatUp 2.5s ease-in-out infinite" }} />
                        <text x="272" y="88" textAnchor="middle" fill="#a78bfa" fontSize="28" fontWeight="700">0</text>
                    </>
                );
            case "abacus_frame":
                return (
                    <>
                        <rect x="46" y="20" width="228" height="110" rx="8" fill="none" stroke="#c4b5fd" strokeWidth="2.5" />
                        <line x1="46" y1="54" x2="274" y2="54" stroke="#a78bfa" strokeWidth="2.2" />
                        {[90, 135, 180, 225].map((x, i) => (
                            <g key={x}>
                                <line x1={x} y1="20" x2={x} y2="130" stroke="rgba(196, 181, 253, 0.5)" strokeWidth="1.6" />
                                <ellipse cx={x} cy="38" rx="11" ry="5.5" fill="#fbbf24" style={{ animation: `museonFloatUp 2.2s ease-in-out ${i * 0.3}s infinite` }} />
                                <ellipse cx={x} cy="84" rx="11" ry="5.5" fill="#a78bfa" style={{ animation: `museonFloatUp 2.6s ease-in-out ${i * 0.4}s infinite` }} />
                                <ellipse cx={x} cy="108" rx="11" ry="5.5" fill="#c4b5fd" />
                            </g>
                        ))}
                    </>
                );
            case "counting_rods":
                return (
                    <>
                        <rect x="34" y="24" width="252" height="102" rx="10" fill="rgba(167, 139, 250, 0.06)" stroke="rgba(167, 139, 250, 0.3)" />
                        {[0, 1, 2].map((i) => (
                            <rect key={`v-${i}`} x={64 + i * 16} y="40" width="6" height="34" rx="3" fill="#fde68a" style={{ animation: `museonFloatUp 2.4s ease-in-out ${i * 0.25}s infinite` }} />
                        ))}
                        {[0, 1].map((i) => (
                            <rect key={`h-${i}`} x="135" y={46 + i * 14} width="34" height="6" rx="3" fill="#93c5fd" />
                        ))}
                        {[0, 1, 2].map((i) => (
                            <rect key={`neg-${i}`} x={208 + i * 16} y="86" width="6" height="30" rx="3" fill="#f87171" style={{ animation: `museonFloatUp 2.7s ease-in-out ${i * 0.3}s infinite` }} />
                        ))}
                    </>
                );
            case "astrolabe_sky":
                return (
                    <g style={{ transformOrigin: "160px 76px", animation: "museonSpinSlow 14s linear infinite" }}>
                        <circle cx="160" cy="76" r="46" fill="none" stroke="#c4b5fd" strokeWidth="1.8" />
                        <ellipse cx="160" cy="76" rx="46" ry="18" fill="none" stroke="#fbbf24" strokeWidth="1.4" />
                        <line x1="114" y1="76" x2="206" y2="76" stroke="rgba(167, 139, 250, 0.5)" />
                        <line x1="160" y1="30" x2="160" y2="122" stroke="rgba(167, 139, 250, 0.5)" />
                    </g>
                );
            case "neural_layers":
                return (
                    <>
                        {[42, 78, 114].map((y1) =>
                            [52, 104].map((y2) => (
                                <line key={`${y1}-${y2}`} x1="82" y1={y1} x2="160" y2={y2} stroke="rgba(167, 139, 250, 0.35)" strokeWidth="1.4" />
                            ))
                        )}
                        {[52, 104].map((y1) =>
                            [64, 92].map((y2) => (
                                <line key={`b-${y1}-${y2}`} x1="160" y1={y1} x2="238" y2={y2} stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1.4" />
                            ))
                        )}
                        {[42, 78, 114].map((y) => <circle key={`in-${y}`} cx="82" cy={y} r="7" fill="#c4b5fd" />)}
                        {[52, 104].map((y) => <circle key={`h-${y}`} cx="160" cy={y} r="8" fill="#fbbf24" />)}
                        {[64, 92].map((y) => <circle key={`out-${y}`} cx="238" cy={y} r="8" fill="#38bdf8" />)}
                    </>
                );
            case "packet_hops":
                return (
                    <>
                        <path d="M56 76 L132 44 L208 106 L264 76" fill="none" stroke="rgba(167, 139, 250, 0.45)" strokeWidth="2" strokeDasharray="5 4" />
                        <circle cx="56" cy="76" r="6" fill="#38bdf8" style={{ animation: "museonPacketDash 2.5s linear infinite" }} />
                        <circle cx="56" cy="76" r="11" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                        <circle cx="132" cy="44" r="11" fill="#0f172a" stroke="#c4b5fd" strokeWidth="2" />
                        <circle cx="208" cy="106" r="11" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
                        <circle cx="264" cy="76" r="12" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="2.2" />
                    </>
                );
            case "cipher_lock":
                return (
                    <>
                        <rect x="122" y="68" width="76" height="54" rx="8" fill="rgba(167, 139, 250, 0.18)" stroke="#fde68a" strokeWidth="2" />
                        <path d="M138 68 V50 A22 22 0 0 1 182 50 V68" fill="none" stroke="#c4b5fd" strokeWidth="3" />
                        <circle cx="160" cy="95" r="7" fill="#fbbf24" style={{ animation: "museonFloatUp 2.4s ease-in-out infinite" }} />
                    </>
                );
            case "black_hole_well":
                return (
                    <>
                        <ellipse cx="160" cy="78" rx="78" ry="25" fill="none" stroke="#f59e0b" strokeWidth="4.5" opacity="0.8" style={{ animation: "museonFloatUp 2.5s ease-in-out infinite" }} />
                        <circle cx="160" cy="78" r="24" fill="#030712" stroke="#c084fc" strokeWidth="2.5" />
                    </>
                );
            case "spiral_galaxy":
                return (
                    <g style={{ transformOrigin: "160px 78px", animation: "museonSpinSlow 14s linear infinite" }}>
                        <path
                            d="M160 78 C185 58, 225 65, 232 95 C238 118, 195 128, 165 112 C125 92, 92 106, 86 72 C82 44, 125 32, 155 52"
                            fill="none"
                            stroke="#c4b5fd"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                        />
                        <circle cx="160" cy="78" r="11" fill="#fde68a" />
                    </g>
                );
            case "ringed_planet":
            default:
                return (
                    <>
                        <circle cx="160" cy="78" r="26" fill="#f59e0b" opacity="0.85" />
                        <ellipse
                            cx="160"
                            cy="78"
                            rx="66"
                            ry="17"
                            fill="none"
                            stroke="#fde68a"
                            strokeWidth="4"
                            transform="rotate(-16 160 78)"
                            style={{ animation: "museonFloatUp 3s ease-in-out infinite" }}
                        />
                    </>
                );
        }
    };

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1.45fr) minmax(300px, 1fr)",
                gap: "22px",
                width: "100%",
                maxWidth: "1080px",
                margin: "24px auto 0",
                textAlign: "left"
            }}
        >
            <style>{`
                @keyframes museonSpinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes museonWavePath { 0%, 100% { transform: translateX(0px); } 50% { transform: translateX(-10px); } }
                @keyframes museonFloatUp { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
                @keyframes museonPacketDash { 0% { transform: translateX(0px); opacity: 0.3; } 50% { opacity: 1; } 100% { transform: translateX(210px); opacity: 0.3; } }
                @keyframes museonPendulum { 0%, 100% { transform: rotate(-16deg); } 50% { transform: rotate(16deg); } }
                @keyframes museonScaleTilt { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }
                @keyframes museonPulseRing { 0% { r: 7; opacity: 0.9; } 100% { r: 16; opacity: 0; } }
            `}</style>

            <section
                style={{
                    border: "1px solid rgba(167, 139, 250, 0.28)",
                    borderRadius: "22px",
                    background: "radial-gradient(circle at 50% 35%, #181f3d 0%, #090d1d 78%)",
                    padding: "22px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "14px",
                    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)"
                }}
            >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                    <span style={{ fontSize: "10px", letterSpacing: "1.4px", color: "#a78bfa", fontWeight: 700 }}>
                        {step.animLabel}
                    </span>
                    <span style={{ fontSize: "11px", color: "#fde68a", background: "rgba(251, 191, 36, 0.14)", padding: "3px 10px", borderRadius: "999px" }}>
                        {step.accession || `${(subject || "MUSEON").toUpperCase()}-EXHIBIT`}
                    </span>
                </div>

                <div
                    style={{
                        position: "relative",
                        borderRadius: "18px",
                        border: "1px solid rgba(167, 139, 250, 0.25)",
                        background: "radial-gradient(circle at 50% 45%, rgba(124, 58, 237, 0.14), #050814 75%)",
                        padding: "12px",
                        minHeight: "290px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center"
                    }}
                >
                    <svg
                        viewBox="0 0 320 155"
                        style={{
                            width: "100%",
                            height: "260px",
                            transform: `perspective(700px) rotateY(${turntableAngle}deg) scale(${zoomed ? 1.15 : 1})`,
                            transition: "transform 0.35s ease"
                        }}
                    >
                        {renderSceneArt()}

                        <ellipse cx="160" cy="145" rx="108" ry="6" fill="rgba(167, 139, 250, 0.18)" />

                        {hotspots.map((pin, idx) => {
                            const isSelected = idx === activePinIndex;
                            return (
                                <g
                                    key={pin.id}
                                    onClick={() => selectHotspot(idx)}
                                    style={{ cursor: "pointer" }}
                                >
                                    <circle
                                        cx={pin.x}
                                        cy={pin.y}
                                        r="12"
                                        fill="none"
                                        stroke={isSelected ? "#fbbf24" : "#38bdf8"}
                                        strokeWidth="1.5"
                                        style={{ animation: "museonPulseRing 2s ease-out infinite" }}
                                    />
                                    <circle
                                        cx={pin.x}
                                        cy={pin.y}
                                        r="8"
                                        fill={isSelected ? "#fbbf24" : "#0f172a"}
                                        stroke={isSelected ? "#fef08a" : "#38bdf8"}
                                        strokeWidth="2"
                                    />
                                    <text
                                        x={pin.x}
                                        y={pin.y + 3.5}
                                        textAnchor="middle"
                                        fill={isSelected ? "#0f172a" : "#f8fafc"}
                                        fontSize="9"
                                        fontWeight="800"
                                    >
                                        {idx + 1}
                                    </text>
                                </g>
                            );
                        })}
                    </svg>

                    <div style={{ textAlign: "center", fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>
                        Click any numbered beacon on the exhibit specimen to inspect its details
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                        <label style={{ fontSize: "11px", color: "#cbd5e1", display: "flex", alignItems: "center", gap: "8px" }}>
                            <span>3D Pedestal Angle:</span>
                            <input
                                type="range"
                                min="-28"
                                max="28"
                                value={turntableAngle}
                                onChange={(e) => setTurntableAngle(Number(e.target.value))}
                            />
                        </label>

                        <button
                            className="lesson-previous"
                            onClick={() => setZoomed((z) => !z)}
                            style={{ padding: "6px 12px", fontSize: "12px" }}
                        >
                            {zoomed ? "🔍 Reset Zoom" : "🔎 Magnify Specimen"}
                        </button>
                    </div>

                    {hotspots.length > 0 && (
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                            {hotspots.map((pin, idx) => (
                                <button
                                    key={pin.id}
                                    onClick={() => selectHotspot(idx)}
                                    style={{
                                        padding: "7px 12px",
                                        borderRadius: "999px",
                                        border: idx === activePinIndex
                                            ? "1px solid #fbbf24"
                                            : "1px solid rgba(167, 139, 250, 0.3)",
                                        background: idx === activePinIndex
                                            ? "rgba(251, 191, 36, 0.18)"
                                            : "rgba(15, 23, 42, 0.8)",
                                        color: idx === activePinIndex ? "#fde68a" : "#cbd5e1",
                                        fontSize: "12px",
                                        cursor: "pointer"
                                    }}
                                >
                                    {pin.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <aside
                style={{
                    border: "1px solid rgba(167, 139, 250, 0.25)",
                    borderRadius: "22px",
                    background: "linear-gradient(155deg, #12172d, #090d1d)",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px"
                }}
            >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="info-label">CURATOR'S ARTIFACT PLAQUE</span>
                    <span style={{ fontSize: "11px", color: "#a78bfa" }}>
                        {inspectedPins.length}/{hotspots.length} pins inspected
                    </span>
                </div>

                {activePin && (
                    <div
                        style={{
                            padding: "14px 16px",
                            borderRadius: "14px",
                            border: "1px solid rgba(251, 191, 36, 0.35)",
                            background: "rgba(251, 191, 36, 0.08)"
                        }}
                    >
                        <div style={{ fontSize: "11px", color: "#fbbf24", fontWeight: 700, letterSpacing: "0.8px" }}>
                            SELECTED SPECIMEN FEATURE
                        </div>
                        <h3 style={{ margin: "4px 0 6px", fontSize: "16px", color: "#fef3c7" }}>
                            {activePin.label}
                        </h3>
                        <p style={{ margin: 0, fontSize: "13.5px", lineHeight: 1.55, color: "#e2e8f0" }}>
                            {activePin.detail}
                        </p>
                    </div>
                )}

                <p className="lesson-description" style={{ margin: 0 }}>
                    <strong>Gallery Overview:</strong> {step.overview}
                </p>

                <p className="lesson-description" style={{ margin: 0 }}>
                    <strong>Historical & Scientific Impact:</strong> {step.impact}
                </p>

                <div className="lesson-fact" style={{ margin: 0 }}>
                    <span>🏛️ Curator Note ({step.era})</span>
                    <p>{step.takeaway}</p>
                </div>
            </aside>
        </div>
    );
}

function Lesson() {
    const { subject, topic } = useParams();
    const navigate = useNavigate();

    const [currentStep, setCurrentStep] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);

    useEffect(() => {
        setCurrentStep(0);
        setSelectedOption(null);
    }, [subject, topic]);

    useEffect(() => {
        setSelectedOption(null);
    }, [currentStep]);

    if (subject === "science" && topic === "human-body") {
        return (
            <div className="lesson-page">
                <header className="lesson-header">
                    <button
                        className="lesson-back"
                        onClick={() => navigate(`/learning/${subject}`)}
                    >
                        ← Back to Topics
                    </button>

                    <span className="lesson-brand">MUSEON</span>

                    <span className="lesson-count">
                        3D EXHIBIT
                    </span>
                </header>

                <main className="lesson-content">
                    <span className="lesson-label">
                        MUSEON • ANATOMY MUSEUM HALL
                    </span>

                    <h1>Explore the Human Body</h1>

                    <h3>
                        Discover the structure of the human skeleton
                    </h3>

                    <p className="lesson-description">
                        Welcome to the Human Anatomy Gallery.
                        Rotate the 3D model, zoom in, and select
                        different body parts to discover how they work.
                    </p>

                    <HumanSkeleton />
                </main>
            </div>
        );
    }

    const lesson = lessons[topic];

    if (!lesson) {
        return (
            <div className="lesson-page">
                <div className="lesson-content">
                    <h1>Exhibit Coming Soon</h1>
                    <p>Our curators are preparing this museum exhibit for you.</p>
                    <button onClick={() => navigate(`/learning/${subject}`)}>
                        Back to Topics
                    </button>
                </div>
            </div>
        );
    }

    const currentLesson = lesson[currentStep];
    const progress = ((currentStep + 1) / lesson.length) * 100;
    const isLastStep = currentStep === lesson.length - 1;
    const activeFeedback =
        selectedOption !== null && currentLesson.checkOptions?.[selectedOption]
            ? currentLesson.checkOptions[selectedOption]
            : null;

    return (
        <div className="lesson-page">
            <header className="lesson-header">
                <button
                    className="lesson-back"
                    onClick={() => navigate(`/learning/${subject}`)}
                >
                    ← Back to Gallery
                </button>

                <span className="lesson-brand">MUSEON</span>

                <span className="lesson-count">
                    GALLERY EXHIBIT {currentStep + 1} / {lesson.length}
                </span>
            </header>

            <div className="lesson-progress">
                <div
                    className="lesson-progress-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <main className="lesson-content" key={`${topic}-${currentStep}`}>
                <span className="lesson-label">
                    MUSEON • {(subject || "GALLERY").toUpperCase()} MUSEUM HALL
                </span>

                <h1>{currentLesson.title}</h1>
                <h3>{currentLesson.subtitle}</h3>

                <InteractiveMuseumExhibit step={currentLesson} subject={subject} />

                <div
                    style={{
                        maxWidth: "1080px",
                        margin: "20px auto 0",
                        display: "flex",
                        flexDirection: "column",
                        gap: "14px",
                        textAlign: "left"
                    }}
                >
                    {currentLesson.checkQuestion && currentLesson.checkOptions && (
                        <div className="lesson-fact" style={{ margin: 0 }}>
                            <span>✓ Visitor Discovery Check</span>
                            <p>{currentLesson.checkQuestion}</p>
                            <div className="lesson-controls" style={{ flexWrap: "wrap" }}>
                                {currentLesson.checkOptions.map((option, idx) => (
                                    <button
                                        key={option.label}
                                        className="lesson-previous"
                                        onClick={() => setSelectedOption(idx)}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                            {activeFeedback && <p>{activeFeedback.feedback}</p>}
                        </div>
                    )}

                    <div className="lesson-controls" style={{ justifyContent: "space-between" }}>
                        <button
                            className="lesson-previous"
                            onClick={() => setCurrentStep(currentStep - 1)}
                            disabled={currentStep === 0}
                        >
                            ← Previous Exhibit
                        </button>

                        <button
                            className="lesson-next"
                            onClick={() => {
                                if (isLastStep) {
                                    navigate("/dashboard");
                                } else {
                                    setCurrentStep(currentStep + 1);
                                }
                            }}
                        >
                            {isLastStep ? "Complete Gallery Tour ✓" : "Next Exhibit →"}
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Lesson;