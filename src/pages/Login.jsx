import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
   
     const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {

        e.preventDefault();

        setLoading(true);

        const result = await adminLoginAPI({
            email,
            password
        });

        setLoading(false);

        if (result.status === 200) {

            const admin = result.data.admin || result.data.user;

            login(result.data.token, admin);

            navigate("/admin/dashboard");

        } else {

            alert(result.data.message || "Login failed");

        }

    };

  return (
     <div className="container-fluid min-vh-100 bg-light d-flex align-items-center justify-content-center">

            <div className="card shadow border-0 p-4 p-md-5" style={{ width: "100%", maxWidth: "430px" }}>

                <div className="text-center mb-4">

                    <h2 className="fw-bold text-primary">
                        Office Manager
                    </h2>

                    <p className="text-secondary">
                        Admin Login
                    </p>

                </div>

                <form onSubmit={handleLogin}>

                    <div className="mb-3">

                        <label className="form-label fw-semibold">
                            Email Address
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <div className="mb-4">

                        <label className="form-label fw-semibold">
                            Password
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >

                        {loading ? "Please wait..." : "Login"}

                    </button>

                </form>

            </div>

        </div>

  )
}

export default Login