import { useEffect, useState } from "react";
import api from "../api/api";

const DashboardPage = () => {
  const [summary, setSummary] = useState({
    spareParts: 0,
    totalQuantity: 0,
    stockOutRecords: 0,
    stockOutToday: 0,
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [spareRes, stockOutRes] = await Promise.all([
          api.get("/spare-part"),
          api.get("/stock-out"),
        ]);

        const spareParts = spareRes.data.data || [];
        const stockOut = stockOutRes.data.data || [];

        const today = new Date().toDateString();
        const stockOutToday = stockOut.filter(
          (item) => new Date(item.stockOutDate).toDateString() === today
        ).length;

        setSummary({
          spareParts: spareParts.length,
          totalQuantity: spareParts.reduce((acc, item) => acc + Number(item.Quantity || 0), 0),
          stockOutRecords: stockOut.length,
          stockOutToday,
        });
      } catch (_error) {
        setSummary({ spareParts: 0, totalQuantity: 0, stockOutRecords: 0, stockOutToday: 0 });
      }
    };

    loadData();
  }, []);

  const cards = [
    { title: "Spare Parts", value: summary.spareParts, tone: "bg-brand-100 text-brand-900" },
    { title: "Stored Quantity", value: summary.totalQuantity, tone: "bg-emerald-100 text-emerald-900" },
    { title: "StockOut Records", value: summary.stockOutRecords, tone: "bg-amber-100 text-amber-900" },
    { title: "StockOut Today", value: summary.stockOutToday, tone: "bg-cyan-100 text-cyan-900" },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold text-brand-900">Dashboard</h2>
      <p className="mt-1 text-sm text-brand-700">Daily overview for SmartPark stock operations.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, index) => (
          <article
            key={card.title}
            className={`animate-slideIn rounded-2xl p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-card ${card.tone}`}
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <p className="text-sm font-medium">{card.title}</p>
            <p className="mt-3 text-3xl font-bold">{card.value}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default DashboardPage;
