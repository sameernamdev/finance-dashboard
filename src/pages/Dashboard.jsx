import React, { useContext, useMemo, useState } from "react";
import { AppContext } from "../context/AppContext";
import Card from "../components/Card";
import TransactionTable from "../components/TransactionTable";
import RoleSwitcher from "../components/RoleSwitcher";
import Insights from "../components/Insights";
import Charts from "../components/Charts";
import ThemeToggle from "../components/ThemeToggle";

export default function Dashboard() {
  const { transactions } = useContext(AppContext);
  const [search, setSearch] = useState("");

  const income = useMemo(() =>
    transactions.filter(t => t.type === "income")
      .reduce((a, b) => a + b.amount, 0), [transactions]);

  const expense = useMemo(() =>
    transactions.filter(t => t.type === "expense")
      .reduce((a, b) => a + b.amount, 0), [transactions]);

  const balance = income - expense;

  return (
    <div className="container">
      <div className="header">
        <h1>💰 Finance Dashboard</h1>
        <div className="header-right">
         <ThemeToggle />
         <RoleSwitcher />
        </div>
      </div>

      <div className="cards">
        <Card title="Balance" value={balance} />
        <Card title="Income" value={income} />
        <Card title="Expense" value={expense} />
      </div>
        <Charts/>
      <TransactionTable search={search} setSearch={setSearch} />

      <Insights />
    </div>
  );
}