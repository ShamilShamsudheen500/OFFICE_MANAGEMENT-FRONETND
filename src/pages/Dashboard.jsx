import { useEffect, useState } from "react";

import {
    getAllDepartmentsAPI,
    getAllHeadsAPI,
    getAllEmployeesAPI
} from "../services/allAPI";

const Dashboard = () => {

    const [departmentCount, setDepartmentCount] = useState(0);
    const [headCount, setHeadCount] = useState(0);
    const [employeeCount, setEmployeeCount] = useState(0);

    useEffect(() => {

        const fetchDashboard = async () => {

            const [departments, heads, employees] =
                await Promise.all([
                    getAllDepartmentsAPI(),
                    getAllHeadsAPI(),
                    getAllEmployeesAPI()
                ]);

            if (departments.status === 200) {
                setDepartmentCount(
                    departments.data.departments?.length || 0
                );
            }

            if (heads.status === 200) {
                setHeadCount(heads.data.heads?.length || 0);
            }

            if (employees.status === 200) {
                setEmployeeCount(employees.data.employees?.length || 0);
            }

        };

        fetchDashboard();

    }, []);

    const cards = [
        {
            title: "Departments",
            count: departmentCount,
            color: "primary"
        },
        {
            title: "Department Heads",
            count: headCount,
            color: "success"
        },
        {
            title: "Employees",
            count: employeeCount,
            color: "warning"
        }
    ];

    return (

        <div>

            <h3 className="fw-bold mb-4">
                Dashboard
            </h3>

            <div className="row">

                {cards.map(item => (

                    <div className="col-12 col-md-4 mb-3" key={item.title}>

                        <div className={`card border-0 shadow-sm border-start border-4 border-${item.color}`}>

                            <div className="card-body">

                                <h6 className="text-secondary">
                                    {item.title}
                                </h6>

                                <h2 className="fw-bold">
                                    {item.count}
                                </h2>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

            <div className="card border-0 shadow-sm mt-3">

                <div className="card-body p-4">

                    <h5 className="fw-bold">
                        Welcome to Office Manager!
                    </h5>

                    <p className="text-secondary mb-0">
                        Manage your departments, department heads and employees
                        from one place.
                    </p>

                </div>

            </div>

        </div>

    );

};

export default Dashboard;