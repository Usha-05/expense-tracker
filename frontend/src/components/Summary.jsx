import React from "react";

export default function Summary({ transactions }) {
  const income = transactions.filter(t=>t.type==="income").reduce((s,t)=>s+t.amount,0);
  const expense = transactions.filter(t=>t.type==="expense").reduce((s,t)=>s+t.amount,0);
  const balance = income - expense;

  return (
    <div className="summary card">
      <div>
        <h4>Income</h4>
        <p>{formatCurrency(income)}</p>
      </div>
      <div>
        <h4>Expense</h4>
        <p>{formatCurrency(expense)}</p>
      </div>
      <div>
        <h4>Balance</h4>
        <p>{formatCurrency(balance)}</p>
      </div>
    </div>
  );
}

function formatCurrency(amount){
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
}
