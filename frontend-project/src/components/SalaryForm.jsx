import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const SalaryForm = () => {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    employeeNumber: "",
    GrossSalary: "",
    TotalDeduction: "",
    month: "",
  });

  useEffect(() => {
    fetchSalaries();
    fetchEmployees();
    fetchDepartments();
  }, []);

  const fetchSalaries = async () => {
    try {
      const res = await axios.get("/api/salaries");
      setSalaries(res.data);
    } catch (error) {
      console.error("Error fetching salaries:", error);
    }
  };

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
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Auto-fill GrossSalary and TotalDeduction based on employee's department
  const handleEmployeeSelect = (e) => {
    const empNum = e.target.value;
    setFormData((prev) => ({ ...prev, employeeNumber: empNum }));

    const employee = employees.find((emp) => emp.employeeNumber === empNum);
    if (employee) {
      const dept = departments.find(
        (d) => d.DepartmentCode === employee.DepartmentCode
      );
      if (dept) {
        // Pre-defined deductions per department
        const deductions = { CW: 20000, ST: 5000, MC: 40000, ADMS: 70000 };
        const deduction = deductions[dept.DepartmentCode] || 0;
        setFormData((prev) => ({
          ...prev,
          employeeNumber: empNum,
          GrossSalary: dept.GrossSalary.toString(),
          TotalDeduction: deduction.toString(),
        }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const payload = {
        ...formData,
        GrossSalary: Number(formData.GrossSalary),
        TotalDeduction: Number(formData.TotalDeduction),
      };

      if (editingId) {
        await axios.put(`/api/salaries/${editingId}`, payload);
        setMessage({ text: "Salary record updated successfully!", type: "success" });
        setEditingId(null);
      } else {
        await axios.post("/api/salaries", payload);
        setMessage({ text: "Salary record created successfully!", type: "success" });
      }

      setFormData({ employeeNumber: "", GrossSalary: "", TotalDeduction: "", month: "" });
      fetchSalaries();
    } catch (error) {
      setMessage({
        text: error.response?.data?.message || "Error saving salary record",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (salary) => {
    setEditingId(salary._id);
    setFormData({
      employeeNumber: salary.employeeNumber,
      GrossSalary: salary.GrossSalary.toString(),
      TotalDeduction: salary.TotalDeduction.toString(),
      month: salary.month,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this salary record?")) return;
    try {
      await axios.delete(`/api/salaries/${id}`);
      setMessage({ text: "Salary record deleted successfully!", type: "success" });
      fetchSalaries();
    } catch (error) {
      setMessage({
        text: error.response?.data?.message || "Error deleting salary record",
        type: "error",
      });
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ employeeNumber: "", GrossSalary: "", TotalDeduction: "", month: "" });
  };

  const netSalary =
    formData.GrossSalary && formData.TotalDeduction
      ? Number(formData.GrossSalary) - Number(formData.TotalDeduction)
      : 0;

  // Helper to find employee name
  const getEmployeeName = (empNum) => {
    const emp = employees.find((e) => e.employeeNumber === empNum);
    return emp ? `${emp.FirstName} ${emp.LastName}` : empNum;
  };

  const inputClass =
    "w-full px-4 py-2.5 bg-slate-900/60 border border-white/15 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 text-sm";
  const labelClass = "block text-sm font-semibold text-blue-200 mb-1.5";

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-955 via-slate-900 to-emerald-950">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            Salary Management
          </h1>
          <p className="text-blue-200/60 mt-2 ml-14 text-sm">Create, retrieve, update and delete salary payments securely</p>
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
            <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={editingId ? "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" : "M12 6v6m0 0v6m0-6h6m-6 0H6"} />
            </svg>
            {editingId ? "Update Salary Record" : "Add Salary Record"}
            {editingId && (
              <button onClick={cancelEdit} className="ml-auto text-sm text-white/50 hover:text-white flex items-center gap-1 cursor-pointer">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                Cancel
              </button>
            )}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label htmlFor="employeeNumber" className={labelClass}>Employee</label>
                <select id="employeeNumber" name="employeeNumber" value={formData.employeeNumber} onChange={handleEmployeeSelect} className={inputClass} required>
                  <option value="" className="bg-slate-900 text-white">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp.employeeNumber} value={emp.employeeNumber} className="bg-slate-900 text-white">
                      {emp.employeeNumber} - {emp.FirstName} {emp.LastName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="GrossSalary" className={labelClass}>Gross Salary (RWF)</label>
                <input id="GrossSalary" type="number" name="GrossSalary" value={formData.GrossSalary} onChange={handleChange} className={inputClass} placeholder="e.g. 300000" required />
              </div>
              <div>
                <label htmlFor="TotalDeduction" className={labelClass}>Total Deduction (RWF)</label>
                <input id="TotalDeduction" type="number" name="TotalDeduction" value={formData.TotalDeduction} onChange={handleChange} className={inputClass} placeholder="e.g. 20000" required />
              </div>
              <div>
                <label htmlFor="month" className={labelClass}>Month</label>
                <select id="month" name="month" value={formData.month} onChange={handleChange} className={inputClass} required>
                  <option value="" className="bg-slate-900 text-white">Select Month</option>
                  {months.map((m) => (
                    <option key={m} value={m} className="bg-slate-900 text-white">{m}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Net Salary Preview */}
            {netSalary > 0 && (
              <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-between">
                <span className="text-emerald-300 font-medium">Net Salary:</span>
                <span className="text-emerald-400 text-xl font-bold">{netSalary.toLocaleString()} RWF</span>
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              {editingId && (
                <button type="button" onClick={cancelEdit}
                  className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white/70 font-medium rounded-xl border border-white/10 transition-all duration-200 cursor-pointer">
                  Cancel
                </button>
              )}
              <button type="submit" disabled={loading}
                className={`px-8 py-2.5 font-semibold rounded-xl shadow-lg transition-all duration-200 disabled:opacity-50 flex items-center gap-2 cursor-pointer ${
                  editingId
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white shadow-amber-500/25"
                    : "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-500/25"
                }`}>
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Saving...</>
                ) : editingId ? (
                  <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg> Update</>
                ) : (
                  <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg> Add Salary</>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Salary Table */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              Salary Records
              <span className="ml-2 px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-xs rounded-full">{salaries.length}</span>
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-white/5">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Employee</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Gross Salary</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Deduction</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Net Salary</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider">Month</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-blue-300 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {salaries.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-4 py-12 text-center text-white/40">
                      No salary records found. Add your first record above.
                    </td>
                  </tr>
                ) : (
                  salaries.map((salary) => (
                    <tr key={salary._id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3 text-white font-medium">{getEmployeeName(salary.employeeNumber)}</td>
                      <td className="px-4 py-3 text-white/80">{Number(salary.GrossSalary).toLocaleString()} RWF</td>
                      <td className="px-4 py-3 text-red-400">{Number(salary.TotalDeduction).toLocaleString()} RWF</td>
                      <td className="px-4 py-3 text-emerald-400 font-semibold">{Number(salary.NetSalary).toLocaleString()} RWF</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium">{salary.month}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => handleEdit(salary)}
                            className="p-2 hover:bg-amber-500/20 text-amber-400 rounded-lg transition-colors cursor-pointer" title="Edit">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button onClick={() => handleDelete(salary._id)}
                            className="p-2 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors cursor-pointer" title="Delete">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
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

export default SalaryForm;
