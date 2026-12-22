import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getSingleDepartmentAPI } from "../../services/allAPI";

const DepartmentDetails = () => {

    const { id } = useParams();

    const [department, setDepartment] = useState(null);
    const [head, setHead] = useState(null);
    const [employees, setEmployees] = useState([]);

    useEffect(() => {

        const fetchDepartment = async () => {

            const result = await getSingleDepartmentAPI(id);

            if (result.status === 200) {

                setDepartment(result.data.department);
                setHead(result.data.departmentHead || null);
                setEmployees(result.data.employees || []);

            }

        };

        fetchDepartment();

    }, [id]);

    if (!department) {
        return <div className="container py-5 text-center">Loading...</div>;
    }

    return (

        <div className="container py-5">

            <Link
                to="/departments"
                className="btn btn-outline-secondary btn-sm mb-4"
            >
                Back to Departments
            </Link>

            {/* DEPARTMENT INFORMATION */}

            <div className="card border-0 shadow-sm mb-5">

                <div className="card-body p-3 p-md-4">

                    <div className="row align-items-center">

                        <div className="col-12 col-md-8">

                            <h2 className="fw-bold">
                                {department.departmentName}
                            </h2>

                            <p className="text-secondary">
                                {department.description}
                            </p>

                        </div>

                        <div className="col-12 col-md-4 text-center">

                            <img
                                src={`http://localhost:3000/uploads/${department.departmentImage}`}
                                alt={department.departmentName}
                                className="img-fluid rounded"
                                style={{
                                    width: "250px",
                                    height: "200px",
                                    objectFit: "cover"
                                }}
                            />

                        </div>

                    </div>

                </div>

            </div>

            {/* DEPARTMENT HEAD */}

            <h3 className="fw-bold mb-3">
                Department Head
            </h3>

            {head ? (

                <Link
                    to={`/head/${head._id}`}
                    className="text-decoration-none text-dark"
                >

                    <div className="card border-0 shadow-sm mb-5">

                        <div className="card-body d-flex align-items-center gap-3">

                            <img
                                src={`http://localhost:3000/uploads/${head.profileImage}`}
                                alt={head.name}
                                className="rounded-circle"
                                style={{
                                    width: "75px",
                                    height: "75px",
                                    objectFit: "cover"
                                }}
                            />

                            <div>

                                <h5 className="fw-bold mb-1">
                                    {head.name}
                                </h5>

                                <p className="text-secondary mb-0">
                                    {head.employeeNumber}
                                </p>

                                <small className="text-primary">
                                    View Profile
                                </small>

                            </div>

                        </div>

                    </div>

                </Link>

            ) : (

                <p className="text-secondary mb-5">
                    No department head assigned.
                </p>

            )}

            {/* TEAM MEMBERS */}

            <h3 className="fw-bold mb-4">
                Department Team Members
            </h3>

            <div className="row">

                {employees.map(item => (

                    <div className="col-12 col-sm-6 col-lg-3 mb-4" key={item._id}>

                        <Link
                            to={`/employee/${item._id}`}
                            className="text-decoration-none text-dark"
                        >

                            <div className="card border-0 shadow-sm h-100">

                                <img
                                    src={`http://localhost:3000/uploads/${item.profileImage}`}
                                    alt={item.name}
                                    className="card-img-top"
                                    style={{ height: "190px", objectFit: "cover" }}
                                />

                                <div className="card-body text-center">

                                    <h5 className="fw-bold">
                                        {item.name}
                                    </h5>

                                    <p className="text-secondary">
                                        {item.employeeNumber}
                                    </p>

                                    <span className="text-primary small">
                                        View Profile
                                    </span>

                                </div>

                            </div>

                        </Link>

                    </div>

                ))}

            </div>

            {employees.length === 0 && (
                <p className="text-secondary">
                    No employees found in this department.
                </p>
            )}

        </div>

    );

};

export default DepartmentDetails;