
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import API from "../services/api";
import "../App.css";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Normal email/password login
    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            setLoading(true);

            const response = await API.post("/users/login", {
                email,
                password
            });

            localStorage.setItem("token", response.data.token);

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            navigate("/dashboard");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Login failed. Please check your details."
            );
        } finally {
            setLoading(false);
        }
    };

    // Google login
    const handleGoogleSuccess = async (credentialResponse) => {
        setMessage("");

        try {
            if (!credentialResponse.credential) {
                setMessage("Google authentication failed. Please try again.");
                return;
            }

            setLoading(true);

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

            // Navigate to dashboard
            navigate("/dashboard");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Google login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleError = () => {
        setMessage("Google login was unsuccessful. Please try again.");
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
                        <h1>MUSEUM</h1>
                    </div>

                    <div className="auth-card">
                        <div className="auth-heading">
                            <span className="welcome-tag">
                                YOUR LEARNING JOURNEY STARTS HERE
                            </span>

                            <h2>Welcome Back!</h2>

                            <p>
                                Sign in to continue exploring a world of knowledge.
                            </p>
                        </div>

                        <form
                            className="auth-form"
                            onSubmit={handleLogin}
                        >
                            <div className="form-group">
                                <label>Email Address</label>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Password</label>

                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            {message && (
                                <p
                                    className="auth-message"
                                    role="alert"
                                >
                                    {message}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="auth-button"
                                disabled={loading}
                            >
                                {loading ? "Signing In..." : "Sign In"}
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
                            Don't have an account?
                            <Link to="/register"> Create Account</Link>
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

export default Login;
