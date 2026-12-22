import commonAPI from "../services/commonAPI";
import  SERVER_URL  from "../services/serverURL";

// =================================
// ADMIN LOGIN API
// =================================

export const adminLoginAPI = (reqBody) => {
    return commonAPI("POST", `${SERVER_URL}/admin/login`, reqBody, "");
};


// =================================
// DEPARTMENT APIs
// =================================

// Add Department
export const addDepartmentAPI = (reqBody, reqHeader) => {
    return commonAPI("POST", `${SERVER_URL}/add-department`, reqBody, reqHeader);
};

// Get All Departments
export const getAllDepartmentsAPI = () => {
    return commonAPI("GET", `${SERVER_URL}/get-all-departments`, "", "");
};

// Get Single Department
export const getSingleDepartmentAPI = (id) => {
    return commonAPI("GET", `${SERVER_URL}/get-single-department/${id}`, "", "");
};

// Update Department
export const updateDepartmentAPI = (id, reqBody, reqHeader) => {
    return commonAPI("PUT", `${SERVER_URL}/update-department/${id}`, reqBody, reqHeader);
};

// Delete Department
export const deleteDepartmentAPI = (id, reqHeader) => {
    return commonAPI("DELETE", `${SERVER_URL}/delete-department/${id}`, "", reqHeader);
};


// =================================
// DEPARTMENT HEAD APIs
// =================================

// Add Head
export const addHeadAPI = (reqBody, reqHeader) => {
    return commonAPI("POST", `${SERVER_URL}/add-head`, reqBody, reqHeader);
};

// Get All Heads
export const getAllHeadsAPI = () => {
    return commonAPI("GET", `${SERVER_URL}/get-all-heads`, "", "");
};

// Get Single Head
export const getSingleHeadAPI = (id) => {
    return commonAPI("GET", `${SERVER_URL}/get-single-head/${id}`, "", "");
};

// Update Head
export const updateHeadAPI = (id, reqBody, reqHeader) => {
    return commonAPI("PUT", `${SERVER_URL}/update-head/${id}`, reqBody, reqHeader);
};

// Delete Head
export const deleteHeadAPI = (id, reqHeader) => {
    return commonAPI("DELETE", `${SERVER_URL}/delete-head/${id}`, "", reqHeader);
};


// =================================
// EMPLOYEE APIs
// =================================

// Add Employee
export const addEmployeeAPI = (reqBody, reqHeader) => {
    return commonAPI("POST", `${SERVER_URL}/add-employee`, reqBody, reqHeader);
};

// Get All Employees
export const getAllEmployeesAPI = () => {
    return commonAPI("GET", `${SERVER_URL}/get-all-employees`, "", "");
};

// Get Single Employee
export const getSingleEmployeeAPI = (id) => {
    return commonAPI("GET", `${SERVER_URL}/get-single-employee/${id}`, "", "");
};

// Update Employee
export const updateEmployeeAPI = (id, reqBody, reqHeader) => {
    return commonAPI("PUT", `${SERVER_URL}/update-employee/${id}`, reqBody, reqHeader);
};

// Delete Employee
export const deleteEmployeeAPI = (id, reqHeader) => {
    return commonAPI("DELETE", `${SERVER_URL}/delete-employee/${id}`, "", reqHeader);
};