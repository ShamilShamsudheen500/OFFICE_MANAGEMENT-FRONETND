import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getSingleHeadAPI } from "../../services/allAPI";

const HeadDetails = () => {

    const { id } = useParams();

    const [head, setHead] = useState(null);

    useEffect(() => {

        const fetchHead = async () => {

            const result = await getSingleHeadAPI(id);

            if (result.status === 200) {
                setHead(result.data.head);
            }

        };

        fetchHead();

    }, [id]);

    if (!head) {
        return <div className="container py-5 text-center">Loading...</div>;
    }

    return (

        <div className="container py-5">

            <Link to="/heads" className="btn btn-outline-secondary btn-sm mb-4">
                Back to Department Heads
            </Link>

            <div className="card border-0 shadow-sm">

                <div className="card-body p-3 p-md-5">

                    <div className="row align-items-center">

                        <div className="col-12 col-md-8">

                            <h2 className="fw-bold mb-4">
                                {head.name}
                            </h2>

                            <p>
                                <strong>Employee Number:</strong>{" "}
                                {head.employeeNumber}
                            </p>

                            <p>
                                <strong>Age:</strong> {head.age}
                            </p>

                            <p>
                                <strong>Department:</strong>{" "}

                                <Link to={`/department/${head.department?._id}`}>
                                    {head.department?.departmentName}
                                </Link>

                            </p>

                            <hr />

                            <h5 className="fw-bold">Profile Description</h5>

                            <p className="text-secondary">
                                {head.description}
                            </p>

                        </div>

                        <div className="col-12 col-md-4 text-center">

                            <img
                                src={`http://localhost:3000/uploads/${head.profileImage}`}
                                alt={head.name}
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

export default HeadDetails;