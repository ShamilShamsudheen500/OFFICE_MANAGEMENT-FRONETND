import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllDepartmentsAPI } from "../../services/allAPI";

const PublicDepartments = () => {

    const [departments, setDepartments] = useState([]);

    useEffect(() => {

        const fetchDepartments = async () => {

            const result = await getAllDepartmentsAPI();

            if (result.status === 200) {
                setDepartments(result.data.departments || []);
            }

        };

        fetchDepartments();

    }, []);

    return (

        <div className="container py-5">

            <h2 className="fw-bold text-center mb-2">
                Our Departments
            </h2>

            <p className="text-secondary text-center mb-5">
                Explore our different departments.
            </p>

            <div className="row">

                {departments.map(item => (

                    <div className="col-12 col-md-6 col-lg-4 mb-4" key={item._id}>

                        <div className="card border-0 shadow-sm h-100">

                            <img
                                src={`http://localhost:3000/uploads/${item.departmentImage}`}
                                alt={item.departmentName}
                                className="card-img-top"
                                style={{ height: "230px", objectFit: "cover" }}
                            />

                            <div className="card-body">

                                <h5 className="fw-bold">
                                    {item.departmentName}
                                </h5>

                                <p className="text-secondary">
                                    {item.description}
                                </p>

                                <Link
                                    to={`/department/${item._id}`}
                                    className="btn btn-primary btn-sm"
                                >
                                    View Department
                                </Link>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

            {departments.length === 0 && (
                <p className="text-center">No departments available.</p>
            )}

        </div>

    );

};

export default PublicDepartments;