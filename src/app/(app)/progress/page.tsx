"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/context/AppProviders";
import { employee, skillRadar, progressTrend, leaderboard } from "@/data/mockData";
import { Clock, TrendingUp, Users, Building2 } from "lucide-react";

const heatmapData = [
  [2, 4, 1, 3, 5, 2, 1],
  [3, 5, 4, 2, 3, 4, 2],
  [1, 2, 5, 4, 2, 3, 5],
  [4, 3, 2, 5, 4, 1, 3],
];

export default function ProgressPage() {
  const { t, locale } = useApp();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">{t.progress}</h1>
        <p className="text-chocolate/60 mt-1">Track your learning journey</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Clock, label: "Learning Hours", value: `${employee.hoursLearned}h` },
          { icon: TrendingUp, label: "Completion", value: `${employee.progress}%` },
          { icon: Users, label: "Employee Rank", value: "#2" },
          { icon: Building2, label: "Branch Rank", value: "#1 L3" },
        ].map((stat) => (
          <Card key={stat.label} className="!p-4">
            <stat.icon className="w-5 h-5 text-turquoise mb-2" />
            <p className="text-xs text-chocolate/50">{stat.label}</p>
            <p className="text-2xl font-bold text-chocolate">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-display font-bold mb-4">Performance Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={progressTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4b2e2a20" />
              <XAxis dataKey="week" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#2EC4C7" strokeWidth={2} dot={{ fill: "#2EC4C7" }} />
              <Line type="monotone" dataKey="hours" stroke="#4B2E2A" strokeWidth={2} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="font-display font-bold mb-4">Skill Radar</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={skillRadar}>
              <PolarGrid stroke="#4b2e2a20" />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
              <Radar name="Skills" dataKey="value" stroke="#2EC4C7" fill="#2EC4C7" fillOpacity={0.4} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h3 className="font-display font-bold mb-4">Branch Comparison</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart
            data={[
              { branch: "L3", completion: 82 },
              { branch: "L9", completion: 91 },
              { branch: "L13", completion: 74 },
              { branch: "MAN", completion: 68 },
            ]}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#4b2e2a20" />
            <XAxis dataKey="branch" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Bar dataKey="completion" fill="#4B2E2A" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <h3 className="font-display font-bold mb-4">Activity Heatmap</h3>
        <div className="flex gap-1">
          {heatmapData.map((row, ri) => (
            <div key={ri} className="flex flex-col gap-1">
              {row.map((val, ci) => (
                <div
                  key={ci}
                  className="w-8 h-8 rounded-md"
                  style={{
                    backgroundColor: `rgba(46, 196, 199, ${val / 6})`,
                  }}
                  title={`${val}h`}
                />
              ))}
            </div>
          ))}
        </div>
        <p className="text-xs text-chocolate/50 mt-3">Last 4 weeks · darker = more activity</p>
      </Card>

      <Card>
        <h3 className="font-display font-bold mb-4">Course History</h3>
        <ul className="space-y-3">
          {[
            { name: "Welcome to SAFI", date: "May 1", status: "Completed" },
            { name: "Food Safety", date: "May 10", status: "In Progress" },
            { name: "Waffle Excellence", date: "May 18", status: "In Progress" },
          ].map((c) => (
            <li key={c.name} className="flex justify-between items-center py-2 border-b border-chocolate/5 last:border-0">
              <span className="font-medium text-sm">{c.name}</span>
              <div className="text-end">
                <span className="text-xs text-chocolate/50">{c.date}</span>
                <span className="block text-xs text-turquoise-dark font-medium">{c.status}</span>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
