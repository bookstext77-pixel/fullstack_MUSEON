
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const exhibitions = [
        {
            name: "History",
            subtitle: "Explore lost civilizations",
            description: "Discover ancient worlds, legendary rulers and events that shaped humanity.",
            icon: "🏛️",
            number: "01",
            color: "history",
            topics: "Ancient Egypt · Roman Empire"
        },
        {
            name: "Science",
            subtitle: "Understand the universe",
            description: "Explore the human body, natural phenomena and scientific discoveries.",
            icon: "🧬",
            number: "02",
            color: "science",
            topics: "Human Body · Physics"
        },
        {
            name: "Technology",
            subtitle: "Discover the future",
            description: "Explore artificial intelligence, robotics and the technology around us.",
            icon: "🤖",
            number: "03",
            color: "technology",
            topics: "Artificial Intelligence · Robotics"
        },
        {
            name: "Geography",
            subtitle: "Explore our planet",
            description: "Travel through continents, oceans, landscapes and cultures.",
            icon: "🌍",
            number: "04",
            color: "geography",
            topics: "Earth · Continents"
        },
        {
            name: "Mathematics",
            subtitle: "Discover the language of numbers",
            description: "Explore mathematical ideas through visual demonstrations and challenges.",
            icon: "📐",
            number: "05",
            color: "mathematics",
            topics: "Geometry · Algebra"
        },
        {
            name: "Space",
            subtitle: "Journey beyond Earth",
            description: "Discover planets, galaxies, black holes and the mysteries of space.",
            icon: "🪐",
            number: "06",
            color: "space",
            topics: "Solar System · Galaxies"
        }
    ];

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const openExhibition = (name) => {
        navigate(`/learning/${name.toLowerCase()}`);
    };

    return (
        <div className="museum-page">

            {/* SIDEBAR */}
            <aside className="museum-sidebar">

                <div className="museum-brand">
                    <div className="museum-brand-icon">M</div>
                    <div>
                        <h2>MUSEUM</h2>
                        <span>DIGITAL MUSEUM</span>
                    </div>
                </div>

                <div className="sidebar-caption">MUSEUM</div>

                <nav className="museum-navigation">
                    <button className="museum-nav-item active">
                        <span>⌂</span>
                        Museum Lobby
                    </button>

                    <button
                        className="museum-nav-item"
                        onClick={() =>
                            document.getElementById("exhibitions")?.scrollIntoView({
                                behavior: "smooth"
                            })
                        }
                    >
                        <span>◇</span>
                        Exhibitions
                    </button>

                    <button
                        className="museum-nav-item"
                        onClick={() =>
                            document.getElementById("discoveries")?.scrollIntoView({
                                behavior: "smooth"
                            })
                        }
                    >
                        <span>✧</span>
                        Discoveries
                    </button>
                </nav>

                <div className="sidebar-bottom">
                    <div className="visitor-card">
                        <div className="visitor-avatar">
                            {(user.name || "E").charAt(0).toUpperCase()}
                        </div>
                        <div className="visitor-details">
                            <strong>{user.name || "Explorer"}</strong>
                            <span>Museum Visitor</span>
                        </div>
                    </div>

                    <button className="museum-logout" onClick={handleLogout}>
                        <span>↪</span>
                        Leave Museum
                    </button>
                </div>

            </aside>

            {/* MAIN CONTENT */}
            <main className="museum-main">

                {/* TOP BAR */}
                <header className="museum-topbar">
                    <div className="museum-location">
                        <span className="location-dot"></span>
                        MUSEUM / MAIN LOBBY
                    </div>

                    <div className="museum-topbar-right">
                        <span>WELCOME, {user.name || "EXPLORER"}</span>
                        <div className="topbar-avatar">
                            {(user.name || "E").charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>

                {/* HERO SECTION */}
                <section className="museum-hero">

                    <div className="hero-background-orb orb-one"></div>
                    <div className="hero-background-orb orb-two"></div>

                    <div className="hero-content">
                        <span className="hero-eyebrow">
                            ✦ YOUR GATEWAY TO KNOWLEDGE
                        </span>

                        <h1>
                            Beyond the ordinary.
                            <br />
                            <span>Explore the extraordinary.</span>
                        </h1>

                        <p>
                            Welcome to MUSEUM, a digital universe where
                            knowledge comes alive. Explore discoveries,
                            experience interactive exhibits and see the
                            world differently.
                        </p>

                        <button
                            className="hero-explore-button"
                            onClick={() =>
                                document.getElementById("exhibitions")?.scrollIntoView({
                                    behavior: "smooth"
                                })
                            }
                        >
                            Explore Exhibitions
                            <span>→</span>
                        </button>

                        <div className="hero-bottom-note">
                            <span className="hero-live-dot"></span>
                            SIX WORLDS. INFINITE DISCOVERIES.
                        </div>
                    </div>

                    <div className="hero-art">
                        <div className="hero-orbit orbit-large"></div>
                        <div className="hero-orbit orbit-small"></div>
                        <div className="hero-core">
                            <span>✧</span>
                        </div>
                        <div className="hero-art-label">
                            <span>01 / 06</span>
                            <strong>THE UNIVERSE OF KNOWLEDGE</strong>
                        </div>
                    </div>

                    <div className="hero-index">M / 001</div>

                </section>

                {/* EXHIBITIONS */}
                <section className="museum-exhibitions" id="exhibitions">

                    <div className="museum-section-heading">
                        <div>
                            <span className="section-eyebrow">
                                YOUR JOURNEY STARTS HERE
                            </span>
                            <h2>Explore the Exhibitions</h2>
                            <p>
                                Choose a world. Discover its stories.
                                Experience knowledge.
                            </p>
                        </div>

                        <span className="exhibition-total">
                            06 EXHIBITION WORLDS
                        </span>
                    </div>

                    <div className="exhibition-grid">

                        {exhibitions.map((exhibition) => (
                            <article
                                className={`exhibition-card ${exhibition.color}`}
                                key={exhibition.name}
                                onClick={() => openExhibition(exhibition.name)}
                            >
                                <div className="exhibition-card-top">
                                    <span className="exhibition-number">
                                        EXHIBITION / {exhibition.number}
                                    </span>
                                    <span className="exhibition-arrow">↗</span>
                                </div>

                                <div className="exhibition-art">
                                    <div className="exhibition-art-ring"></div>
                                    <div className="exhibition-art-icon">
                                        {exhibition.icon}
                                    </div>
                                </div>

                                <div className="exhibition-card-content">
                                    <span className="exhibition-subtitle">
                                        {exhibition.subtitle}
                                    </span>

                                    <h3>{exhibition.name}</h3>

                                    <p>{exhibition.description}</p>

                                    <div className="exhibition-topics">
                                        {exhibition.topics}
                                    </div>

                                    <div className="enter-exhibition">
                                        Enter Exhibition
                                        <span>→</span>
                                    </div>
                                </div>
                            </article>
                        ))}

                    </div>
                </section>

                {/* DISCOVERIES */}
                <section className="museum-discoveries" id="discoveries">

                    <div className="museum-section-heading">
                        <div>
                            <span className="section-eyebrow">
                                A WORLD WAITING TO BE EXPLORED
                            </span>
                            <h2>Discover Something Amazing</h2>
                        </div>
                    </div>

                    <div className="discovery-banner">
                        <div className="discovery-symbol">✦</div>

                        <div className="discovery-text">
                            <span>THE MUSEON EXPERIENCE</span>
                            <h3>Knowledge should be experienced, not memorized.</h3>
                            <p>
                                Get ready to explore interactive worlds,
                                animated discoveries and visual learning
                                experiences.
                            </p>
                        </div>

                        <div className="discovery-decoration">∞</div>
                    </div>

                </section>

                <footer className="museum-footer">
                    <span>© 2026 MUSEON DIGITAL MUSEUM</span>
                    <span>EXPLORE · EXPERIENCE · DISCOVER</span>
                </footer>

            </main>
        </div>
    );
}

export default Dashboard;
