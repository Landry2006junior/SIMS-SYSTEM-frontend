import { useEffect, useState } from "react";
import api from "../api/api";

const emptyForm = {
  spare_id: "",
  stockOutQuantity: "",
  stockOutUnitPrice: "",
  stockOutDate: "",
};

const StockOutPage = () => {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");
  const [spareParts, setSpareParts] = useState([]);
  const [records, setRecords] = useState([]);
  const [message, setMessage] = useState("");

  const loadSpareParts = async () => {
    const response = await api.get("/spare-part");
    setSpareParts(response.data.data || []);
  };

  const loadRecords = async () => {
    const response = await api.get("/stock-out");
    setRecords(response.data.data || []);
  };

  useEffect(() => {
    loadSpareParts();
    loadRecords();
  }, []);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId("");
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      ...form,
      stockOutQuantity: Number(form.stockOutQuantity),
      stockOutUnitPrice: Number(form.stockOutUnitPrice),
    };

    try {
      if (editingId) {
        await api.put(`/stock-out/${editingId}`, payload);
        setMessage("StockOut updated successfully");
      } else {
        await api.post("/stock-out", payload);
        setMessage("StockOut saved successfully");
      }
      resetForm();
      loadRecords();
      loadSpareParts();
    } catch (error) {
      setMessage(error.response?.data?.message || "StockOut action failed");
    }
  };

  const onEdit = (row) => {
    setEditingId(row._id);
    setForm({
      spare_id: row.spare_id?._id || "",
      stockOutQuantity: row.stockOutQuantity,
      stockOutUnitPrice: row.stockOutUnitPrice,
      stockOutDate: row.stockOutDate ? new Date(row.stockOutDate).toISOString().slice(0, 10) : "",
    });
  };

  const onDelete = async (id) => {
    try {
      await api.delete(`/stock-out/${id}`);
      setMessage("StockOut deleted successfully");
      loadRecords();
      loadSpareParts();
    } catch (error) {
      setMessage(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <section>
      <h2 className="text-2xl font-bold text-brand-900">StockOut</h2>

      <form onSubmit={onSubmit} className="mt-4 grid gap-3 rounded-2xl border border-brand-100 bg-white p-4 shadow-sm md:grid-cols-2">
        <select name="spare_id" value={form.spare_id} onChange={onChange} required className="rounded-xl border border-brand-200 px-3 py-2">
          <option value="">Select SparePart</option>
          {spareParts.map((part) => (
            <option key={part._id} value={part._id}>
              {part.name} (Remaining {part.Quantity})
            </option>
          ))}
        </select>
        <input name="stockOutQuantity" type="number" placeholder="stockOutQuantity" value={form.stockOutQuantity} onChange={onChange} required className="rounded-xl border border-brand-200 px-3 py-2" />
        <input name="stockOutUnitPrice" type="number" placeholder="stockOutUnitPrice" value={form.stockOutUnitPrice} onChange={onChange} required className="rounded-xl border border-brand-200 px-3 py-2" />
        <input name="stockOutDate" type="date" value={form.stockOutDate} onChange={onChange} className="rounded-xl border border-brand-200 px-3 py-2" />

        <div className="flex gap-2 md:col-span-2">
          <button className="flex-1 rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white transition hover:bg-brand-700">
            {editingId ? "Update StockOut" : "Save StockOut"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="rounded-xl border border-brand-200 px-4 py-2 text-brand-800 transition hover:bg-brand-50">
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      {message && <p className="mt-3 text-sm text-brand-800">{message}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-100 bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-brand-50 text-brand-900">
            <tr>
              <th className="px-4 py-3 text-left">SparePart</th>
              <th className="px-4 py-3 text-left">stockOutQuantity</th>
              <th className="px-4 py-3 text-left">stockOutUnitPrice</th>
              <th className="px-4 py-3 text-left">stockOutTotalPrice</th>
              <th className="px-4 py-3 text-left">stockOutDate</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((row) => (
              <tr key={row._id} className="border-t border-brand-100">
                <td className="px-4 py-3">{row.spare_id?.name}</td>
                <td className="px-4 py-3">{row.stockOutQuantity}</td>
                <td className="px-4 py-3">{row.stockOutUnitPrice}</td>
                <td className="px-4 py-3">{row.stockOutTotalPrice}</td>
                <td className="px-4 py-3">{new Date(row.stockOutDate).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => onEdit(row)} className="rounded-lg bg-amber-100 px-3 py-1 text-amber-800 transition hover:bg-amber-200">Edit</button>
                    <button onClick={() => onDelete(row._id)} className="rounded-lg bg-red-100 px-3 py-1 text-red-700 transition hover:bg-red-200">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default StockOutPage;
