import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getAllDepartmentsAPI,
    deleteDepartmentAPI
} from "../../services/allAPI";

import { useAuth } from "../../context/AuthContext";

const DepartmentList = () => {

    const [departments, setDepartments] = useState([]);
    const [search, setSearch] = useState("");

    const { reqHeader } = useAuth();

    const fetchDepartments = async () => {

        const result = await getAllDepartmentsAPI();

        if (result.status === 200) {
            setDepartments(result.data.departments || []);
        }

    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    const handleDelete = async (id) => {

        if (window.confirm("Are you sure you want to delete this department?")) {

            const result = await deleteDepartmentAPI(id, reqHeader);

            if (result.status === 200) {

                alert("Department deleted");

                fetchDepartments();

            } else {

                alert(result.data.message || "Delete failed");

            }

        }

    };

    const filteredDepartments = departments.filter(item =>
        item.departmentName.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div>

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

                <h3 className="fw-bold mb-0">
                    Departments
                </h3>

                <Link
                    to="/admin/departments/add"
                    className="btn btn-primary"
                >
                    + Add Department
                </Link>

            </div>

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Search departments..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div className="card border-0 shadow-sm">

                <div className="table-responsive">

                    <table className="table table-hover align-middle mb-0">

                        <thead className="table-dark">

                            <tr>
                                <th>Image</th>
                                <th>Department</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>

                        </thead>

                        <tbody>

                            {filteredDepartments.map(item => (

                                <tr key={item._id}>

                                    <td>

                                        <img
                                            src={`http://localhost:3000/uploads/${item.departmentImage}`}
                                            alt={item.departmentName}
                                            className="rounded"
                                            style={{ width: "55px", height: "55px", objectFit: "cover" }}
                                        />

                                    </td>

                                    <td className="fw-semibold">
                                        {item.departmentName}
                                    </td>

                                    <td>{item.description}</td>

                                    <td className="text-nowrap">

                                        <Link
                                            to={`/admin/departments/edit/${item._id}`}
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

                            {filteredDepartments.length === 0 && (

                                <tr>
                                    <td colSpan="4" className="text-center p-4">
                                        No departments found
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

export default DepartmentList;