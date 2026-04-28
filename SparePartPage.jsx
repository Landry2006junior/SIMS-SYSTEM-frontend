import { useEffect, useState } from "react";
import api from "../api/api";

const initialForm = {
  name: "",
  category: "",
  Quantity: "",
  unitPrice: "",
};

const SparePartPage = () => {
  const [form, setForm] = useState(initialForm);
  const [spareParts, setSpareParts] = useState([]);
  const [message, setMessage] = useState("");

  const loadSpareParts = async () => {
    const response = await api.get("/spare-part");
    setSpareParts(response.data.data || []);
  };

  useEffect(() => {
    loadSpareParts();
  }, []);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      await api.post("/spare-part", {
        ...form,
        Quantity: Number(form.Quantity),
        unitPrice: Number(form.unitPrice),
      });
      setMessage("SparePart saved successfully");
      setForm(initialForm);
      loadSpareParts();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to save SparePart");
    }
  };

  return (
    <section>
      <h2 className="text-2xl font-bold text-brand-900">SparePart</h2>

      <form onSubmit={onSubmit} className="mt-4 grid gap-3 rounded-2xl border border-brand-100 bg-white p-4 shadow-sm md:grid-cols-2">
        <input name="name" placeholder="name of spare" value={form.name} onChange={onChange} required className="rounded-xl border border-brand-200 px-3 py-2" />
        <input name="category" placeholder="category" value={form.category} onChange={onChange} required className="rounded-xl border border-brand-200 px-3 py-2" />
        <input name="Quantity" type="number" placeholder="Quantity" value={form.Quantity} onChange={onChange} required className="rounded-xl border border-brand-200 px-3 py-2" />
        <input name="unitPrice" type="number" placeholder="unitPrice" value={form.unitPrice} onChange={onChange} required className="rounded-xl border border-brand-200 px-3 py-2" />
        <button className="rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white transition hover:bg-brand-700 md:col-span-2">Save SparePart</button>
      </form>

      {message && <p className="mt-3 text-sm text-brand-800">{message}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-100 bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-brand-50 text-brand-900">
            <tr>
              <th className="px-4 py-3 text-left">spare_id</th>
              <th className="px-4 py-3 text-left">name</th>
              <th className="px-4 py-3 text-left">category</th>
              <th className="px-4 py-3 text-left">Quantity</th>
              <th className="px-4 py-3 text-left">unitPrice</th>
              <th className="px-4 py-3 text-left">totalprice</th>
            </tr>
          </thead>
          <tbody>
            {spareParts.map((part) => (
              <tr key={part._id} className="border-t border-brand-100">
                <td className="px-4 py-3">{part.spare_id}</td>
                <td className="px-4 py-3">{part.name}</td>
                <td className="px-4 py-3">{part.category}</td>
                <td className="px-4 py-3">{part.Quantity}</td>
                <td className="px-4 py-3">{part.unitPrice}</td>
                <td className="px-4 py-3">{part.totalprice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default SparePartPage;
