import { useState } from "react";
import api from "../api/api";

const ReportsPage = () => {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [dailyStatus, setDailyStatus] = useState([]);
  const [dailyStockOut, setDailyStockOut] = useState([]);
  const [message, setMessage] = useState("");

  const loadReports = async () => {
    try {
      const [statusRes, stockOutRes] = await Promise.all([
        api.get(`/stock-out/reports/daily-stock-status?date=${date}`),
        api.get(`/stock-out/reports/daily-stockout-report?date=${date}`),
      ]);

      setDailyStatus(statusRes.data.data || []);
      setDailyStockOut(stockOutRes.data.data || []);
      setMessage("Reports loaded successfully");
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load reports");
    }
  };

  return (
    <section>
      <h2 className="text-2xl font-bold text-brand-900">Reports</h2>

      <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-brand-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="rounded-xl border border-brand-200 px-3 py-2"
        />
        <button
          onClick={loadReports}
          className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white transition hover:bg-brand-700"
        >
          Generate Daily Reports
        </button>
      </div>

      {message && <p className="mt-3 text-sm text-brand-800">{message}</p>}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="overflow-x-auto rounded-2xl border border-brand-100 bg-white">
          <h3 className="border-b border-brand-100 px-4 py-3 text-lg font-semibold text-brand-900">Daily Stock Status</h3>
          <table className="min-w-full text-sm">
            <thead className="bg-brand-50 text-brand-900">
              <tr>
                <th className="px-4 py-3 text-left">Spare Name</th>
                <th className="px-4 py-3 text-left">Stored Quantity</th>
                <th className="px-4 py-3 text-left">StockOut Quantity</th>
                <th className="px-4 py-3 text-left">Remaining Quantity</th>
              </tr>
            </thead>
            <tbody>
              {dailyStatus.map((row, index) => (
                <tr key={`${row.spareName}-${index}`} className="border-t border-brand-100">
                  <td className="px-4 py-3">{row.spareName}</td>
                  <td className="px-4 py-3">{row.storedQuantity}</td>
                  <td className="px-4 py-3">{row.stockOutQuantity}</td>
                  <td className="px-4 py-3">{row.remainingQuantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-brand-100 bg-white">
          <h3 className="border-b border-brand-100 px-4 py-3 text-lg font-semibold text-brand-900">Daily StockOut Report</h3>
          <table className="min-w-full text-sm">
            <thead className="bg-brand-50 text-brand-900">
              <tr>
                <th className="px-4 py-3 text-left">Spare Name</th>
                <th className="px-4 py-3 text-left">Quantity</th>
                <th className="px-4 py-3 text-left">UnitPrice</th>
                <th className="px-4 py-3 text-left">TotalPrice</th>
              </tr>
            </thead>
            <tbody>
              {dailyStockOut.map((row) => (
                <tr key={row._id} className="border-t border-brand-100">
                  <td className="px-4 py-3">{row.spare_id?.name}</td>
                  <td className="px-4 py-3">{row.stockOutQuantity}</td>
                  <td className="px-4 py-3">{row.stockOutUnitPrice}</td>
                  <td className="px-4 py-3">{row.stockOutTotalPrice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ReportsPage;
