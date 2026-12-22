import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const AdminLayout = () => {

    return (

        <div className="min-vh-100 bg-light">

            <Navbar />

            <div className="container-fluid">

                <div className="row">

                    <div className="col-3 col-md-2 p-0">
                        <Sidebar />
                    </div>

                    <div className="col-9 col-md-10 p-0">

                        <main className="p-2 p-md-4">
                            <Outlet />
                        </main>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default AdminLayout;