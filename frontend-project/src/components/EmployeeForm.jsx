import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const EmployeeForm = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    employeeNumber: "",
    FirstName: "",
    LastName: "",
    Position: "",
    Address: "",
    Telephone: "",
    Gender: "",
    hiredDate: "",
    DepartmentCode: "",
  });

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("/api/employees");
      setEmployees(res.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  const fetchDepartments = async () => {
    try {
      const res = await axios.get("/api/departments");
      setDepartments(res.data);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      await axios.post("/api/employees", formData);
      setMessage({ text: "Employee added successfully!", type: "success" });
      setFormData({
        employeeNumber: "",
        FirstName: "",
        LastName: "",
        Position: "",
        Address: "",
        Telephone: "",
        Gender: "",
        hiredDate: "",
        DepartmentCode: "",
      });
      fetchEmployees();
    } catch (error) {
      setMessage({
        text: error.response?.data?.message || "Error adding employee",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 bg-slate-900/60 border border-white/15 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 text-sm";
  const labelClass = "block text-sm font-semibold text-blue-200 mb-1.5";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            Employee Management
          </h1>
          <p className="text-blue-200/60 mt-2 ml-14 text-sm">Register and manage employee data with premium controls</p>
        </div>

        {/* Message */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-xl border flex items-center gap-3 shadow-lg ${
            message.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-red-500/10 border-red-500/30 text-red-300"
          }`}>
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {message.type === "success" ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              )}
            </svg>
            {message.text}
          </div>
        )}

        {/* Form Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-8 shadow-2xl">
          <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2 border-b border-white/5 pb-4">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            Add New Employee
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label htmlFor="employeeNumber" className={labelClass}>Employee Number</label>
                <input id="employeeNumber" name="employeeNumber" value={formData.employeeNumber} onChange={handleChange} className={inputClass} placeholder="e.g. EMP001" required />
              </div>
              <div>
                <label htmlFor="FirstName" className={labelClass}>First Name</label>
                <input id="FirstName" name="FirstName" value={formData.FirstName} onChange={handleChange} className={inputClass} placeholder="Enter first name" required />
              </div>
              <div>
                <label htmlFor="LastName" className={labelClass}>Last Name</label>
                <input id="LastName" name="LastName" value={formData.LastName} onChange={handleChange} className={inputClass} placeholder="Enter last name" required />
              </div>
              <div>
                <label htmlFor="Position" className={labelClass}>Position</label>
                <input id="Position" name="Position" value={formData.Position} onChange={handleChange} className={inputClass} placeholder="e.g. Manager" required />
              </div>
              <div>
                <label htmlFor="Address" className={labelClass}>Address</label>
                <input id="Address" name="Address" value={formData.Address} onChange={handleChange} className={inputClass} placeholder="Enter address" required />
              </div>
              <div>
                <label htmlFor="Telephone" className={labelClass}>Telephone</label>
                <input id="Telephone" name="Telephone" value={formData.Telephone} onChange={handleChange} className={inputClass} placeholder="e.g. 0788000000" required />
              </div>
              <div>
                <label htmlFor="Gender" className={labelClass}>Gender</label>
                <select id="Gender" name="Gender" value={formData.Gender} onChange={handleChange} className={inputClass} required>
                  <option value="" className="bg-slate-900 text-white">Select Gender</option>
                  <option value="Male" className="bg-slate-900 text-white">Male</option>
                  <option value="Female" className="bg-slate-900 text-white">Female</option>
                </select>
              </div>
              <div>
                <label htmlFor="hiredDate" className={labelClass}>Hired Date</label>
                <input id="hiredDate" type="date" name="hiredDate" value={formData.hiredDate} onChange={handleChange} className={inputClass} required />
              </div>
              <div>
                <label htmlFor="DepartmentCode" className={labelClass}>Department</label>
                <select id="DepartmentCode" name="DepartmentCode" value={formData.DepartmentCode} onChange={handleChange} className={inputClass} required>
                  <option value="" className="bg-slate-900 text-white">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept.DepartmentCode} value={dept.DepartmentCode} className="bg-slate-900 text-white">
                      {dept.DepartmentCode} - {dept.DepartmentName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-8 flex justify-end">
              <button type="submit" disabled={loading}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 transition-all duration-200 disabled:opacity-50 flex items-center gap-2 cursor-pointer">
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Saving...</>
                ) : (
                  <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg> Register Employee</>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Employee Table */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              Employee List
              <span className="ml-2 px-2 py-0.5 bg-blue-500/20 text-blue-300 text-xs rounded-full">{employees.length}</span>
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-white/5">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Emp#</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">First Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Last Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Position</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Telephone</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Gender</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Dept</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Hired Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="px-4 py-12 text-center text-white/40">
                      No employees found. Add your first employee above.
                    </td>
                  </tr>
                ) : (
                  employees.map((emp) => (
                    <tr key={emp.employeeNumber} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3 text-white font-mono text-xs">{emp.employeeNumber}</td>
                      <td className="px-4 py-3 text-white">{emp.FirstName}</td>
                      <td className="px-4 py-3 text-white">{emp.LastName}</td>
                      <td className="px-4 py-3 text-white/80">{emp.Position}</td>
                      <td className="px-4 py-3 text-white/80">{emp.Telephone}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          emp.Gender === "Male" ? "bg-blue-500/20 text-blue-300" : "bg-pink-500/20 text-pink-300"
                        }`}>{emp.Gender}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-medium">{emp.DepartmentCode}</span>
                      </td>
                      <td className="px-4 py-3 text-white/60 text-xs">{new Date(emp.hiredDate).toLocaleDateString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;
