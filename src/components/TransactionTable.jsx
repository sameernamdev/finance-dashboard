import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import TransactionForm from "./TransactionForm";

export default function TransactionTable({ search, setSearch }) {
  const { transactions, setTransactions, role } = useContext(AppContext);

  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);

  // Filter
  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  // Save (Add + Edit)
  const handleSave = (data) => {
    if (editData) {
      setTransactions(
        transactions.map(t => t.id === data.id ? data : t)
      );
    } else {
      setTransactions([{ ...data, id: Date.now() }, ...transactions]);
    }
    setEditData(null);
  };

  return (
    <div className="section">
      <h2>📊 Transactions</h2>

      {/* Search */}
      <input
        placeholder="Search category..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <div className="tableWrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
              {role === "admin" && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan="5" className="empty">
                  No transactions found
                </td>
              </tr>
            )}

            {filtered.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>₹ {t.amount}</td>
                <td>{t.category}</td>
                <td className={t.type}>{t.type}</td>

                {role === "admin" && (
                  <td>
                    <button
                      className="editBtn"
                      onClick={() => {
                        setEditData(t);
                        setShowForm(true);
                      }}
                    >
                      Edit
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Button */}
      {role === "admin" && (
        <button
          className="btn"
          onClick={() => {
            setEditData(null);
            setShowForm(true);
          }}
        >
          + Add Transaction
        </button>
      )}

      {/* Modal Form */}
      {showForm && (
        <TransactionForm
          onSave={handleSave}
          editData={editData}
          onClose={() => {
            setShowForm(false);
            setEditData(null);
          }}
        />
      )}
    </div>
  );
}