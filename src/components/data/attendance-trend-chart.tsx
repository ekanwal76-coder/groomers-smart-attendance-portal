"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { attendanceTrend } from "@/lib/mock-data";

export function AttendanceTrendChart() {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={attendanceTrend} margin={{ top: 10, right: 12, left: -22, bottom: 0 }}>
          <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 5" vertical={false} />
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} dy={10} />
          <YAxis domain={[85, 100]} axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} tickFormatter={(value: number) => `${value}%`} />
          <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", boxShadow: "0 10px 30px -20px #0f172a" }} formatter={(value: number) => [`${value}%`, "Present"]} />
          <Line type="monotone" dataKey="attendance" stroke="#0057B8" strokeWidth={3} dot={{ r: 4, fill: "#fff", strokeWidth: 2, stroke: "#0057B8" }} activeDot={{ r: 6, fill: "#00AEEF", stroke: "#fff", strokeWidth: 2 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
