import React, { useState, useEffect } from "react";
import {
  addEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee,
} from "./Services/Allapi";

function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");
  const [joinDate, setJoinDate] = useState("");

  const [employees, setEmployees] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");

  const fetchEmployees = async () => {
    const response = await getEmployees();
    setEmployees(response.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const formatDate = (date) => {
    if (!date) return "";
    return String(date).slice(0, 10);
  };

  const clearForm = () => {
    setName("");
    setEmail("");
    setDepartment("");
    setSalary("");
    setJoinDate("");
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const employeeData = {
      name,
      email,
      department,
      salary,
      joinDate,
    };

    if (editId) {
      await updateEmployee(editId, employeeData);
      alert("Employee Updated");
    } else {
      await addEmployee(employeeData);
      alert("Employee Added");
    }

    clearForm();
    fetchEmployees();
  };

  const handleEdit = (employee) => {
    setName(employee.name);
    setEmail(employee.email);
    setDepartment(employee.department);
    setSalary(employee.salary);
    setJoinDate(formatDate(employee.joinDate));
    setEditId(employee._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await deleteEmployee(id);
      alert("Employee Deleted");
      fetchEmployees();
    }
  };

  const filteredEmployees = employees
    .filter((employee) =>
      employee.name.toLowerCase().includes(search.toLowerCase()),
    )
    .filter(
      (employee) =>
        selectedDepartment === "all" ||
        employee.department === selectedDepartment,
    );

  const departments = [
    ...new Set(employees.map((employee) => employee.department)),
  ];

  return (
    <div className="p-15 mx-10">
      <h1 className="text-2xl font-bold text-center mb-5">
        Employee Management
      </h1>

      <h3 className="font-bold text-lg mb-3">
        Total Employees:{" "}
        <span className="text-blue-700">{employees.length}</span>
      </h3>

      <form onSubmit={handleSubmit} className="border p-4 mb-5">
        <h2 className="text-xl font-semibold mb-3">
          {editId ? "Edit Employee" : "Add Employee"}
        </h2>

        <input
          className="border p-2 m-2"
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="border p-2 m-2"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="border p-2 m-2"
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />

        <input
          className="border p-2 m-2"
          type="text"
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          required
        />

        <input
          className="border p-2 m-2"
          type="date"
          value={joinDate}
          onChange={(e) => setJoinDate(e.target.value)}
          required
        />

        <button className="bg-blue-500 rounded-xl text-white p-2 m-2">
          {editId ? "Update" : "Add"}
        </button>

        {editId && (
          <button
            type="button"
            className="bg-gray-500 text-white p-2"
            onClick={clearForm}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="mb-4">
        <input
          className="border p-2 mr-3"
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2"
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
        >
          <option value="all">All Departments</option>

          {departments.map((item  ) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <table className="border-collapse border w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Department</th>
            <th className="border p-2">Salary</th>
            <th className="border p-2">Join Date</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.map((employee) => (
            <tr key={employee._id}>
              <td className="border p-2">{employee.name}</td>
              <td className="border p-2">{employee.email}</td>
              <td className="border p-2">{employee.department}</td>
              <td className="border p-2">{employee.salary}</td>
              <td className="border p-2">{formatDate(employee.joinDate)}</td>
              <td className="border p-2">
                <button
                  onClick={() => handleEdit(employee)}
                  className="bg-yellow-500 text-white px-3 py-1 mr-2"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(employee._id)}
                  className="bg-red-500 text-white px-3 py-1"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {filteredEmployees.length === 0 && (
            <tr>
              <td colSpan="6" className="border p-3 text-center">
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Home;
