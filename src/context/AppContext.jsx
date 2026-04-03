import React, { createContext, useState, useEffect } from "react";
import { initialData } from "../data/transactions";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : initialData;
  });

  const [theme, setTheme] = useState(
  localStorage.getItem("theme") || "light"
   );
  const [role, setRole] = useState("viewer");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
  document.body.className = theme;
  localStorage.setItem("theme", theme);
}, [theme]);

  return (
    <AppContext.Provider value={{ transactions, setTransactions, role, setRole,theme,setTheme }}>
      {children}
    </AppContext.Provider>
  );
};