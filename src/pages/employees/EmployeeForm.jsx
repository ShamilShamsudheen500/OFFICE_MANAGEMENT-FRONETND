import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    addEmployeeAPI,
    getAllDepartmentsAPI,
    getAllHeadsAPI,
    getSingleEmployeeAPI,
    updateEmployeeAPI
} from "../../services/allAPI";

import { useAuth } from "../../context/AuthContext";

const EmployeeForm = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const { reqHeader } = useAuth();

    const [name, setName] = useState("");
    const [employeeNumber, setEmployeeNumber] = useState("");
    const [age, setAge] = useState("");
    const [description, setDescription] = useState("");

    const [department, setDepartment] = useState("");
    const [reportTo, setReportTo] = useState("");

    const [departments, setDepartments] = useState([]);
    const [heads, setHeads] = useState([]);

    const [profileImage, setProfileImage] = useState(null);
    const [oldImage, setOldImage] = useState("");

    useEffect(() => {

        fetchDropdowns();

        if (id) fetchEmployee();

    }, [id]);

    const fetchDropdowns = async () => {

        const [deptResult, headResult] = await Promise.all([
            getAllDepartmentsAPI(),
            getAllHeadsAPI()
        ]);

        if (deptResult.status === 200) {
            setDepartments(deptResult.data.departments || []);
        }

        if (headResult.status === 200) {
            setHeads(headResult.data.heads || []);
        }

    };

    const fetchEmployee = async () => {

        const result = await getSingleEmployeeAPI(id);

        if (result.status === 200) {

            const employee = result.data.employee;

            setName(employee.name);
            setEmployeeNumber(employee.employeeNumber);
            setAge(employee.age);
            setDescription(employee.description);

            setDepartment(employee.department?._id || employee.department);
            setReportTo(employee.reportTo?._id || employee.reportTo);

            setOldImage(employee.profileImage);

        }

    };

    const filteredHeads = heads.filter(item =>
        (item.department?._id || item.department) === department
    );

    const handleDepartmentChange = (e) => {

        setDepartment(e.target.value);
        setReportTo("");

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
        reqBody.append("reportTo", reportTo);

        if (profileImage) {
            reqBody.append("profileImage", profileImage);
        }

        const result = id
            ? await updateEmployeeAPI(id, reqBody, reqHeader)
            : await addEmployeeAPI(reqBody, reqHeader);

        if (result.status === 200 || result.status === 201) {

            alert(result.data.message || "Employee saved");

            navigate("/admin/employees");

        } else {

            alert(result.data.message || "Operation failed");

        }

    };

    return (

        <div>

            <h3 className="fw-bold mb-4">
                {id ? "Edit Employee" : "Add Employee"}
            </h3>

            <div className="card border-0 shadow-sm">

                <div className="card-body p-3 p-md-4">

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
                                    onChange={handleDepartmentChange}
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

                            <div className="col-12 mb-3">

                                <label className="form-label">Report To</label>

                                <select
                                    className="form-select"
                                    value={reportTo}
                                    onChange={e => setReportTo(e.target.value)}
                                    required
                                    disabled={!department}
                                >

                                    <option value="">Select Department Head</option>

                                    {filteredHeads.map(item => (

                                        <option key={item._id} value={item._id}>
                                            {item.name} - {item.employeeNumber}
                                        </option>

                                    ))}

                                </select>

                                {department && filteredHeads.length === 0 && (
                                    <small className="text-danger">
                                        No department head found for this department.
                                    </small>
                                )}

                            </div>

                            <div className="col-12 mb-3">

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

                        </div>

                        {oldImage && (

                            <img
                                src={`http://localhost:3000/uploads/${oldImage}`}
                                alt="Employee"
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
                            {id ? "Update Employee" : "Save Employee"}
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate("/admin/employees")}
                        >
                            Cancel
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

};

export default EmployeeForm;