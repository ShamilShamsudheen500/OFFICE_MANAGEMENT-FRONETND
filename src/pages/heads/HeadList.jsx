import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getAllHeadsAPI,
    deleteHeadAPI
} from "../../services/allAPI";

import { useAuth } from "../../context/AuthContext";

const HeadList = () => {

    const [heads, setHeads] = useState([]);
    const [search, setSearch] = useState("");

    const { reqHeader } = useAuth();

    const fetchHeads = async () => {

        const result = await getAllHeadsAPI();

        if (result.status === 200) {
            setHeads(result.data.heads || []);
        }

    };

    useEffect(() => {
        fetchHeads();
    }, []);

    const handleDelete = async (id) => {

        if (window.confirm("Delete this department head?")) {

            const result = await deleteHeadAPI(id, reqHeader);

            if (result.status === 200) {
                alert("Head deleted");
                fetchHeads();
            } else {
                alert(result.data.message || "Delete failed");
            }

        }

    };

    const filteredHeads = heads.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.employeeNumber.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div>

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

                <h3 className="fw-bold mb-0">Department Heads</h3>

                <Link to="/admin/heads/add" className="btn btn-primary">
                    + Add Head
                </Link>

            </div>

            <input
                className="form-control mb-3"
                placeholder="Search department heads..."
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
                                <th>Age</th>
                                <th>Actions</th>
                            </tr>

                        </thead>

                        <tbody>

                            {filteredHeads.map(item => (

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

                                    <td>{item.age}</td>

                                    <td className="text-nowrap">

                                        <Link
                                            to={`/admin/heads/edit/${item._id}`}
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

                            {filteredHeads.length === 0 && (

                                <tr>
                                    <td colSpan="6" className="text-center p-4">
                                        No department heads found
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

export default HeadList;