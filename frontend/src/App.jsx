import React, { useEffect, useState } from "react";
import API from "./api";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import Summary from "./components/Summary";
import ChartPanel from "./components/ChartPanel";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState({ start: "", end: "", category: "", type: "" });

  const fetchTx = async () => {
    const params = {};
    if (filters.start) params.start = filters.start;
    if (filters.end) params.end = filters.end;
    if (filters.category) params.category = filters.category;
    if (filters.type) params.type = filters.type;
    const res = await API.get("/transactions", { params });
    setTransactions(res.data);
  };

  useEffect(() => {
    fetchTx();
  }, [filters]);

  const addTx = async (tx) => {
    await API.post("/transactions", tx);
    fetchTx();
  };

  const deleteTx = async (id) => {
    await API.delete(`/transactions/${id}`);
    fetchTx();
  };

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <AddTransaction onAdd={addTx} />
      <Summary transactions={transactions} />
      <ChartPanel transactions={transactions} />
      <TransactionList transactions={transactions} onDelete={deleteTx} setFilters={setFilters} />
    </div>
  );
}
