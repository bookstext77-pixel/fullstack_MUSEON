
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import API from "../services/api";
import "../App.css";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Normal email/password registration
    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage("");

        if (formData.password !== formData.confirmPassword) {
            setMessage("Passwords do not match!");
            return;
        }

        if (formData.password.length < 6) {
            setMessage("Password must be at least 6 characters.");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/users/register", {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // Google registration and login
    const handleGoogleSuccess = async (credentialResponse) => {
        setMessage("");

        try {
            if (!credentialResponse.credential) {
                setMessage("Google authentication failed. Please try again.");
                return;
            }

            setLoading(true);

            // Send Google ID token to backend
            const response = await API.post("/users/google", {
                credential: credentialResponse.credential
            });

            // Save MUSEON JWT
            localStorage.setItem("token", response.data.token);

            // Save user details
            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            // Redirect to dashboard
            navigate("/dashboard");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Google registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleError = () => {
        setMessage("Google sign-in was unsuccessful. Please try again.");
    };

    return (
        <GoogleOAuthProvider
            clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
        >
            <div className="auth-page">

                <div className="auth-glow glow-one"></div>
                <div className="auth-glow glow-two"></div>

                <div className="auth-container">

                    <div className="brand">
                        <div className="brand-icon">M</div>
                        <h1>MUSEON</h1>
                    </div>

                    <div className="auth-card">

                        <div className="auth-heading">
                            <span className="welcome-tag">
                                BEGIN YOUR JOURNEY
                            </span>

                            <h2>Create Account</h2>

                            <p>
                                Join MUSEON and discover a new way
                                to learn and explore.
                            </p>
                        </div>

                        <form
                            className="auth-form"
                            onSubmit={handleRegister}
                        >

                            <div className="form-group">
                                <label>Full Name</label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Password</label>

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    minLength="6"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Confirm Password</label>

                                <input
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {message && (
                                <p className="auth-message" role="status">
                                    {message}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="auth-button"
                                disabled={loading}
                            >
                                {loading ? "Creating Account..." : "Create Account"}
                                <span>→</span>
                            </button>

                        </form>

                        <div className="separator">
                            <span>OR CONTINUE WITH</span>
                        </div>

                        <div className="google-login-wrapper">
                            <GoogleLogin
                                onSuccess={handleGoogleSuccess}
                                onError={handleGoogleError}
                                theme="outline"
                                size="large"
                                text="continue_with"
                                shape="rectangular"
                                width="350"
                            />
                        </div>

                        <p className="auth-switch">
                            Already have an account?
                            <Link to="/login"> Sign In</Link>
                        </p>

                    </div>

                    <p className="footer-text">
                        © 2026 MUSEUM. Explore. Learn. Discover.
                    </p>

                </div>
            </div>
        </GoogleOAuthProvider>
    );
}

export default Register;
