"use client";

import React, { useMemo } from "react";
import { TrendingUp } from "lucide-react";
import { Pie, PieChart, Tooltip, Label, ResponsiveContainer } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const chartData = [
  { browser: "English", visitors: 275, fill: "#A1A9C9" },
  { browser: "Marketing", visitors: 200, fill: "#FFE48F" },
  { browser: "Lead converted in Sales", visitors: 287, fill: "#FFF7D3" },
  { browser: "Finance", visitors: 173, fill: "#F0F0FF" },
  { browser: "Generated", visitors: 190, fill: "#D1D7E0" },
];

export default function PieChartComponent() {
  const totalVisitors = useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.visitors, 0);
  }, []);

  return (
    <Card className="flex flex-col">
      <CardContent className="flex flex-col 2xl:flex-row items-center justify-center gap-6 pb-0 py-5">
        {/* Pie Chart Section */}
        <div
          className="flex-shrink-0"
          style={{ width: 250, height: 250, minWidth: 0 }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip />
              <Pie
                data={chartData}
                dataKey="visitors"
                nameKey="browser"
                innerRadius={60}
                outerRadius={100}
                strokeWidth={2}
              >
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
                            Visitors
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

        {/* Summary List Section */}
        <div className="space-y-3">
          {chartData.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <span
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: item.fill }}
              />
              <span className="text-sm font-medium">{item.browser}</span>
              <span className="ml-auto text-sm font-semibold">
                {item.visitors.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
