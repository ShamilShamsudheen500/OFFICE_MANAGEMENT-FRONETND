import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    addHeadAPI,
    getAllDepartmentsAPI,
    getSingleHeadAPI,
    updateHeadAPI
} from "../../services/allAPI";

import { useAuth } from "../../context/AuthContext";

const HeadForm = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const { reqHeader } = useAuth();

    const [name, setName] = useState("");
    const [employeeNumber, setEmployeeNumber] = useState("");
    const [age, setAge] = useState("");
    const [description, setDescription] = useState("");
    const [department, setDepartment] = useState("");

    const [departments, setDepartments] = useState([]);
    const [profileImage, setProfileImage] = useState(null);
    const [oldImage, setOldImage] = useState("");

    useEffect(() => {

        fetchDepartments();

        if (id) fetchHead();

    }, [id]);

    const fetchDepartments = async () => {

        const result = await getAllDepartmentsAPI();

        if (result.status === 200) {
            setDepartments(result.data.departments || []);
        }

    };

    const fetchHead = async () => {

        const result = await getSingleHeadAPI(id);

        if (result.status === 200) {

            const head = result.data.head;

            setName(head.name);
            setEmployeeNumber(head.employeeNumber);
            setAge(head.age);
            setDescription(head.description);
            setDepartment(head.department?._id || head.department);
            setOldImage(head.profileImage);

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!id && !profileImage) {
            alert("Please select profile image");
            return;
        }

        const reqBody = new FormData();

        reqBody.append("name", name);
        reqBody.append("employeeNumber", employeeNumber);
        reqBody.append("age", age);
        reqBody.append("description", description);
        reqBody.append("department", department);

        if (profileImage) {
            reqBody.append("profileImage", profileImage);
        }

        const result = id
            ? await updateHeadAPI(id, reqBody, reqHeader)
            : await addHeadAPI(reqBody, reqHeader);

        if (result.status === 200 || result.status === 201) {

            alert(result.data.message || "Department head saved");

            navigate("/admin/heads");

        } else {

            alert(result.data.message || "Operation failed");

        }

    };

    return (

        <div>

            <h3 className="fw-bold mb-4">
                {id ? "Edit Department Head" : "Add Department Head"}
            </h3>

            <div className="card border-0 shadow-sm">

                <div className="card-body p-4">

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">Name</label>

                                <input
                                    className="form-control"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">Employee Number</label>

                                <input
                                    className="form-control"
                                    value={employeeNumber}
                                    onChange={e => setEmployeeNumber(e.target.value)}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">Age</label>

                                <input
                                    type="number"
                                    min="18"
                                    className="form-control"
                                    value={age}
                                    onChange={e => setAge(e.target.value)}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">Department</label>

                                <select
                                    className="form-select"
                                    value={department}
                                    onChange={e => setDepartment(e.target.value)}
                                    required
                                >

                                    <option value="">Select Department</option>

                                    {departments.map(item => (

                                        <option key={item._id} value={item._id}>
                                            {item.departmentName}
                                        </option>

                                    ))}

                                </select>

                            </div>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Profile Description
                            </label>

                            <textarea
                                className="form-control"
                                rows="4"
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                required
                            />

                        </div>

                        {oldImage && (

                            <img
                                src={`http://localhost:3000/uploads/${oldImage}`}
                                alt="Head"
                                className="img-thumbnail mb-3"
                                style={{ width: "110px", height: "110px", objectFit: "cover" }}
                            />

                        )}

                        <div className="mb-4">

                            <label className="form-label">Profile Image</label>

                            <input
                                type="file"
                                accept="image/*"
                                className="form-control"
                                onChange={e => setProfileImage(e.target.files[0])}
                            />

                        </div>

                        <button className="btn btn-primary me-2">
                            {id ? "Update Head" : "Save Head"}
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate("/admin/heads")}
                        >
                            Cancel
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

};

export default HeadForm;