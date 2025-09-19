import React, { useState } from "react";

const categories = ["Salary","Food","Transport","Shopping","Bills","Entertainment","Other"];

export default function AddTransaction({ onAdd }) {
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));

  const submit = (e) => {
    e.preventDefault();
    if (!amount) return alert("Enter amount");
    onAdd({ type, amount: Number(amount), category, note, date });
    setAmount(""); setNote("");
  };

  return (
    <form className="card" onSubmit={submit}>
      <div>
        <label>Type</label>
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>
      <div>
        <label>Amount</label>
        <input value={amount} onChange={e => setAmount(e.target.value)} placeholder="0" />
      </div>
      <div>
        <label>Category</label>
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label>Date</label>
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
      </div>
      <div>
        <label>Note</label>
        <input value={note} onChange={e => setNote(e.target.value)} />
      </div>
      <button type="submit">Add Transaction</button>
    </form>
  );
}
