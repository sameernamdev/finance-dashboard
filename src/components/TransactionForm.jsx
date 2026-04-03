import { useState, useEffect } from "react";

export default function TransactionForm({ onSave, editData, onClose }) {
  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, amount: Number(form.amount) });
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>{editData ? "Edit Transaction" : "Add Transaction"}</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="date"
            placeholder="Date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            required

          />

          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
          />

          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
            {/* &nbsp;  */}
          <button className="btn">Save</button>
        </form>

        <button className="close" onClick={onClose}>X</button>
      </div>
    </div>
  );
}