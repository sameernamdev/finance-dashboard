import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Insights() {
  const { transactions } = useContext(AppContext);

  const highest = transactions
    .filter(t => t.type === "expense")
    .sort((a, b) => b.amount - a.amount)[0];

  return (
    <div className="section">
      <h2>💡 Insights</h2>
      <p>
        Highest Expense: {highest ? `${highest.category} (₹${highest.amount})` : "N/A"}
      </p>
      <p>Total Transactions: {transactions.length}</p>
    </div>
  );
}