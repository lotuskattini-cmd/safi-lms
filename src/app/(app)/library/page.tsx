"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Filter, Clock, BarChart3 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/context/AppProviders";
import { categories, courses } from "@/data/mockData";
import { getDifficultyColor, cn } from "@/lib/utils";

export default function LibraryPage() {
  const { t, locale } = useApp();
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);

  const filtered = courses.filter((c) => {
    const title = locale === "ar" ? c.titleAr : c.title;
    const matchSearch = title.toLowerCase().includes(search.toLowerCase());
    const matchDiff = !difficulty || c.difficulty === difficulty;
    const matchCat = !category || c.category === category;
    return matchSearch && matchDiff && matchCat;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-chocolate">{t.library}</h1>
        <p className="text-chocolate/60 mt-1">{t.tagline}</p>
      </div>

      <div className="relative">
        <Search className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-chocolate/40" />
        <input
          type="search"
          placeholder={t.search}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full ps-12 pe-4 py-3.5 rounded-2xl border border-chocolate/10 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-turquoise/40"
        />
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <Filter className="w-4 h-4 text-chocolate/50" />
        <span className="text-sm text-chocolate/50">{t.filters}:</span>
        {[null, "beginner", "intermediate", "advanced"].map((d) => (
          <button
            key={d ?? "all"}
            onClick={() => setDifficulty(d)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-semibold transition-colors",
              difficulty === d ? "bg-chocolate text-white" : "bg-white border border-chocolate/10"
            )}
          >
            {d === "beginner"
              ? t.beginner
              : d === "intermediate"
                ? t.intermediate
                : d === "advanced"
                  ? t.advanced
                  : "All"}
          </button>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => setCategory(null)}
          className={cn(
            "flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-colors",
            !category ? "bg-turquoise text-white" : "bg-white border border-chocolate/10"
          )}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={cn(
              "flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap",
              category === cat.id ? "bg-turquoise text-white" : "bg-white border border-chocolate/10"
            )}
          >
            {cat.icon} {locale === "ar" ? cat.ar : cat.en}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {filtered.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Link href={`/course/${course.id}`}>
              <Card className="!p-0 overflow-hidden h-full group">
                <div className="relative h-40">
                  <img
                    src={course.thumbnail}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span
                    className={cn(
                      "absolute top-3 end-3 px-2 py-1 rounded-lg text-[10px] font-bold uppercase",
                      getDifficultyColor(course.difficulty)
                    )}
                  >
                    {course.difficulty === "beginner"
                      ? t.beginner
                      : course.difficulty === "intermediate"
                        ? t.intermediate
                        : t.advanced}
                  </span>
                  {course.progress > 0 && (
                    <div className="absolute bottom-0 inset-x-0 h-1 bg-white/30">
                      <div
                        className="h-full bg-turquoise"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-chocolate line-clamp-2">
                    {locale === "ar" ? course.titleAr : course.title}
                  </h3>
                  <div className="flex items-center gap-4 mt-2 text-xs text-chocolate/50">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {course.duration}
                    </span>
                    {course.progress > 0 && (
                      <span className="flex items-center gap-1">
                        <BarChart3 className="w-3.5 h-3.5" />
                        {course.progress}%
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
