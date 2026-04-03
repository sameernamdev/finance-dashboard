import { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";
import {
    LineChart, Line, XAxis, YAxis, Tooltip,
    ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";

export default function Charts() {
    const { transactions } = useContext(AppContext);

    const timeData = useMemo(() => {
        const map = {};
        transactions.forEach(t => {
            map[t.date] = (map[t.date] || 0) + (t.type === "income" ? t.amount : -t.amount);
        });
        return Object.keys(map).map(d => ({ date: d, amount: map[d] }));
    }, [transactions]);

    const categoryData = useMemo(() => {
    const categories = ["Food", "Shopping", "Misc"];

    return categories.map(cat => {
        const total = transactions
            .filter(t => t.type === "expense" && t.category === cat)
            .reduce((sum, t) => sum + t.amount, 0);

        return {
            name: cat,
            value: total === 0 ? 1 : total // 👈 FIX (minimum value)
        };
    });
}, [transactions]);

   const COLORS = {
    Food: "#2563eb",
    Shopping: "#dc2626", // red
    Misc: "#16a34a"
};

    return (
        <div className="charts">
            <div className="chartCard">
                <h3>📈 Balance Trend</h3>
                <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={timeData}>
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="amount" stroke="#2563eb" />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <div className="chartCard">
                <h3>🥧 Expense Breakdown</h3>
                <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                        <Pie
                            data={categoryData}
                            dataKey="value"
                            nameKey="name"
                            outerRadius={90}
                            minAngle={30}
                            paddingAngle={3}
                            label={false}
                        >
                            {categoryData.map((entry, index) => (
                                <Cell key={index} fill={COLORS[entry.name]} />
                            ))}
                        </Pie>

                        <Legend layout="horizontal" verticalAlign="bottom" align="center" />
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}