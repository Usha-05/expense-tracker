import React, { useState } from "react";

export default function TransactionList({ transactions, onDelete, setFilters }) {
  const [categoryFilter, setCategoryFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const apply = () => {
    setFilters(prev => ({ ...prev, category: categoryFilter, type: typeFilter }));
  };

  const reset = () => {
    setCategoryFilter(""); setTypeFilter(""); setFilters({ start: "", end: "", category: "", type: "" });
  };

  return (
    <div className="card">
      <h3>Transactions</h3>
      <div style={{display:"flex",gap:8}}>
        <input placeholder="Category" value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)} />
        <select value={typeFilter} onChange={e=>setTypeFilter(e.target.value)}>
          <option value="">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <button onClick={apply}>Filter</button>
        <button onClick={reset}>Reset</button>
      </div>

      <ul>
        {transactions.map(tx => (
          <li key={tx._id} className={tx.type}>
            <div>
              <strong>{tx.category}</strong> — {tx.note} <small>({new Date(tx.date).toLocaleDateString()})</small>
            </div>
            <div>
              <span>{formatCurrency(tx.amount)}</span>
              <button onClick={()=>onDelete(tx._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function formatCurrency(amount){
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
}
