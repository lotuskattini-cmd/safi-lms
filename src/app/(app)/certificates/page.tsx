"use client";

import { motion } from "framer-motion";
import { Download, Award } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/context/AppProviders";
import { certificates } from "@/data/mockData";

export default function CertificatesPage() {
  const { t, locale } = useApp();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">{t.certificates}</h1>
        <p className="text-chocolate/60 mt-1">{t.certified}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="relative overflow-hidden !p-0">
              <div className="gradient-hero p-8 text-white relative">
                <div className="absolute top-4 end-4 opacity-20">
                  <Award className="w-24 h-24" />
                </div>
                <p className="text-xs uppercase tracking-[0.3em] text-turquoise">SAFI Desserts™</p>
                <h2 className="font-display text-2xl font-bold mt-4">
                  {locale === "ar" ? cert.titleAr : cert.title}
                </h2>
                <p className="text-white/80 text-sm mt-2">{t.certified}</p>
                <div className="mt-8 pt-6 border-t border-white/20 flex justify-between text-sm">
                  <span>Issued: {cert.date}</span>
                  <span>{cert.course}</span>
                </div>
              </div>
              <div className="p-4 flex justify-between items-center bg-white">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full gradient-hero flex items-center justify-center text-white font-bold text-sm">
                    S
                  </div>
                  <span className="text-xs text-chocolate/50">Verified credential</span>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cream border border-chocolate/10 text-sm font-medium hover:bg-turquoise/10 transition-colors">
                  <Download className="w-4 h-4" />
                  {t.downloadPdf}
                </button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
