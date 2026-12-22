import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getAllEmployeesAPI,
    deleteEmployeeAPI
} from "../../services/allAPI";

import { useAuth } from "../../context/AuthContext";

const EmployeeList = () => {

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");

    const { reqHeader } = useAuth();

    const fetchEmployees = async () => {

        const result = await getAllEmployeesAPI();

        if (result.status === 200) {
            setEmployees(result.data.employees || []);
        }

    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleDelete = async (id) => {

        if (window.confirm("Are you sure you want to delete this employee?")) {

            const result = await deleteEmployeeAPI(id, reqHeader);

            if (result.status === 200) {
                alert("Employee deleted");
                fetchEmployees();
            } else {
                alert(result.data.message || "Delete failed");
            }

        }

    };

    const filteredEmployees = employees.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.employeeNumber.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div>

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

                <h3 className="fw-bold mb-0">Employees</h3>

                <Link to="/admin/employees/add" className="btn btn-primary">
                    + Add Employee
                </Link>

            </div>

            <input
                className="form-control mb-3"
                placeholder="Search employees..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div className="card border-0 shadow-sm">

                <div className="table-responsive">

                    <table className="table table-hover align-middle mb-0">

                        <thead className="table-dark">

                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Employee Number</th>
                                <th>Department</th>
                                <th>Report To</th>
                                <th>Age</th>
                                <th>Actions</th>
                            </tr>

                        </thead>

                        <tbody>

                            {filteredEmployees.map(item => (

                                <tr key={item._id}>

                                    <td>

                                        <img
                                            src={`http://localhost:3000/uploads/${item.profileImage}`}
                                            alt={item.name}
                                            className="rounded-circle"
                                            style={{ width: "50px", height: "50px", objectFit: "cover" }}
                                        />

                                    </td>

                                    <td>{item.name}</td>

                                    <td>{item.employeeNumber}</td>

                                    <td>{item.department?.departmentName || "—"}</td>

                                    <td>{item.reportTo?.name || "—"}</td>

                                    <td>{item.age}</td>

                                    <td className="text-nowrap">

                                        <Link
                                            to={`/admin/employees/edit/${item._id}`}
                                            className="btn btn-warning btn-sm me-2"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleDelete(item._id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                            {filteredEmployees.length === 0 && (

                                <tr>
                                    <td colSpan="7" className="text-center p-4">
                                        No employees found
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

};

export default EmployeeList;