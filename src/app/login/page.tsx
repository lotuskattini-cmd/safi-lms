"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, ArrowRight } from "lucide-react";
import { SafiLogo } from "@/components/brand/SafiLogo";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { useApp } from "@/context/AppProviders";

export default function LoginPage() {
  const router = useRouter();
  const { t, setAuthenticated, setOnboardingComplete, setRole } = useApp();
  const [email, setEmail] = useState("sarah.ahmed@safidesserts.com");
  const [password, setPassword] = useState("••••••••");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setAuthenticated(true);
      setRole("trainee");
      setLoading(false);
      router.push("/onboarding");
    }, 800);
  };

  const handleTrainee = () => {
    setAuthenticated(true);
    setOnboardingComplete(true);
    setRole("trainee");
    router.push("/dashboard");
  };

  const handleManager = () => {
    setAuthenticated(true);
    setOnboardingComplete(true);
    setRole("manager");
    router.push("/manager");
  };

  const handleAdmin = () => {
    setAuthenticated(true);
    setOnboardingComplete(true);
    setRole("admin");
    router.push("/admin");
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 gradient-hero relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 start-20 w-64 h-64 rounded-full bg-turquoise blur-3xl" />
          <div className="absolute bottom-20 end-20 w-96 h-96 rounded-full bg-gold blur-3xl" />
        </div>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative z-10 text-white max-w-md"
        >
          <h1 className="font-display text-4xl font-bold mb-4">SAFI LMS</h1>
          <p className="text-xl text-white/90 mb-8">{t.tagline}</p>
          <p className="text-white/70 leading-relaxed">
            Premium employee training for SAFI Desserts — from Amsterdam-inspired hospitality to
            signature waffles, gelato, and world-class customer experience.
          </p>
          <div className="mt-12 flex gap-4">
            {["🧇", "🍪", "🍨", "☕"].map((emoji, i) => (
              <motion.span
                key={emoji}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="text-3xl"
              >
                {emoji}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-16 bg-cream">
        <div className="absolute top-6 end-6">
          <LanguageToggle />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto w-full"
        >
          <div className="lg:hidden mb-8">
            <SafiLogo />
          </div>
          <div className="hidden lg:block mb-10">
            <SafiLogo size="lg" />
          </div>
          <h2 className="font-display text-2xl font-bold text-chocolate mb-1">
            Welcome back
          </h2>
          <p className="text-chocolate/60 text-sm mb-8">Sign in to continue your learning journey</p>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-chocolate/70 uppercase tracking-wide">
                {t.email}
              </label>
              <div className="relative mt-1.5">
                <Mail className="absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-chocolate/40" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full ps-11 pe-4 py-3 rounded-xl border border-chocolate/15 bg-white focus:outline-none focus:ring-2 focus:ring-turquoise/50"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-chocolate/70 uppercase tracking-wide">
                {t.password}
              </label>
              <div className="relative mt-1.5">
                <Lock className="absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-chocolate/40" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full ps-11 pe-11 py-3 rounded-xl border border-chocolate/15 bg-white focus:outline-none focus:ring-2 focus:ring-turquoise/50"
                />
                <Eye className="absolute end-4 top-1/2 -translate-y-1/2 w-4 h-4 text-chocolate/30" />
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-chocolate/30 text-turquoise focus:ring-turquoise"
                />
                <span className="text-chocolate/70">{t.rememberMe}</span>
              </label>
              <button className="text-turquoise-dark font-medium hover:underline">
                {t.forgotPassword}
              </button>
            </div>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleLogin}
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-chocolate text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-chocolate/20 hover:bg-chocolate-light transition-colors disabled:opacity-70"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {t.login}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </div>

          <div className="mt-8 pt-8 border-t border-chocolate/10 space-y-3">
            <button
              onClick={handleTrainee}
              className="w-full py-3 rounded-xl border-2 border-turquoise text-turquoise-dark font-semibold hover:bg-turquoise/10 transition-colors"
            >
              {t.continueTrainee}
            </button>
            <button
              onClick={handleManager}
              className="w-full py-2.5 text-sm text-chocolate/50 hover:text-chocolate transition-colors"
            >
              Demo: Manager Portal →
            </button>
            <button
              onClick={handleAdmin}
              className="w-full py-2.5 text-sm text-chocolate/50 hover:text-chocolate transition-colors"
            >
              Demo: Content Admin →
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
