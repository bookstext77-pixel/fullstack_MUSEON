import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Learning.css";

const subjectData = {
    history: {
        title: "History",
        icon: "🏛️",
        wing: "MUSEON • HISTORICAL CIVILIZATIONS HALL",
        description: "Step inside curated historical galleries to examine ancient states, artifacts, and global turning points.",
        topics: [
            {
                title: "Ancient Egypt",
                icon: "🏺",
                wing: "Nile & Dynastic Gallery",
                description: "Examine Nile flood agriculture, royal tombs, pyramids, and hieroglyphic inscriptions.",
                duration: "10 min",
                level: "Beginner"
            },
            {
                title: "Roman Empire",
                icon: "⚔️",
                wing: "Classical Antiquity Gallery",
                description: "Inspect imperial governance, gravity-fed aqueducts, arches, and enduring Roman heritage.",
                duration: "12 min",
                level: "Beginner"
            },
            {
                title: "World War II",
                icon: "🌍",
                wing: "20th-Century Global Archive",
                description: "Trace global theaters, wartime radar and mobilization, and post-1945 international recovery.",
                duration: "15 min",
                level: "Intermediate"
            },
            {
                title: "Indus Valley Civilization",
                icon: "🧱",
                wing: "Bronze Age Urban Gallery",
                description: "Explore planned cities, standardized baked bricks, carved trade seals, and monsoon reservoirs.",
                duration: "10 min",
                level: "Beginner"
            }
        ]
    },

    science: {
        title: "Science",
        icon: "🔬",
        wing: "MUSEON • NATURAL SCIENCES & OBSERVATORY HALL",
        description: "Explore interactive exhibits on anatomy, planetary motion, electric circuits, and light.",
        topics: [
            {
                title: "Human Body",
                icon: "🫀",
                wing: "Anatomy Museum Hall",
                description: "Discover how your organs and body systems work together.",
                duration: "10 min",
                level: "Beginner"
            },
            {
                title: "The Solar System",
                icon: "🪐",
                wing: "Solar & Planetary Gallery",
                description: "Examine orbital gravity, inner rocky worlds, and outer gas and ice giants.",
                duration: "12 min",
                level: "Beginner"
            },
            {
                title: "Electricity",
                icon: "⚡",
                wing: "Electromagnetism & Optics Gallery",
                description: "Observe electron drift vs. conventional current, circuit loops, and prism light dispersion.",
                duration: "15 min",
                level: "Intermediate"
            }
        ]
    },

    technology: {
        title: "Technology",
        icon: "💻",
        wing: "MUSEON • COMPUTING & COMMUNICATIONS WING",
        description: "Trace computing milestones from mechanical engines and vacuum tubes to silicon chips, AI, and networks.",
        topics: [
            {
                title: "Artificial Intelligence",
                icon: "🤖",
                wing: "Neural & Logic Artifact Room",
                description: "Inspect layered neural networks, model training, and generalization on unseen data.",
                duration: "12 min",
                level: "Beginner"
            },
            {
                title: "How the Internet Works",
                icon: "🌐",
                wing: "Packet & Protocols Exhibit",
                description: "Follow data packets across network hops, DNS resolution, and encrypted connections.",
                duration: "10 min",
                level: "Beginner"
            },
            {
                title: "Cybersecurity",
                icon: "🔐",
                wing: "Cryptography & Defense Gallery",
                description: "Examine keyed ciphers, authentication, and defense-in-depth safeguards.",
                duration: "15 min",
                level: "Intermediate"
            },
            {
                title: "Babbage Analytical Engine",
                icon: "⚙️",
                wing: "19th-Century Mechanical Wing",
                description: "Explore Babbage's brass gear designs separating 'store' and 'mill' concepts.",
                duration: "10 min",
                level: "Beginner"
            },
            {
                title: "ENIAC and Vacuum Tubes",
                icon: "💡",
                wing: "First-Generation Electronic Hall",
                description: "See how glowing vacuum tubes enabled early high-speed electronic switching.",
                duration: "10 min",
                level: "Beginner"
            },
            {
                title: "Transistor and Microchip",
                icon: "🔬",
                wing: "Solid-State Silicon Gallery",
                description: "Trace how semiconductor switches and integrated circuits miniaturized computing.",
                duration: "12 min",
                level: "Intermediate"
            }
        ]
    },

    geography: {
        title: "Geography",
        icon: "🌍",
        wing: "MUSEON • EARTH & PLANETARY SYSTEMS HALL",
        description: "Investigate Earth's continents, connected oceans, volcanic vents, and climate systems.",
        topics: [
            {
                title: "Continents and Oceans",
                icon: "🌊",
                wing: "Tectonics & Marine Gallery",
                description: "Explore continental landmasses, five connected oceans, and coastal thermal moderation.",
                duration: "10 min",
                level: "Beginner"
            },
            {
                title: "Volcanoes",
                icon: "🌋",
                wing: "Volcanology & Crustal Gallery",
                description: "Compare magma vs. lava, eruption viscosity and gas pressure, and fertile volcanic soils.",
                duration: "12 min",
                level: "Beginner"
            },
            {
                title: "Climate and Weather",
                icon: "🌦️",
                wing: "Atmospheric & Climate Gallery",
                description: "Distinguish daily weather from decades-long climate, wind belts, and elevation effects.",
                duration: "15 min",
                level: "Intermediate"
            }
        ]
    },

    mathematics: {
        title: "Mathematics",
        icon: "📐",
        wing: "MUSEON • HISTORICAL MATH & NUMERALS WING",
        description: "View historical counting artifacts, place-value systems, geometric proofs, algebra, and probability.",
        topics: [
            {
                title: "Algebra Basics",
                icon: "➗",
                wing: "Equations & Balance Exhibit",
                description: "Learn how variables, unknowns, and balanced equations solve real problems.",
                duration: "10 min",
                level: "Beginner"
            },
            {
                title: "Geometry",
                icon: "📐",
                wing: "Euclidean Proof & Shapes Gallery",
                description: "Examine angles, polygons, circles, and deductive reasoning from axioms.",
                duration: "12 min",
                level: "Beginner"
            },
            {
                title: "Probability",
                icon: "🎲",
                wing: "Chance & Odds Cabinet",
                description: "Explore dice outcomes, favorable vs. total possibilities, and early probability theory.",
                duration: "15 min",
                level: "Intermediate"
            },
            {
                title: "Ishango Bone and Tallying",
                icon: "🦴",
                wing: "Prehistoric Counting Cabinet",
                description: "Inspect notched bone tallies marking some of humanity's earliest physical counts.",
                duration: "10 min",
                level: "Beginner"
            },
            {
                title: "Babylonian Base 60",
                icon: "🏺",
                wing: "Mesopotamian Tablet Gallery",
                description: "See how cuneiform base-60 math still shapes 60-second minutes and 360-degree circles.",
                duration: "10 min",
                level: "Beginner"
            },
            {
                title: "Zero and Place Value",
                icon: "⭕",
                wing: "Numeral Systems Gallery",
                description: "Examine positional columns and zero as a mathematical concept and placeholder.",
                duration: "12 min",
                level: "Beginner"
            },
            {
                title: "Euclid and Greek Geometry",
                icon: "📏",
                wing: "Alexandrian Geometry Hall",
                description: "Explore how Euclid's Elements structured geometry through logical proof.",
                duration: "12 min",
                level: "Intermediate"
            },
            {
                title: "Al Khwarizmi and Algebra",
                icon: "📜",
                wing: "House of Wisdom Archive",
                description: "Trace systematic equation solving and the roots of 'algebra' and 'algorithm'.",
                duration: "12 min",
                level: "Intermediate"
            },
            {
                title: "The Abacus",
                icon: "🧮",
                wing: "Calculation Frames Exhibit",
                description: "See how sliding beads along place-value rods enabled fast manual arithmetic.",
                duration: "10 min",
                level: "Beginner"
            },
            {
                title: "Chinese Counting Rods",
                icon: "🥢",
                wing: "Rod-Grid Arithmetic Cabinet",
                description: "Examine positional rod grids and color distinctions for positive and negative values.",
                duration: "10 min",
                level: "Intermediate"
            },
            {
                title: "History of Mathematics",
                icon: "🏛️",
                wing: "Grand Math Archive",
                description: "Survey how surveying, astronomy, and trade built mathematical traditions across cultures.",
                duration: "12 min",
                level: "Beginner"
            }
        ]
    },

    space: {
        title: "Space",
        icon: "🚀",
        wing: "MUSEON • DEEP SPACE & ASTROPHYSICS HALL",
        description: "Journey through extreme gravity wells, spiral galaxies, and worlds beyond our Solar System.",
        topics: [
            {
                title: "Black Holes",
                icon: "🕳️",
                wing: "Relativity & Spacetime Gallery",
                description: "Explore escape velocity, event horizons, gravitational time dilation, and accretion disks.",
                duration: "12 min",
                level: "Beginner"
            },
            {
                title: "The Milky Way",
                icon: "🌌",
                wing: "Galactic Structure Gallery",
                description: "Inspect our barred spiral galaxy, star-forming arms, and the ~225–250M-year cosmic year.",
                duration: "10 min",
                level: "Beginner"
            },
            {
                title: "Life on Other Planets",
                icon: "🪐",
                wing: "Astrobiology & Exoplanets Gallery",
                description: "Examine habitable zones, icy moons, Earth extremophiles, and exoplanet transits.",
                duration: "15 min",
                level: "Intermediate"
            }
        ]
    }
};

