import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/register.css";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const msg = params.get("msg");
    if (msg) alert(msg);
  }, []);

  const handleGoogleRegister = () => {
    window.location.href =
      "http://localhost:8080/oauth2/authorization/google?state=REGISTER";
  };

  const handleRegister = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (res.ok) {
        alert("Registered successfully ✅");
        navigate("/login");
        return;
      }

      const data = await res.json().catch(() => ({}));
      throw new Error(data.message || "Registration failed");

    } catch (err) {
      alert(err.message === "Registration failed" ? "Email already exists ❌" : err.message);
      console.error(err);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Create Account 🚀</h2>

        <button className="google-btn" onClick={handleGoogleRegister}>
          Sign up with Google
        </button>

        <div className="divider">OR</div>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleRegister}>Register</button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
