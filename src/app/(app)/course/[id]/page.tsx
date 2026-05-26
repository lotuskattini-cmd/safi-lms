"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Clock,
  ChevronRight,
  FileText,
  Image as ImageIcon,
  Brain,
  Dumbbell,
  HelpCircle,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/context/AppProviders";
import { courses, waffleCourse } from "@/data/mockData";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "overview", icon: FileText, key: "overview" as const },
  { id: "video", icon: Play, key: "video" as const },
  { id: "photos", icon: ImageIcon, key: "photos" as const },
  { id: "knowledge", icon: Brain, key: "knowledge" as const },
  { id: "practice", icon: Dumbbell, key: "practice" as const },
  { id: "quiz", icon: HelpCircle, key: "quiz" as const },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1506084868230-bb9d826cbeda?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=600&h=400&fit=crop",
];

export default function CoursePage() {
  const params = useParams();
  const { t, locale } = useApp();
  const [activeTab, setActiveTab] = useState("overview");
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [activeModule, setActiveModule] = useState(0);

  const course = courses.find((c) => c.id === params.id) ?? courses[0];
  const modules = params.id === "waffle-excellence" ? waffleCourse.modules : [
    { id: "m1", title: "Introduction", titleAr: "مقدمة", duration: "10 min" },
    { id: "m2", title: "Core Skills", titleAr: "المهارات الأساسية", duration: "15 min" },
    { id: "m3", title: "Assessment", titleAr: "التقييم", duration: "5 min" },
  ];
  const title = locale === "ar" ? course.titleAr : course.title;
  const estimated = params.id === "waffle-excellence" ? waffleCourse.estimatedTime : course.duration;

  return (
    <div className="space-y-6 -mt-2">
      <div className="relative rounded-3xl overflow-hidden aspect-[21/9] min-h-[200px] gradient-hero">
        <img
          src={course.thumbnail}
          alt=""
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-chocolate via-chocolate/50 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8 text-white">
          <h1 className="font-display text-2xl lg:text-4xl font-bold">{title}</h1>
          <div className="flex items-center gap-4 mt-3 text-sm text-white/80">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {estimated}
            </span>
            <span>{course.progress}% complete</span>
          </div>
          <button className="mt-4 flex items-center gap-2 w-fit px-5 py-2.5 rounded-xl bg-turquoise text-white font-semibold hover:bg-turquoise-dark transition-colors">
            <Play className="w-5 h-5 fill-current" />
            Play Hero Video
          </button>
        </div>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-2 border-b border-chocolate/10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors -mb-px",
              activeTab === tab.id
                ? "border-turquoise text-turquoise-dark"
                : "border-transparent text-chocolate/50"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {t[tab.key]}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="grid lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-2 space-y-4">
            {activeTab === "overview" && (
              <Card>
                <h3 className="font-semibold mb-3">Course Overview</h3>
                <p className="text-chocolate/80 leading-relaxed">
                  Master the art of SAFI signature waffles — from equipment setup to customer delivery.
                  Learn Amsterdam-inspired presentation standards and avoid common mistakes.
                </p>
                <div className="mt-6 grid sm:grid-cols-2 gap-3">
                  {["SOP: Waffle Station Setup", "Temperature Guide", "Plating Standards"].map(
                    (doc) => (
                      <div
                        key={doc}
                        className="flex items-center gap-3 p-3 rounded-xl bg-cream border border-chocolate/10"
                      >
                        <FileText className="w-5 h-5 text-turquoise" />
                        <span className="text-sm font-medium">{doc}</span>
                      </div>
                    )
                  )}
                </div>
              </Card>
            )}

            {activeTab === "video" && (
              <Card className="!p-0 overflow-hidden">
                <div className="aspect-video bg-chocolate flex items-center justify-center relative">
                  <img src={course.thumbnail} alt="" className="absolute inset-0 w-full h-full object-cover opacity-50" />
                  <button className="relative z-10 w-16 h-16 rounded-full bg-turquoise flex items-center justify-center shadow-xl">
                    <Play className="w-8 h-8 text-white fill-white ms-1" />
                  </button>
                </div>
                <div className="p-4">
                  <p className="font-medium">Module {activeModule + 1}: {locale === "ar" ? modules[activeModule]?.titleAr : modules[activeModule]?.title}</p>
                </div>
              </Card>
            )}

            {activeTab === "photos" && (
              <Card className="!p-0 overflow-hidden">
                <div className="relative aspect-video">
                  <img src={galleryImages[galleryIndex]} alt="" className="w-full h-full object-cover" />
                  <div className="absolute bottom-4 inset-x-4 flex justify-between">
                    <button
                      onClick={() => setGalleryIndex((i) => Math.max(0, i - 1))}
                      className="px-4 py-2 rounded-lg bg-white/90 text-sm font-medium"
                    >
                      ← Prev
                    </button>
                    <button
                      onClick={() => setGalleryIndex((i) => Math.min(galleryImages.length - 1, i + 1))}
                      className="px-4 py-2 rounded-lg bg-white/90 text-sm font-medium"
                    >
                      Next →
                    </button>
                  </div>
                </div>
                <div className="flex gap-2 p-4 overflow-x-auto">
                  {galleryImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setGalleryIndex(i)}
                      className={cn(
                        "w-20 h-14 rounded-lg overflow-hidden flex-shrink-0 ring-2",
                        galleryIndex === i ? "ring-turquoise" : "ring-transparent"
                      )}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === "knowledge" && (
              <div className="space-y-3">
                {[
                  { title: "Batter Consistency", body: "The batter should coat the back of a spoon evenly — not too runny, not too thick." },
                  { title: "Iron Temperature", body: "Maintain 180°C for golden, crisp exterior and fluffy interior." },
                  { title: "SAFI Presentation", body: "Stack with fresh berries, dusted icing sugar, and signature chocolate drizzle." },
                ].map((card, i) => (
                  <Card key={i}>
                    <h4 className="font-semibold text-turquoise-dark">{card.title}</h4>
                    <p className="text-sm text-chocolate/70 mt-2">{card.body}</p>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === "practice" && (
              <Card>
                <h3 className="font-semibold mb-4">Interactive Simulation</h3>
                <div className="aspect-video rounded-xl bg-cream border-2 border-dashed border-turquoise/40 flex flex-col items-center justify-center p-6 text-center">
                  <Dumbbell className="w-12 h-12 text-turquoise mb-4" />
                  <p className="font-medium">Waffle Station Simulator</p>
                  <p className="text-sm text-chocolate/60 mt-2">
                    Drag ingredients to the iron in the correct order
                  </p>
                  <div className="flex gap-2 mt-6 flex-wrap justify-center">
                    {["Batter", "Spray", "Close Iron", "Plate"].map((step) => (
                      <span
                        key={step}
                        className="px-3 py-2 rounded-lg bg-white border border-chocolate/10 text-sm cursor-grab hover:border-turquoise"
                      >
                        {step}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            )}

            {activeTab === "quiz" && (
              <Card className="text-center py-8">
                <HelpCircle className="w-12 h-12 text-turquoise mx-auto mb-4" />
                <p className="font-semibold mb-2">Ready to test your knowledge?</p>
                <p className="text-sm text-chocolate/60 mb-6">Pass mark: 80% · Earn 150 XP</p>
                <Link
                  href={`/quiz/${course.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-chocolate text-white font-semibold"
                >
                  {t.startQuiz}
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </Card>
            )}
          </div>

          <div>
            <h3 className="font-display font-bold mb-4">Modules</h3>
            <div className="space-y-2">
              {modules.map((mod, i) => (
                <button
                  key={mod.id}
                  onClick={() => setActiveModule(i)}
                  className={cn(
                    "w-full flex items-center gap-3 p-4 rounded-xl text-start transition-all",
                    activeModule === i
                      ? "bg-chocolate text-white shadow-md"
                      : "bg-white border border-chocolate/10 hover:border-turquoise/30"
                  )}
                >
                  <span
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold",
                      activeModule === i ? "bg-turquoise" : "bg-cream"
                    )}
                  >
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">
                      {locale === "ar" ? mod.titleAr : mod.title}
                    </p>
                    <p className={cn("text-xs", activeModule === i ? "text-white/70" : "text-chocolate/50")}>
                      {mod.duration}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
