import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const DepartmentForm = () => {
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    DepartmentCode: "",
    DepartmentName: "",
    GrossSalary: "",
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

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
      await axios.post("/api/departments", {
        ...formData,
        GrossSalary: Number(formData.GrossSalary),
      });
      setMessage({ text: "Department added successfully!", type: "success" });
      setFormData({ DepartmentCode: "", DepartmentName: "", GrossSalary: "" });
      fetchDepartments();
    } catch (error) {
      setMessage({
        text: error.response?.data?.message || "Error adding department",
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
    <div className="min-h-screen bg-gradient-to-br from-slate-955 via-slate-900 to-indigo-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            Department Management
          </h1>
          <p className="text-blue-200/60 mt-2 ml-14 text-sm">Manage company departments and their base salary structures</p>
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
            <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add New Department
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="DepartmentCode" className={labelClass}>Department Code</label>
                <input id="DepartmentCode" name="DepartmentCode" value={formData.DepartmentCode} onChange={handleChange} className={inputClass} placeholder="e.g. HR" required />
              </div>
              <div>
                <label htmlFor="DepartmentName" className={labelClass}>Department Name</label>
                <input id="DepartmentName" name="DepartmentName" value={formData.DepartmentName} onChange={handleChange} className={inputClass} placeholder="e.g. Human Resources" required />
              </div>
              <div>
                <label htmlFor="GrossSalary" className={labelClass}>Gross Salary (RWF)</label>
                <input id="GrossSalary" type="number" name="GrossSalary" value={formData.GrossSalary} onChange={handleChange} className={inputClass} placeholder="e.g. 300000" required />
              </div>
            </div>
            <div className="mt-8 flex justify-end">
              <button type="submit" disabled={loading}
                className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 transition-all duration-200 disabled:opacity-50 flex items-center gap-2 cursor-pointer">
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Saving...</>
                ) : (
                  <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg> Create Department</>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Department Table */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              Department List
              <span className="ml-2 px-2 py-0.5 bg-indigo-500/20 text-indigo-300 text-xs rounded-full">{departments.length}</span>
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-white/5">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Code</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Department Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Gross Salary (RWF)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {departments.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="px-6 py-12 text-center text-white/40">
                      No departments found. Add your first department above.
                    </td>
                  </tr>
                ) : (
                  departments.map((dept) => (
                    <tr key={dept.DepartmentCode} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-lg text-xs font-bold">{dept.DepartmentCode}</span>
                      </td>
                      <td className="px-6 py-4 text-white font-medium">{dept.DepartmentName}</td>
                      <td className="px-6 py-4 text-emerald-400 font-semibold">{Number(dept.GrossSalary).toLocaleString()} RWF</td>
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

export default DepartmentForm;
