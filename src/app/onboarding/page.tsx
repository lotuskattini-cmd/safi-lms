"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { SafiLogo } from "@/components/brand/SafiLogo";
import { useApp } from "@/context/AppProviders";

const steps = [
  {
    key: "step1" as const,
    title: "Welcome to SAFI",
    content:
      "Since 2016, SAFI's Desserts has brought Amsterdam-inspired indulgence to Liverpool. You're joining a family that serves masterpieces — not just desserts.",
    contentAr:
      "منذ 2016، تقدم حلويات سافي تجربة مستوحاة من أمستردام في ليفربول. أنت تنضم إلى عائلة تقدم روائع — وليس مجرد حلويات.",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&h=500&fit=crop",
  },
  {
    key: "step2" as const,
    title: "Company Story",
    content:
      "Founded by brothers Keith and Abd al Rahman Safi, our journey began with a passion for excellence and the iconic stroopwafel inspiration from Amsterdam.",
    contentAr:
      "تأسست على يد الأخوين كيث وعبد الرحمن سافي، بدأت رحلتنا بشغف التميز وإلهام الوافل الهولندي من أمستردام.",
    image: "https://images.unsplash.com/photo-1445116105322-7a3f583ffdd8?w=800&h=500&fit=crop",
  },
  {
    key: "step3" as const,
    title: "Mission & Values",
    content:
      "Quality · Craftsmanship · Hospitality · Growth. Every waffle, gelato scoop, and coffee cup reflects our commitment to serve excellence.",
    contentAr:
      "الجودة · الحرفية · الضيافة · النمو. كل وافل وكل مغرفة جيلاتو وكل فنجان قهوة تعكس التزامنا بالتميز.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=500&fit=crop",
  },
  {
    key: "step4" as const,
    title: "Learning Journey",
    content:
      "Your path: Onboarding → Core Skills → Specialization → Certification. Earn XP, badges, and SAFI Certified credentials as you grow.",
    contentAr:
      "مسارك: التأهيل → المهارات الأساسية → التخصص → الشهادة. اكسب نقاط الخبرة والشارات وشهادات سافي المعتمدة.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=500&fit=crop",
  },
  {
    key: "step5" as const,
    title: "Start Training",
    content:
      "You're ready! Begin with Welcome to SAFI and Food Safety, then master our signature waffles and customer experience.",
    contentAr:
      "أنت جاهز! ابدأ بمرحباً بك في سافي وسلامة الغذاء، ثم أتقن الوافل المميز وتجربة العملاء.",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=500&fit=crop",
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const router = useRouter();
  const { t, locale, setOnboardingComplete } = useApp();
  const isLast = step === steps.length - 1;

  const finish = () => {
    setOnboardingComplete(true);
    router.push("/dashboard");
  };

  const current = steps[step];
  const stepLabel = t.onboarding[current.key];

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <header className="p-6 flex items-center justify-between">
        <SafiLogo size="sm" />
        <div className="flex gap-2">
          {steps.map((_, i) => (
            <motion.div
              key={i}
              className="h-1.5 rounded-full bg-chocolate/10 overflow-hidden"
              style={{ width: i === step ? 32 : 12 }}
              animate={{ width: i === step ? 32 : 12 }}
            >
              <motion.div
                className="h-full bg-turquoise rounded-full"
                initial={{ width: 0 }}
                animate={{ width: i <= step ? "100%" : 0 }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          ))}
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12 max-w-2xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
            className="w-full text-center"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-chocolate/15 mb-8 aspect-video relative">
              <img src={current.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate/80 to-transparent" />
              <h2 className="absolute bottom-6 inset-x-6 font-display text-3xl font-bold text-white text-start">
                {stepLabel}
              </h2>
            </div>
            <p className="text-chocolate/80 leading-relaxed text-lg">
              {locale === "ar" ? current.contentAr : current.content}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-4 mt-10 w-full">
          {step > 0 && (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-chocolate/20 text-chocolate"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
          )}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => (isLast ? finish() : setStep((s) => s + 1))}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-turquoise text-white font-semibold shadow-lg shadow-turquoise/30"
          >
            {isLast ? t.onboarding.start : t.onboarding.next}
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
