
import { Routes, Route, Link, Outlet, Navigate } from "react-router-dom";

// Authentication
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

// Admin Components
import AdminLayout from "./components/AdminLayout";
import Dashboard from "./pages/Dashboard";

// Department Components
import DepartmentForm from "./pages/departments/DepartmentForm";
import DepartmentList from "./pages/departments/DepartmentList";

// Department Head Components
import HeadForm from "./pages/heads/HeadForm";
import HeadList from "./pages/heads/HeadList";

// Employee Components
import EmployeeForm from "./pages/employees/EmployeeForm";
import EmployeeList from "./pages/employees/EmployeeList";

// Public Components
import PublicEmployees from "./pages/public/PublicEmployees";
import EmployeeDetails from "./pages/public/EmployeeDetails";

import PublicHeads from "./pages/public/PublicHeads";
import HeadDetails from "./pages/public/HeadDetails";

import PublicDepartments from "./pages/public/PublicDepartments";
import DepartmentDetails from "./pages/public/DepartmentDetails";


// PUBLIC LAYOUT
const PublicLayout = () => {

    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
                <div className="container">

                    <Link to="/" className="navbar-brand fw-bold">
                        Office Manager
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#publicNavbar"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div
                        className="collapse navbar-collapse"
                        id="publicNavbar"
                    >

                        <div className="navbar-nav ms-auto">

                            <Link to="/" className="nav-link">
                                Employees
                            </Link>

                            <Link to="/departments" className="nav-link">
                                Departments
                            </Link>

                            <Link to="/heads" className="nav-link">
                                Department Heads
                            </Link>

                            <Link to="/login" className="nav-link">
                                Admin Login
                            </Link>

                        </div>

                    </div>

                </div>
            </nav>

            <Outlet />

            <footer className="bg-dark text-white text-center py-3 mt-5">
                <p className="mb-0">
                    © 2026 Office Manager. All Rights Reserved.
                </p>
            </footer>
        </>
    );
};


// MAIN APP
const App = () => {

    return (

        <Routes>

            {/* ADMIN LOGIN */}

            <Route
                path="/login"
                element={<Login />}
            />


            {/* PROTECTED ADMIN ROUTES */}

            <Route element={<ProtectedRoute />}>

                <Route
                    path="/admin"
                    element={<AdminLayout />}
                >

                    {/* Dashboard */}

                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />

                    <Route
                        path="dashboard"
                        element={<Dashboard />}
                    />


                    {/* Department Routes */}

                    <Route
                        path="departments"
                        element={<DepartmentList />}
                    />

                    <Route
                        path="departments/add"
                        element={<DepartmentForm />}
                    />

                    <Route
                        path="departments/edit/:id"
                        element={<DepartmentForm />}
                    />


                    {/* Department Head Routes */}

                    <Route
                        path="heads"
                        element={<HeadList />}
                    />

                    <Route
                        path="heads/add"
                        element={<HeadForm />}
                    />

                    <Route
                        path="heads/edit/:id"
                        element={<HeadForm />}
                    />


                    {/* Employee Routes */}

                    <Route
                        path="employees"
                        element={<EmployeeList />}
                    />

                    <Route
                        path="employees/add"
                        element={<EmployeeForm />}
                    />

                    <Route
                        path="employees/edit/:id"
                        element={<EmployeeForm />}
                    />

                </Route>

            </Route>


            {/* PUBLIC ROUTES */}

            <Route element={<PublicLayout />}>

                {/* Employees */}

                <Route
                    path="/"
                    element={<PublicEmployees />}
                />

                <Route
                    path="/employee/:id"
                    element={<EmployeeDetails />}
                />


                {/* Department Heads */}

                <Route
                    path="/heads"
                    element={<PublicHeads />}
                />

                <Route
                    path="/head/:id"
                    element={<HeadDetails />}
                />


                {/* Departments */}

                <Route
                    path="/departments"
                    element={<PublicDepartments />}
                />

                <Route
                    path="/department/:id"
                    element={<DepartmentDetails />}
                />

            </Route>


            {/* 404 PAGE */}

            <Route
                path="*"
                element={
                    <div className="container text-center py-5">

                        <h1 className="display-3 fw-bold">
                            404
                        </h1>

                        <h4>Page Not Found</h4>

                        <Link
                            to="/"
                            className="btn btn-primary mt-3"
                        >
                            Go Home
                        </Link>

                    </div>
                }
            />

        </Routes>

    );
};

export default App;
