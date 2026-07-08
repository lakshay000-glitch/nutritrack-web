"use client";

import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function ProgressChart({
  data
}: {
  data: { day: string; calories: number; protein: number; water: number }[];
}) {
  return (
    <div className="card p-6">
      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d9ddd4" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="calories" stroke="#1e8f57" strokeWidth={3} />
            <Line type="monotone" dataKey="protein" stroke="#2678d8" strokeWidth={3} />
            <Line type="monotone" dataKey="water" stroke="#f28b30" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
