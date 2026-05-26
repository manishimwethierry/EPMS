import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const Reports = () => {
  const [report, setReport] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [loading, setLoading] = useState(false);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const fetchReport = async (month) => {
    setLoading(true);
    try {
      const url = month
        ? `/api/reports/monthly-payroll?month=${month}`
        : "/api/reports/monthly-payroll";
      const res = await axios.get(url);
      setReport(res.data);
    } catch (error) {
      console.error("Error fetching report:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport(selectedMonth);
  }, [selectedMonth]);

  const handlePrint = () => {
    window.print();
  };

  const totalNetSalary = report.reduce((sum, r) => sum + r.NetSalary, 0);
  const totalGross = report.reduce((sum, r) => sum + r.GrossSalary, 0);
  const totalDeduction = report.reduce((sum, r) => sum + r.TotalDeduction, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-955 via-slate-900 to-amber-950">
      <div className="print:hidden">
        <Navbar />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8 print:mb-4">
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-3 print:text-black">
            <div className="w-11 h-11 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/25 print:hidden">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            Monthly Payroll Report
          </h1>
          <p className="text-blue-200/60 mt-2 ml-14 text-sm print:text-gray-600">SmartPark Employee Payroll — Rubavu District, Rwanda</p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-4 mb-6 print:hidden">
          <div className="flex items-center gap-3">
            <label className="text-sm font-semibold text-blue-200">Filter by Month:</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-4 py-2.5 bg-slate-900/60 border border-white/15 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 text-sm"
            >
              <option value="" className="bg-slate-900 text-white">All Months</option>
              {months.map((m) => (
                <option key={m} value={m} className="bg-slate-900 text-white">{m}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handlePrint}
            className="ml-auto px-6 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-bold rounded-xl shadow-lg shadow-amber-500/20 transition-all duration-200 flex items-center gap-2 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print Report
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 print:grid-cols-3 print:gap-2">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 print:bg-gray-50 print:border-gray-300">
            <p className="text-white/50 text-sm mb-1 print:text-gray-500">Total Gross Salary</p>
            <p className="text-2xl font-bold text-white print:text-black">{totalGross.toLocaleString()} <span className="text-sm font-normal text-white/50 print:text-gray-500">RWF</span></p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 print:bg-gray-50 print:border-gray-300">
            <p className="text-white/50 text-sm mb-1 print:text-gray-500">Total Deductions</p>
            <p className="text-2xl font-bold text-red-400 print:text-red-600">{totalDeduction.toLocaleString()} <span className="text-sm font-normal text-white/50 print:text-gray-500">RWF</span></p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 print:bg-gray-50 print:border-gray-300">
            <p className="text-white/50 text-sm mb-1 print:text-gray-500">Total Net Salary</p>
            <p className="text-2xl font-bold text-emerald-400 print:text-emerald-600">{totalNetSalary.toLocaleString()} <span className="text-sm font-normal text-white/50 print:text-gray-500">RWF</span></p>
          </div>
        </div>

        {/* Report Table */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl overflow-hidden print:bg-white print:border-gray-300 print:shadow-none">
          <div className="p-6 border-b border-white/10 print:border-gray-300">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2 print:text-black">
              <svg className="w-5 h-5 text-amber-400 print:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Payroll Details {selectedMonth && `— ${selectedMonth}`}
              <span className="ml-2 px-2 py-0.5 bg-amber-500/20 text-amber-300 text-xs rounded-full print:bg-amber-100 print:text-amber-700">{report.length} records</span>
            </h2>
          </div>

          {loading ? (
            <div className="p-12 text-center">
              <div className="w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-white/50">Loading report...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-white/5 print:bg-gray-100">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider print:text-gray-700">#</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider print:text-gray-700">First Name</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider print:text-gray-700">Last Name</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider print:text-gray-700">Position</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider print:text-gray-700">Department</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-blue-300 uppercase tracking-wider print:text-gray-700">Month</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-blue-300 uppercase tracking-wider print:text-gray-700">Net Salary (RWF)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 print:divide-gray-200">
                  {report.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="px-4 py-12 text-center text-white/40 print:text-gray-400">
                        No payroll records found for the selected period.
                      </td>
                    </tr>
                  ) : (
                    report.map((row, index) => (
                      <tr key={index} className="hover:bg-white/5 transition-colors print:hover:bg-transparent">
                        <td className="px-4 py-3 text-white/50 print:text-gray-500">{index + 1}</td>
                        <td className="px-4 py-3 text-white font-medium print:text-black">{row.FirstName}</td>
                        <td className="px-4 py-3 text-white font-medium print:text-black">{row.LastName}</td>
                        <td className="px-4 py-3 text-white/80 print:text-gray-700">{row.Position}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-medium print:bg-indigo-100 print:text-indigo-700">{row.Department}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium print:bg-blue-100 print:text-blue-700">{row.month}</span>
                        </td>
                        <td className="px-4 py-3 text-right text-emerald-400 font-semibold print:text-emerald-600">{Number(row.NetSalary).toLocaleString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
                {report.length > 0 && (
                  <tfoot>
                    <tr className="bg-white/5 border-t-2 border-white/20 print:bg-gray-50 print:border-gray-400">
                      <td colSpan="6" className="px-4 py-3 text-right text-white font-bold print:text-black">TOTAL:</td>
                      <td className="px-4 py-3 text-right text-emerald-400 font-bold text-lg print:text-emerald-600">{totalNetSalary.toLocaleString()} RWF</td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
