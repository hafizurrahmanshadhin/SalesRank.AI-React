import React, { useMemo } from "react";
import {
  Pie,
  PieChart,
  Tooltip,
  Label,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";

// Metrics below the chart
const metricsData = [
  { label: "2024 Revenue Generated", value: 50, fill: "#A1A9C9" },
  { label: "Years In Industry", value: 3, fill: "#FFF7D3" },
  { label: "Years at President's Club", value: 4, fill: "#F0F0FF" },
  { label: "Lead-to-Close Ratio", value: 80, fill: "#FEC84B" },
];

export default function RankChart() {
  const totalVisitors = useMemo(() => {
    return metricsData.reduce((acc, curr) => acc + curr.value, 0);
  }, []);

  return (
    <Card className="flex flex-col bg-transparent border-0 shadow-none">
      <CardContent className="flex flex-col items-center justify-center gap-6 pb-0">
        {/* Donut Chart Section */}
        <div
          className="flex-shrink-0"
          style={{ width: 250, height: 250, minWidth: 0 }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip />
              <Pie
                data={metricsData}
                dataKey="value"
                nameKey="label"
                innerRadius={60}
                outerRadius={100}
                strokeWidth={2}
              >
                {metricsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}

                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="text-3xl font-bold"
                          >
                            {totalVisitors.toLocaleString()}
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 24}
                            className="fill-muted-foreground text-sm"
                          >
                            Rank applicant
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Summary Info */}
        <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm text-[#0C0D19] w-full">
          {metricsData.map((item, index) => (
            <div key={index}>
              <div
                className="font-semibold "
                style={{ color: item.color ?? "#0C0D19" }}
              >
                {item.value}
              </div>
              <div className="text-xs text-[#666]">{item.label}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
