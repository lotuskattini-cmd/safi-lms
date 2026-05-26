"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { CheckCircle, XCircle, Clock, GripVertical } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/context/AppProviders";
import { quizQuestions } from "@/data/mockData";
import { cn } from "@/lib/utils";

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const { t, locale } = useApp();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft] = useState(120);
  const dragOrder = ["Preheat", "Pour batter", "Cook 3 min", "Plate"];

  const q = quizQuestions[current];
  const selected = answers[q?.id];
  const isCorrect = selected === q?.correct;

  const handleSelect = (idx: number) => {
    if (showFeedback) return;
    setAnswers({ ...answers, [q.id]: idx });
    setShowFeedback(true);
  };

  const next = () => {
    setShowFeedback(false);
    if (current < quizQuestions.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      const score = Object.entries(answers).filter(
        ([id, ans]) => quizQuestions.find((qq) => qq.id === id)?.correct === ans
      ).length;
      const passed = score / quizQuestions.length >= 0.8;
      setFinished(true);
      if (passed) {
        confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
      }
    }
  };

  if (finished) {
    const total = quizQuestions.length;
    const correct = Object.entries(answers).filter(
      ([id, ans]) => quizQuestions.find((qq) => qq.id === id)?.correct === ans
    ).length;
    const passed = correct / total >= 0.8;
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-lg mx-auto text-center py-12"
      >
        <div
          className={cn(
            "w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-6",
            passed ? "bg-turquoise/20" : "bg-red-100"
          )}
        >
          {passed ? (
            <CheckCircle className="w-10 h-10 text-turquoise" />
          ) : (
            <XCircle className="w-10 h-10 text-red-500" />
          )}
        </div>
        <h1 className="font-display text-3xl font-bold">
          {passed ? "Congratulations!" : "Keep Learning"}
        </h1>
        <p className="text-chocolate/70 mt-2">
          Score: {correct}/{total} ({Math.round((correct / total) * 100)}%)
        </p>
        {passed && (
          <p className="text-turquoise-dark font-semibold mt-2">+150 XP earned</p>
        )}
        <div className="flex gap-3 justify-center mt-8">
          {!passed && (
            <button
              onClick={() => {
                setFinished(false);
                setCurrent(0);
                setAnswers({});
              }}
              className="px-6 py-3 rounded-xl border border-chocolate/20 font-medium"
            >
              {t.retry}
            </button>
          )}
          <button
            onClick={() => router.push(`/course/${params.id}`)}
            className="px-6 py-3 rounded-xl bg-chocolate text-white font-semibold"
          >
            Back to Course
          </button>
        </div>
      </motion.div>
    );
  }

  if (!q) return null;

  const question = locale === "ar" ? q.questionAr : q.question;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-chocolate/50">
            Question {current + 1} of {quizQuestions.length}
          </p>
          <div className="h-2 w-48 bg-chocolate/10 rounded-full mt-2 overflow-hidden">
            <motion.div
              className="h-full bg-turquoise rounded-full"
              animate={{ width: `${((current + 1) / quizQuestions.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-chocolate/70">
          <Clock className="w-4 h-4" />
          {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, "0")}
        </div>
      </div>

      <Card>
        <p className="text-xs text-chocolate/50 uppercase tracking-wide mb-2">
          {q.type === "multiple" && "Multiple Choice"}
          {q.type === "image" && "Image Selection"}
          {q.type === "scenario" && "Scenario Decision"}
        </p>
        <h2 className="font-display text-xl font-bold text-chocolate">{question}</h2>
        <p className="text-xs text-chocolate/50 mt-2">{t.passMark}: 80%</p>

        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 space-y-3"
          >
            {q.type === "image" && q.images ? (
              <div className="grid grid-cols-2 gap-3">
                {q.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    disabled={showFeedback}
                    className={cn(
                      "rounded-xl overflow-hidden border-2 transition-all",
                      selected === i
                        ? showFeedback
                          ? isCorrect
                            ? "border-green-500 ring-2 ring-green-200"
                            : "border-red-500"
                          : "border-turquoise"
                        : "border-transparent"
                    )}
                  >
                    <img src={img} alt="" className="w-full h-24 object-cover" />
                  </button>
                ))}
              </div>
            ) : q.type === "multiple" || q.type === "scenario" ? (
              q.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  disabled={showFeedback}
                  className={cn(
                    "w-full text-start px-4 py-3 rounded-xl border transition-all",
                    selected === i
                      ? showFeedback
                        ? i === q.correct
                          ? "border-green-500 bg-green-50"
                          : "border-red-500 bg-red-50"
                        : "border-turquoise bg-turquoise/10"
                      : "border-chocolate/10 hover:border-turquoise/50"
                  )}
                >
                  {opt}
                </button>
              ))
            ) : (
              <div className="space-y-2">
                {dragOrder.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-cream border border-chocolate/10"
                  >
                    <GripVertical className="w-4 h-4 text-chocolate/30" />
                    <span className="text-sm font-medium">{i + 1}. {step}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {showFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "mt-6 p-4 rounded-xl flex items-start gap-3",
              isCorrect ? "bg-green-50" : "bg-amber-50"
            )}
          >
            {isCorrect ? (
              <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 text-amber-600 shrink-0" />
            )}
            <div>
              <p className="font-semibold text-sm">
                {isCorrect ? "Correct!" : "Not quite — review the SOP"}
              </p>
              {!isCorrect && (
                <p className="text-xs text-chocolate/70 mt-1">
                  Correct answer: {q.options[q.correct]}
                </p>
              )}
            </div>
          </motion.div>
        )}

        {showFeedback && (
          <button
            onClick={next}
            className="mt-6 w-full py-3 rounded-xl bg-chocolate text-white font-semibold"
          >
            {current < quizQuestions.length - 1 ? "Next Question" : t.submit}
          </button>
        )}
      </Card>
    </div>
  );
}