function Learning() {
    const { subject } = useParams();
    const navigate = useNavigate();

    const [selectedTopic, setSelectedTopic] = useState(null);

    const currentSubject = subjectData[subject?.toLowerCase()];

    if (!currentSubject) {
        return (
            <div className="learning-page">
                <h2>Gallery Hall Not Found</h2>
                <button onClick={() => navigate("/dashboard")}>
                    Back to Museum Dashboard
                </button>
            </div>
        );
    }

    const openLesson = () => {
        const topicSlug = selectedTopic.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

        navigate(`/lesson/${subject}/${topicSlug}`);
    };

    return (
        <div className="learning-page">

            <header className="learning-header">
                <button
                    className="back-button"
                    onClick={() => navigate("/dashboard")}
                >
                    ← Museum Hall
                </button>

                <div className="learning-logo">
                    <span>M</span> MUSEON
                </div>
            </header>

            <main className="learning-content">

                <section className="learning-hero">
                    <div className="learning-hero-icon">
                        {currentSubject.icon}
                    </div>

                    <p className="learning-label">
                        {currentSubject.wing || "MUSEON EXHIBITION WING"}
                    </p>

                    <h1>{currentSubject.title} Gallery</h1>

                    <p>{currentSubject.description}</p>

                    <span className="topic-count">
                        {currentSubject.topics.length} curated exhibits
                    </span>
                </section>

                <section className="topics-section">

                    <div className="topics-heading">
                        <div>
                            <p className="learning-label">
                                EXHIBITION CATALOGUE
                            </p>
                            <h2>Curated Exhibits</h2>
                        </div>
                    </div>

                    <div className="topics-grid">

                        {currentSubject.topics.map((topic, index) => (
                            <article
                                className="topic-card"
                                key={topic.title}
                            >
                                <div className="topic-top">
                                    <span className="topic-icon">
                                        {topic.icon}
                                    </span>

                                    <span className="topic-number">
                                        EXHIBIT {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                {topic.wing && (
                                    <p className="learning-label" style={{ marginBottom: "4px" }}>
                                        {topic.wing}
                                    </p>
                                )}

                                <h3>{topic.title}</h3>

                                <p>{topic.description}</p>

                                <div className="topic-meta">
                                    <span>◷ {topic.duration}</span>
                                    <span>{topic.level}</span>
                                </div>

                                <button
                                    className="topic-button"
                                    onClick={() => setSelectedTopic(topic)}
                                >
                                    Inspect Exhibit →
                                </button>
                            </article>
                        ))}

                    </div>
                </section>

                {selectedTopic && (
                    <section className="topic-preview">

                        <p className="learning-label">
                            SELECTED EXHIBIT SPECIMEN
                        </p>

                        <h2>
                            {selectedTopic.icon} {selectedTopic.title}
                        </h2>

                        <p>{selectedTopic.description}</p>

                        <p className="preview-note">
                            Exhibit stage and curator notes are ready for your tour.
                        </p>

                        <button onClick={openLesson}>
                            Enter Exhibit →
                        </button>

                        <button
                            onClick={() => setSelectedTopic(null)}
                        >
                            Close Specimen Card
                        </button>

                    </section>
                )}

            </main>
        </div>
    );
}

export default Learning;