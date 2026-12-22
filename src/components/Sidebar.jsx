import { NavLink } from "react-router-dom";

const Sidebar = () => {

    const links = [
        {
            name: "Dashboard",
            path: "/admin/dashboard"
        },
        {
            name: "Departments",
            path: "/admin/departments"
        },
        {
            name: "Department Heads",
            path: "/admin/heads"
        },
        {
            name: "Employees",
            path: "/admin/employees"
        }
    ];

    return (

        <div className="bg-dark text-white min-vh-100 p-2 p-md-3">

            <h6 className="text-uppercase text-secondary mb-4 d-none d-md-block">
                Management
            </h6>

            {links.map(item => (

                <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                        `d-block text-decoration-none rounded p-2 mb-2 ${
                            isActive
                                ? "bg-primary text-white"
                                : "text-white"
                        }`
                    }
                >

                    <span className="d-none d-md-inline">
                        {item.name}
                    </span>

                    <span className="d-md-none small">
                        {item.name === "Department Heads" ? "Heads" : item.name}
                    </span>

                </NavLink>

            ))}

        </div>

    );

};

export default Sidebar;