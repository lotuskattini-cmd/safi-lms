"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Users, BookOpen, CheckCircle, Upload, Award, Plus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/context/AppProviders";
import { managerStats, courses } from "@/data/mockData";

const pieData = [
  { name: "Completed", value: 78, color: "#2EC4C7" },
  { name: "In Progress", value: 15, color: "#C9A227" },
  { name: "Not Started", value: 7, color: "#4B2E2A40" },
];

export default function ManagerPage() {
  const { t } = useApp();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">{t.manager}</h1>
          <p className="text-chocolate/60 mt-1">Liverpool L3 — Mount Pleasant</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-chocolate text-white font-semibold text-sm">
          <Plus className="w-4 h-4" />
          Add Employee
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Training Completion", value: `${managerStats.completion}%`, icon: CheckCircle },
          { label: "Quiz Performance", value: `${managerStats.quizAvg}%`, icon: BookOpen },
          { label: "Drop-off Rate", value: `${managerStats.dropOff}%`, icon: Users },
          { label: "Avg. Time", value: managerStats.avgTime, icon: Award },
        ].map((stat) => (
          <Card key={stat.label} className="!p-4">
            <stat.icon className="w-5 h-5 text-turquoise mb-2" />
            <p className="text-xs text-chocolate/50">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-display font-bold mb-4">Branch Comparison</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={managerStats.branches} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#4b2e2a15" />
              <XAxis type="number" domain={[0, 100]} />
              <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="completion" fill="#2EC4C7" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="font-display font-bold mb-4">Completion Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label>
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h3 className="font-display font-bold mb-4">Team Progress</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-start text-chocolate/50 border-b border-chocolate/10">
                <th className="pb-3 font-medium">Employee</th>
                <th className="pb-3 font-medium">Course</th>
                <th className="pb-3 font-medium">Progress</th>
                <th className="pb-3 font-medium">Quiz</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Sarah Ahmed", course: "Waffle Excellence", progress: 45, quiz: 87 },
                { name: "Omar Hassan", course: "Food Safety", progress: 90, quiz: 92 },
                { name: "Emma Wilson", course: "Customer Service", progress: 75, quiz: 78 },
              ].map((row) => (
                <tr key={row.name} className="border-b border-chocolate/5">
                  <td className="py-3 font-medium">{row.name}</td>
                  <td className="py-3 text-chocolate/70">{row.course}</td>
                  <td className="py-3">
                    <div className="w-24 h-2 bg-chocolate/10 rounded-full overflow-hidden">
                      <div className="h-full bg-turquoise" style={{ width: `${row.progress}%` }} />
                    </div>
                  </td>
                  <td className="py-3">{row.quiz}%</td>
                  <td className="py-3">
                    <button className="text-turquoise-dark text-xs font-semibold hover:underline">
                      Assign
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { icon: BookOpen, label: "Assign Course" },
          { icon: Upload, label: "Upload Training" },
          { icon: Award, label: "Approve Certification" },
        ].map((action) => (
          <Card key={action.label} className="!p-6 text-center cursor-pointer hover:border-turquoise/30">
            <action.icon className="w-8 h-8 text-turquoise mx-auto mb-3" />
            <p className="font-semibold text-sm">{action.label}</p>
          </Card>
        ))}
      </div>

      <Card>
        <h3 className="font-display font-bold mb-4">Assign Course</h3>
        <div className="flex flex-wrap gap-2">
          {courses.slice(0, 6).map((c) => (
            <button
              key={c.id}
              className="px-3 py-2 rounded-xl bg-cream border border-chocolate/10 text-sm hover:border-turquoise transition-colors"
            >
              {c.title}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
