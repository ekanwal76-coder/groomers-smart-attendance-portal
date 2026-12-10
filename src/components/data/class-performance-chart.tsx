"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const classes = [
  { name: "Grade 3", value: 94 },
  { name: "Grade 4", value: 97 },
  { name: "Grade 5", value: 98 },
  { name: "Grade 6", value: 96 },
  { name: "Grade 7", value: 92 },
];

export function ClassPerformanceChart() {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={classes} margin={{ top: 8, right: 5, left: -22, bottom: 0 }}>
          <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 5" vertical={false} />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 10 }} dy={10} />
          <YAxis domain={[85, 100]} axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 10 }} tickFormatter={(value: number) => `${value}%`} />
          <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }} formatter={(value: number) => [`${value}%`, "Attendance"]} />
          <Bar dataKey="value" fill="#00AEEF" radius={[7, 7, 0, 0]} maxBarSize={34} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
