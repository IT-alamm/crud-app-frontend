import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { api } from "../axios/axiosInstance";
import { useNavigate, useParams } from "react-router-dom";

const EditEmp = () => {
  const { id } = useParams(); // /employees/edit/:id
  const navigate = useNavigate();

  const [form, setForm] = useState({
    empId: "",
    username: "",
    email: "",
    age: "",
    dateOfJoining: "",
    designation: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  // 🔹 Get single employee by id
  const getEmployee = async () => {
    try {
      setIsLoading(true);
      const res = await api.get(`/employees/${id}`);

      const emp = res.data;

      setForm({
        empId: emp.empId || "",
        username: emp.username || "",
        email: emp.email || "",
        age: emp.age || "",
        // if date is like "2025-11-21T00:00:00Z" then slice:
        dateOfJoining: emp.dateOfJoining ? emp.dateOfJoining.slice(0, 10) : "",
        designation: emp.designation || "",
      });
    } catch (error) {
      console.error("Error fetching employee:", error);
      alert("Error loading employee details");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getEmployee();
  }, [id]);

  // 🔹 Handle change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 🔹 Update employee
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      await api.put(`/employees/${id}`, form);
      alert("Employee updated successfully ✅");
      navigate("/all-emp"); 
    } catch (error) {
      console.error("Error updating employee:", error);
      alert("Error updating employee ❌");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="flex justify-center p-8">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-lg p-8 w-full max-w-2xl"
        >
          <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
            Edit Employee
          </h2>

          {isLoading && (
            <p className="text-center text-gray-500 mb-4">Loading...</p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Employee ID */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Employee ID
              </label>
              <input
                type="text"
                name="empId"
                value={form.empId}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="EMP001"
              />
            </div>

            {/* Username */}
            <div>
              <label className="block text-sm font-medium mb-1">Username</label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="John Doe"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="john@mail.com"
              />
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-medium mb-1">Age</label>
              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="25"
              />
            </div>

            {/* Date of Joining */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Date of Joining
              </label>
              <input
                type="date"
                name="dateOfJoining"
                value={form.dateOfJoining}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>

            {/* Designation */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Designation
              </label>
              <input
                type="text"
                name="designation"
                value={form.designation}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="Software Engineer"
              />
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded font-semibold disabled:opacity-60"
            >
              Update Employee
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 border border-gray-400 text-gray-700 p-3 rounded font-semibold hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEmp;
