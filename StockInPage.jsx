import { useEffect, useState } from "react";
import api from "../api/api";

const initialForm = {
  spare_id: "",
  stockInQuantity: "",
  stockInDate: "",
};

const StockInPage = () => {
  const [form, setForm] = useState(initialForm);
  const [spareParts, setSpareParts] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadSpare = async () => {
      const response = await api.get("/spare-part");
      setSpareParts(response.data.data || []);
    };

    loadSpare();
  }, []);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    try {
      await api.post("/stock-in", {
        ...form,
        stockInQuantity: Number(form.stockInQuantity),
      });
      setMessage("StockIn saved successfully");
      setForm(initialForm);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to save StockIn");
    }
  };

  return (
    <section>
      <h2 className="text-2xl font-bold text-brand-900">StockIn</h2>

      <form onSubmit={onSubmit} className="mt-4 grid gap-3 rounded-2xl border border-brand-100 bg-white p-4 shadow-sm md:grid-cols-2">
        <select name="spare_id" value={form.spare_id} onChange={onChange} required className="rounded-xl border border-brand-200 px-3 py-2">
          <option value="">Select SparePart</option>
          {spareParts.map((part) => (
            <option key={part._id} value={part._id}>
              {part.name} ({part.spare_id})
            </option>
          ))}
        </select>
        <input name="stockInQuantity" type="number" placeholder="stockInQuantity" value={form.stockInQuantity} onChange={onChange} required className="rounded-xl border border-brand-200 px-3 py-2" />
        <input name="stockInDate" type="date" value={form.stockInDate} onChange={onChange} className="rounded-xl border border-brand-200 px-3 py-2 md:col-span-2" />
        <button className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white transition hover:bg-brand-700 md:col-span-2">Save StockIn</button>
      </form>

      {message && <p className="mt-3 text-sm text-brand-800">{message}</p>}
    </section>
  );
};

export default StockInPage;
