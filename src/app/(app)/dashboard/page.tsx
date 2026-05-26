"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  Trophy,
  Flame,
  Award,
  Target,
  Bell,
  Calendar,
  Zap,
  MapPin,
  Play,
  ChevronRight,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { useApp } from "@/context/AppProviders";
import {
  employee,
  courses,
  announcements,
  todayTasks,
  leaderboard,
  badges,
} from "@/data/mockData";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } };

export default function DashboardPage() {
  const { t, locale } = useApp();
  const name = locale === "ar" ? employee.nameAr : employee.name;
  const branch = locale === "ar" ? employee.branchAr : employee.branch;
  const currentCourse = courses.find((c) => c.id === "waffle-excellence")!;
  const continueCourses = courses.filter((c) => c.progress > 0 && c.progress < 100).slice(0, 3);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      <motion.div variants={item}>
        <p className="text-chocolate/60 text-sm">{t.welcomeBack},</p>
        <h1 className="font-display text-3xl font-bold text-chocolate">{name} 👋</h1>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="col-span-2 lg:col-span-1 flex flex-col items-center justify-center !p-4">
          <ProgressRing value={employee.progress} size={72} />
          <p className="text-xs text-chocolate/60 mt-2 font-medium">{t.stats.progress}</p>
        </Card>
        {[
          { icon: BookOpen, label: t.stats.currentCourse, value: locale === "ar" ? currentCourse.titleAr : currentCourse.title, color: "text-turquoise" },
          { icon: Target, label: t.stats.quizScore, value: `${employee.quizScore}%`, color: "text-gold" },
          { icon: Award, label: t.stats.certificates, value: String(employee.certificates), color: "text-chocolate" },
          { icon: Flame, label: t.stats.streak, value: `${employee.streak} days`, color: "text-orange-500" },
        ].map((stat) => (
          <Card key={stat.label} className="!p-4">
            <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
            <p className="text-xs text-chocolate/50">{stat.label}</p>
            <p className="text-sm font-bold text-chocolate mt-1 line-clamp-2">{stat.value}</p>
          </Card>
        ))}
      </motion.div>

      <motion.section variants={item}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-bold">{t.continueLearning}</h2>
          <Link href="/library" className="text-sm text-turquoise-dark font-medium flex items-center gap-1">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {continueCourses.map((course) => (
            <Link key={course.id} href={`/course/${course.id}`}>
              <Card className="!p-0 overflow-hidden h-full">
                <div className="relative h-32">
                  <img src={course.thumbnail} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-chocolate/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <Play className="w-12 h-12 text-white fill-white" />
                  </div>
                  <div className="absolute bottom-2 start-2 end-2 h-1.5 bg-white/30 rounded-full overflow-hidden">
                    <div className="h-full bg-turquoise rounded-full" style={{ width: `${course.progress}%` }} />
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-semibold text-sm">
                    {locale === "ar" ? course.titleAr : course.title}
                  </p>
                  <p className="text-xs text-chocolate/50 mt-1">{course.duration} · {course.progress}%</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </motion.section>

      <motion.section variants={item}>
        <h2 className="font-display text-xl font-bold mb-4">{t.recommended}</h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {courses.filter((c) => c.progress === 0).slice(0, 4).map((course) => (
            <Link key={course.id} href={`/course/${course.id}`} className="flex-shrink-0 w-56">
              <Card className="!p-0 overflow-hidden h-full">
                <img src={course.thumbnail} alt="" className="w-full h-28 object-cover" />
                <div className="p-3">
                  <p className="font-semibold text-sm line-clamp-2">
                    {locale === "ar" ? course.titleAr : course.title}
                  </p>
                  <p className="text-xs text-turquoise-dark mt-1">{course.duration}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </motion.section>

      <motion.section variants={item}>
        <h2 className="font-display text-xl font-bold mb-4">{t.recentActivity}</h2>
        <Card>
          <ul className="space-y-3 text-sm">
            {[
              { action: "Completed Store Opening Checklist", time: "2h ago", xp: "+50" },
              { action: "Quiz score 92% — Brand Standards", time: "Yesterday", xp: "+120" },
              { action: "Started Waffle Excellence Module 2", time: "2 days ago", xp: "+25" },
            ].map((a) => (
              <li key={a.action} className="flex justify-between items-center py-2 border-b border-chocolate/5 last:border-0">
                <span>{a.action}</span>
                <span className="text-turquoise-dark font-semibold text-xs">{a.xp}</span>
              </li>
            ))}
          </ul>
        </Card>
      </motion.section>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.section variants={item}>
          <h2 className="font-display text-xl font-bold mb-4">{t.todayTasks}</h2>
          <Card>
            <ul className="space-y-3">
              {todayTasks.map((task) => (
                <li key={task.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    defaultChecked={task.done}
                    className="rounded border-chocolate/30 text-turquoise w-5 h-5"
                  />
                  <span className={task.done ? "line-through text-chocolate/40" : "text-chocolate"}>
                    {locale === "ar" ? task.taskAr : task.task}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </motion.section>

        <motion.section variants={item}>
          <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-turquoise" />
            {t.announcements}
          </h2>
          <div className="space-y-3">
            {announcements.map((a) => (
              <Card key={a.id} className="!p-4">
                <p className="font-medium text-sm">{locale === "ar" ? a.titleAr : a.title}</p>
                <p className="text-xs text-chocolate/50 mt-1">{a.date}</p>
              </Card>
            ))}
          </div>
        </motion.section>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <motion.section variants={item} className="lg:col-span-2">
          <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-gold" />
            {t.leaderboard}
          </h2>
          <Card>
            <ul className="space-y-3">
              {leaderboard.map((entry) => (
                <li
                  key={entry.rank}
                  className={`flex items-center gap-4 p-2 rounded-xl ${entry.isYou ? "bg-turquoise/10 ring-1 ring-turquoise/30" : ""}`}
                >
                  <span className="w-6 text-center font-bold text-chocolate/50">#{entry.rank}</span>
                  <img src={entry.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">
                      {entry.name} {entry.isYou && "(You)"}
                    </p>
                    <p className="text-xs text-chocolate/50">{entry.branch}</p>
                  </div>
                  <span className="text-sm font-bold text-turquoise">{entry.xp} XP</span>
                </li>
              ))}
            </ul>
          </Card>
        </motion.section>

        <motion.section variants={item}>
          <h2 className="font-display text-xl font-bold mb-4">{t.achievements}</h2>
          <div className="grid grid-cols-2 gap-3">
            {badges.map((badge) => (
              <Card
                key={badge.id}
                className={`!p-4 text-center ${!badge.unlocked ? "opacity-40 grayscale" : ""}`}
              >
                <span className="text-2xl">{badge.icon}</span>
                <p className="text-xs font-medium mt-2">
                  {locale === "ar" ? badge.nameAr : badge.name}
                </p>
              </Card>
            ))}
          </div>
        </motion.section>
      </div>

      <motion.section variants={item}>
        <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          {t.calendar}
        </h2>
        <Card className="flex gap-2 overflow-x-auto pb-2">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
            <div
              key={day}
              className={`flex-shrink-0 w-14 text-center py-3 rounded-xl ${i === 2 ? "bg-chocolate text-white" : "bg-chocolate/5"}`}
            >
              <p className="text-[10px] opacity-70">{day}</p>
              <p className="font-bold text-lg">{20 + i}</p>
              {i === 2 && <div className="w-1.5 h-1.5 bg-turquoise rounded-full mx-auto mt-1" />}
            </div>
          ))}
        </Card>
      </motion.section>

      <motion.section variants={item}>
        <h2 className="font-display text-xl font-bold mb-4">{t.quickActions}</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { href: "/library", label: "Browse Courses", icon: BookOpen },
            { href: "/quiz/waffle-excellence", label: "Take Quiz", icon: Target },
            { href: "/coach", label: t.coach, icon: Zap },
            { href: "/certificates", label: t.certificates, icon: Award },
          ].map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-chocolate/10 hover:border-turquoise/50 transition-colors text-sm font-medium"
            >
              <action.icon className="w-4 h-4 text-turquoise" />
              {action.label}
            </Link>
          ))}
        </div>
      </motion.section>

      <motion.div variants={item}>
        <Card className="gradient-hero !text-white border-0">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-turquoise shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-white/70 uppercase tracking-wide">{t.branchInfo}</p>
              <p className="font-semibold mt-1">{branch}</p>
              <p className="text-sm text-white/80 mt-1">62 Mount Pleasant, Liverpool L3 5SD</p>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
