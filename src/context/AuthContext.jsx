import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(
        sessionStorage.getItem("token") || ""
    );

    const [admin, setAdmin] = useState(
        JSON.parse(sessionStorage.getItem("admin") || "null")
    );

    const login = (token, admin) => {

        sessionStorage.setItem("token", token);

        sessionStorage.setItem(
            "admin",
            JSON.stringify(admin)
        );

        setToken(token);
        setAdmin(admin);

    };

    const logout = () => {

        sessionStorage.removeItem("token");
        sessionStorage.removeItem("admin");

        setToken("");
        setAdmin(null);

    };

    const reqHeader = {
        Authorization: `Bearer ${token}`
    };

    return (

        <AuthContext.Provider
            value={{
                token,
                admin,
                login,
                logout,
                reqHeader
            }}
        >

            {children}

        </AuthContext.Provider>

    );

};

export const useAuth = () => useContext(AuthContext);