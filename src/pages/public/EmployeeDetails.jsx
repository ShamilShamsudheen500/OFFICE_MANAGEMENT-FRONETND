import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getSingleEmployeeAPI } from "../../services/allAPI";

const EmployeeDetails = () => {

    const { id } = useParams();

    const [employee, setEmployee] = useState(null);

    useEffect(() => {

        const fetchEmployee = async () => {

            const result = await getSingleEmployeeAPI(id);

            if (result.status === 200) {
                setEmployee(result.data.employee);
            }

        };

        fetchEmployee();

    }, [id]);

    if (!employee) {
        return (
            <div className="container py-5 text-center">
                Employee details loading...
            </div>
        );
    }

    return (

        <div className="container py-5">

            <Link to="/" className="btn btn-outline-secondary btn-sm mb-4">
                Back to Employees
            </Link>

            <div className="card border-0 shadow-sm">

                <div className="card-body p-3 p-md-5">

                    <div className="row align-items-center">

                        <div className="col-12 col-md-8">

                            <h2 className="fw-bold mb-4">
                                {employee.name}
                            </h2>

                            <p>
                                <strong>Employee Number:</strong>{" "}
                                {employee.employeeNumber}
                            </p>

                            <p>
                                <strong>Age:</strong> {employee.age}
                            </p>

                            <p>
                                <strong>Department:</strong>{" "}

                                <Link to={`/department/${employee.department?._id}`}>
                                    {employee.department?.departmentName}
                                </Link>

                            </p>

                            <p>
                                <strong>Report To:</strong>{" "}

                                <Link to={`/head/${employee.reportTo?._id}`}>
                                    {employee.reportTo?.name}
                                </Link>

                            </p>

                            <hr />

                            <h5 className="fw-bold">
                                Profile Description
                            </h5>

                            <p className="text-secondary">
                                {employee.description}
                            </p>

                        </div>

                        <div className="col-12 col-md-4 text-center">

                            <img
                                src={`http://localhost:3000/uploads/${employee.profileImage}`}
                                alt={employee.name}
                                className="img-fluid rounded shadow"
                                style={{
                                    width: "250px",
                                    height: "280px",
                                    objectFit: "cover"
                                }}
                            />

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default EmployeeDetails;