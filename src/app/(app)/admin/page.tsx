"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Video,
  Image,
  FileText,
  Route,
  Award,
  HelpCircle,
  Upload,
  Plus,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/context/AppProviders";

const uploadTypes = [
  { icon: Video, label: "Videos", count: 24 },
  { icon: Image, label: "Images", count: 156 },
  { icon: FileText, label: "PDFs & SOPs", count: 42 },
];

const buildItems = [
  { icon: Route, label: "Learning Paths", desc: "12 active paths" },
  { icon: Award, label: "Certifications", desc: "8 credential types" },
  { icon: HelpCircle, label: "Quizzes", desc: "34 assessments" },
];

export default function AdminPage() {
  const { t } = useApp();
  const [dragOver, setDragOver] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">{t.admin}</h1>
        <p className="text-chocolate/60 mt-1">Build and manage SAFI training content</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {uploadTypes.map((type) => (
          <Card key={type.label} className="!p-6 text-center">
            <type.icon className="w-10 h-10 text-turquoise mx-auto mb-3" />
            <p className="font-semibold">{type.label}</p>
            <p className="text-2xl font-bold text-chocolate mt-1">{type.count}</p>
          </Card>
        ))}
      </div>

      <Card
        className={`!p-12 border-2 border-dashed text-center transition-colors ${
          dragOver ? "border-turquoise bg-turquoise/5" : "border-chocolate/20"
        }`}
        onClick={() => {}}
      >
        <motion.div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
          }}
        >
          <Upload className="w-12 h-12 text-turquoise mx-auto mb-4" />
          <p className="font-semibold text-lg">Drag & drop to upload</p>
          <p className="text-sm text-chocolate/60 mt-2">
            Videos, images, PDFs, and SOP documents
          </p>
          <button className="mt-6 px-6 py-2.5 rounded-xl bg-chocolate text-white text-sm font-semibold">
            Browse Files
          </button>
        </motion.div>
      </Card>

      <section>
        <h2 className="font-display text-xl font-bold mb-4">Build</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {buildItems.map((item) => (
            <Card key={item.label} className="!p-6">
              <item.icon className="w-8 h-8 text-turquoise mb-3" />
              <p className="font-semibold">{item.label}</p>
              <p className="text-sm text-chocolate/60 mt-1">{item.desc}</p>
              <button className="mt-4 flex items-center gap-2 text-sm text-turquoise-dark font-semibold">
                <Plus className="w-4 h-4" />
                Create New
              </button>
            </Card>
          ))}
        </div>
      </section>

      <Card>
        <h3 className="font-display font-bold mb-4">Recent Uploads</h3>
        <ul className="space-y-3">
          {[
            { name: "waffle-plating-sop.pdf", type: "PDF", date: "May 24" },
            { name: "gelato-module-intro.mp4", type: "Video", date: "May 23" },
            { name: "brand-standards-gallery.zip", type: "Images", date: "May 22" },
          ].map((file) => (
            <li
              key={file.name}
              className="flex items-center justify-between py-3 border-b border-chocolate/5 last:border-0"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-turquoise" />
                <span className="text-sm font-medium">{file.name}</span>
              </div>
              <div className="text-end">
                <span className="text-xs text-chocolate/50">{file.type}</span>
                <span className="block text-xs text-chocolate/40">{file.date}</span>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h3 className="font-display font-bold mb-4">Quiz Builder Preview</h3>
        <div className="p-4 rounded-xl bg-cream border border-chocolate/10 space-y-3">
          <div className="flex gap-2">
            {["Multiple Choice", "Image Select", "Drag & Drop", "Scenario"].map((type) => (
              <button
                key={type}
                className="px-3 py-1.5 rounded-lg bg-white border border-chocolate/10 text-xs font-medium hover:border-turquoise"
              >
                {type}
              </button>
            ))}
          </div>
          <input
            placeholder="Question text..."
            className="w-full px-4 py-2 rounded-lg border border-chocolate/10 text-sm"
          />
          <button className="w-full py-2 rounded-lg bg-turquoise/20 text-turquoise-dark text-sm font-semibold">
            + Add Answer Option
          </button>
        </div>
      </Card>
    </div>
  );
}
