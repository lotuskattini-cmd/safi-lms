"use client";

import { motion } from "framer-motion";
import { MapPin, Briefcase, Target, Award } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { useApp } from "@/context/AppProviders";
import { employee, certificates, badges, levels, skillRadar } from "@/data/mockData";

export default function ProfilePage() {
  const { t, locale } = useApp();
  const name = locale === "ar" ? employee.nameAr : employee.name;
  const role = locale === "ar" ? employee.roleAr : employee.role;
  const branch = locale === "ar" ? employee.branchAr : employee.branch;
  const levelName = locale === "ar" ? employee.levelAr : employee.level;

  const currentLevelIdx = levels.findIndex((l) => l.name === employee.level);
  const nextLevel = levels[currentLevelIdx + 1];
  const xpProgress = nextLevel
    ? ((employee.xp - levels[currentLevelIdx].minXp) /
        (nextLevel.minXp - levels[currentLevelIdx].minXp)) *
      100
    : 100;

  return (
    <div className="space-y-8">
      <Card className="!p-0 overflow-hidden">
        <div className="gradient-hero h-24" />
        <div className="px-6 pb-6 -mt-12">
          <img
            src={employee.photo}
            alt=""
            className="w-24 h-24 rounded-2xl object-cover ring-4 ring-white shadow-lg"
          />
          <h1 className="font-display text-2xl font-bold mt-4">{name}</h1>
          <p className="text-chocolate/60 flex items-center gap-2 mt-1">
            <Briefcase className="w-4 h-4" />
            {role}
          </p>
          <p className="text-chocolate/60 flex items-center gap-2 mt-1 text-sm">
            <MapPin className="w-4 h-4" />
            {branch}
          </p>
        </div>
      </Card>

      <div className="grid sm:grid-cols-3 gap-4">
        <Card className="flex flex-col items-center !p-6">
          <ProgressRing value={employee.progress} size={80} />
          <p className="text-sm font-medium mt-3">{t.stats.progress}</p>
        </Card>
        <Card className="!p-6 text-center">
          <p className="text-3xl font-bold text-turquoise">{employee.xp}</p>
          <p className="text-sm text-chocolate/60 mt-1">{t.xp}</p>
          <p className="text-xs font-semibold text-gold mt-2">{levelName}</p>
        </Card>
        <Card className="!p-6 text-center">
          <p className="text-3xl font-bold text-chocolate">{employee.streak}</p>
          <p className="text-sm text-chocolate/60 mt-1">{t.streak}</p>
        </Card>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-display font-bold">{t.level}</h3>
          <span className="text-sm text-turquoise-dark font-semibold">{levelName}</span>
        </div>
        <div className="h-3 bg-chocolate/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-turquoise to-gold rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${xpProgress}%` }}
            transition={{ duration: 1 }}
          />
        </div>
        <div className="flex justify-between mt-4 gap-2">
          {levels.map((lvl, i) => (
            <div
              key={lvl.name}
              className={`flex-1 text-center text-[10px] font-medium ${
                i <= currentLevelIdx ? "text-turquoise-dark" : "text-chocolate/30"
              }`}
            >
              {locale === "ar" ? lvl.nameAr : lvl.name}
            </div>
          ))}
        </div>
      </Card>

      <section>
        <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
          <Target className="w-5 h-5" />
          Skills
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {skillRadar.map((s) => (
            <Card key={s.skill} className="!p-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">{s.skill}</span>
                <span className="text-turquoise-dark font-bold">{s.value}%</span>
              </div>
              <div className="h-2 bg-chocolate/10 rounded-full overflow-hidden">
                <div className="h-full bg-turquoise rounded-full" style={{ width: `${s.value}%` }} />
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
          <Award className="w-5 h-5" />
          {t.certificates}
        </h2>
        <div className="flex flex-wrap gap-2">
          {certificates.map((c) => (
            <span
              key={c.id}
              className="px-3 py-1.5 rounded-full bg-turquoise/15 text-turquoise-dark text-sm font-medium"
            >
              {locale === "ar" ? c.titleAr : c.title}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold mb-4">{t.achievements}</h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
          {badges.map((badge) => (
            <motion.div
              key={badge.id}
              whileHover={{ scale: badge.unlocked ? 1.05 : 1 }}
              className={`text-center p-4 rounded-2xl ${
                badge.unlocked ? "bg-white shadow-sm" : "bg-chocolate/5 opacity-50"
              }`}
            >
              <span className="text-3xl">{badge.icon}</span>
              <p className="text-[10px] font-medium mt-2 leading-tight">
                {locale === "ar" ? badge.nameAr : badge.name}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <Card>
        <h3 className="font-display font-bold mb-3">Goals</h3>
        <ul className="space-y-3">
          {[
            "Complete Waffle Excellence certification",
            "Reach Specialist level (5000 XP)",
            "Perfect score on Customer Service quiz",
          ].map((goal) => (
            <li key={goal} className="flex items-center gap-3">
              <input type="checkbox" className="rounded text-turquoise" />
              <span className="text-sm">{goal}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
