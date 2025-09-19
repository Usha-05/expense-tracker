import React, { useMemo } from "react";
import { Pie, Bar } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function ChartPanel({ transactions }) {
  const expenseByCategory = useMemo(() => {
    const map = {};
    transactions.filter(t=>t.type==="expense").forEach(t => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
    return map;
  }, [transactions]);

  const pieData = {
    labels: Object.keys(expenseByCategory),
    datasets: [{ data: Object.values(expenseByCategory), label: "Expenses by Category" }]
  };

  const barData = useMemo(() => {
    const months = [];
    const totals = [];
    for(let i=5;i>=0;i--){
      const d = new Date();
      d.setMonth(d.getMonth()-i);
      const key = d.toLocaleString('default', { month: 'short', year: 'numeric' });
      months.push(key);
      totals.push(0);
    }
    transactions.filter(t=>t.type==="expense").forEach(t=>{
      const d = new Date(t.date);
      const key = d.toLocaleString('default', { month: 'short', year: 'numeric' });
      const idx = months.indexOf(key);
      if(idx>=0) totals[idx]+=t.amount;
    });
    return { labels: months, datasets: [{ label: "Expenses", data: totals }]};
  }, [transactions]);

  return (
    <div className="card charts">
      <div style={{width: "45%"}}>
        <h4>Expense by Category</h4>
        <Pie data={pieData} />
      </div>
      <div style={{width: "45%"}}>
        <h4>Last 6 months</h4>
        <Bar data={barData} />
      </div>
    </div>
  );
}
