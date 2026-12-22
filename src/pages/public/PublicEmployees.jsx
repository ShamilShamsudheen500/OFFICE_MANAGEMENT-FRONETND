import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllEmployeesAPI } from "../../services/allAPI";

const PublicEmployees = () => {

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        const fetchEmployees = async () => {

            const result = await getAllEmployeesAPI();

            if (result.status === 200) {
                setEmployees(result.data.employees || []);
            }

        };

        fetchEmployees();

    }, []);

    const filteredEmployees = employees.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container py-4 py-md-5">

            <div className="text-center mb-4">

                <h2 className="fw-bold">Our Employees</h2>

                <p className="text-secondary">
                    Meet the people behind our organization.
                </p>

            </div>

            <div className="row justify-content-center mb-4">

                <div className="col-md-6">

                    <input
                        className="form-control"
                        placeholder="Search employees..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                </div>

            </div>

            <div className="row">

                {filteredEmployees.map(item => (

                    <div className="col-12 col-sm-6 col-lg-3 mb-4" key={item._id}>

                        <div className="card border-0 shadow-sm h-100">

                            <img
                                src={`http://localhost:3000/uploads/${item.profileImage}`}
                                className="card-img-top"
                                alt={item.name}
                                style={{ height: "230px", objectFit: "cover" }}
                            />

                            <div className="card-body text-center">

                                <h5 className="fw-bold">{item.name}</h5>

                                <p className="text-secondary mb-1">
                                    {item.employeeNumber}
                                </p>

                                <p className="text-primary">
                                    {item.department?.departmentName}
                                </p>

                                <Link
                                    to={`/employee/${item._id}`}
                                    className="btn btn-outline-primary btn-sm w-100"
                                >
                                    View Details
                                </Link>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

            {filteredEmployees.length === 0 && (
                <p className="text-center text-secondary">
                    No employees found.
                </p>
            )}

        </div>

    );

};

export default PublicEmployees;