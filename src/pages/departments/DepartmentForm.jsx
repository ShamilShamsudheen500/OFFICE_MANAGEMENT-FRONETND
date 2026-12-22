import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    addDepartmentAPI,
    getSingleDepartmentAPI,
    updateDepartmentAPI
} from "../../services/allAPI";

import { useAuth } from "../../context/AuthContext";

const DepartmentForm = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const { reqHeader } = useAuth();

    const [departmentName, setDepartmentName] = useState("");
    const [description, setDescription] = useState("");
    const [departmentImage, setDepartmentImage] = useState(null);
    const [oldImage, setOldImage] = useState("");

    useEffect(() => {

        if (id) {
            fetchDepartment();
        }

    }, [id]);

    const fetchDepartment = async () => {

        const result = await getSingleDepartmentAPI(id);

        if (result.status === 200) {

            const department = result.data.department;

            setDepartmentName(department.departmentName);
            setDescription(department.description);
            setOldImage(department.departmentImage);

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const reqBody = new FormData();

        reqBody.append("departmentName", departmentName);
        reqBody.append("description", description);

        if (departmentImage) {
            reqBody.append("departmentImage", departmentImage);
        }

        if (!id && !departmentImage) {
            alert("Please upload department image");
            return;
        }

        const result = id
            ? await updateDepartmentAPI(id, reqBody, reqHeader)
            : await addDepartmentAPI(reqBody, reqHeader);

        if (result.status === 200 || result.status === 201) {

            alert(result.data.message || "Department saved successfully");

            navigate("/admin/departments");

        } else {

            alert(result.data.message || "Operation failed");

        }

    };

    return (

        <div className="container-fluid">

            <h3 className="fw-bold mb-4">
                {id ? "Edit Department" : "Add Department"}
            </h3>

            <div className="card border-0 shadow-sm">

                <div className="card-body p-3 p-md-4">

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="form-label">
                                Department Name
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={departmentName}
                                onChange={e => setDepartmentName(e.target.value)}
                                placeholder="Enter department name"
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Description
                            </label>

                            <textarea
                                className="form-control"
                                rows="4"
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                placeholder="Enter department description"
                                required
                            />

                        </div>

                        {oldImage && (

                            <div className="mb-3">

                                <img
                                    src={`http://localhost:3000/uploads/${oldImage}`}
                                    alt="Department"
                                    className="img-thumbnail"
                                    style={{ width: "120px", height: "100px", objectFit: "cover" }}
                                />

                            </div>

                        )}

                        <div className="mb-4">

                            <label className="form-label">
                                Department Image
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                className="form-control"
                                onChange={e => setDepartmentImage(e.target.files[0])}
                            />

                        </div>

                        <button className="btn btn-primary me-2">
                            {id ? "Update Department" : "Save Department"}
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate("/admin/departments")}
                        >
                            Cancel
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

};

export default DepartmentForm;