import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllHeadsAPI } from "../../services/allAPI";

const PublicHeads = () => {

    const [heads, setHeads] = useState([]);

    useEffect(() => {

        const fetchHeads = async () => {

            const result = await getAllHeadsAPI();

            if (result.status === 200) {
                setHeads(result.data.heads || []);
            }

        };

        fetchHeads();

    }, []);

    return (

        <div className="container py-5">

            <h2 className="fw-bold text-center mb-2">
                Department Heads
            </h2>

            <p className="text-secondary text-center mb-5">
                Meet our department leaders.
            </p>

            <div className="row">

                {heads.map(item => (

                    <div className="col-12 col-sm-6 col-lg-3 mb-4" key={item._id}>

                        <div className="card border-0 shadow-sm h-100">

                            <img
                                src={`http://localhost:3000/uploads/${item.profileImage}`}
                                alt={item.name}
                                className="card-img-top"
                                style={{ height: "230px", objectFit: "cover" }}
                            />

                            <div className="card-body text-center">

                                <h5 className="fw-bold">{item.name}</h5>

                                <p className="text-secondary">
                                    {item.employeeNumber}
                                </p>

                                <p className="text-primary">
                                    {item.department?.departmentName}
                                </p>

                                <Link
                                    to={`/head/${item._id}`}
                                    className="btn btn-outline-primary btn-sm w-100"
                                >
                                    View Details
                                </Link>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

            {heads.length === 0 && (
                <p className="text-center">No department heads available.</p>
            )}

        </div>

    );

};

export default PublicHeads;