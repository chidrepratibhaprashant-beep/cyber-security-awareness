import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BrainCircuit,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Award,
  ShieldCheck
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { CYBER_QUIZ_QUESTIONS } from "../data/quizData";
import { loadProgress, saveProgress } from "../utils/storage";

export function QuizPage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);

  const currentQuestion = CYBER_QUIZ_QUESTIONS[currentIdx];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenOption !== undefined;

  const totalQuestions = CYBER_QUIZ_QUESTIONS.length;
  const currentScore = CYBER_QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((idx) => idx + 1);
    } else {
      const prevBest = loadProgress().mainQuizBestScore ?? 0;
      saveProgress({
        mainQuizBestScore: Math.max(prevBest, currentScore),
        mainQuizTotal: totalQuestions
      });
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentIdx(0);
    setFinished(false);
  };

  const percentage = Math.round((currentScore / totalQuestions) * 100);

  const getEncouragingFeedback = (pct: number) => {
    if (pct >= 85) {
      return {
        tier: "Cyber Guardian",
        message:
          "Outstanding cyber awareness! You can reliably spot phishing URLs, Digital Arrest intimidation tactics, and malicious APK traps."
      };
    }
    if (pct >= 60) {
      return {
        tier: "Alert Defender",
        message:
          "Good foundation! Review the missed explanations and explore our Phishing, Digital Arrest, and Malicious Apps modules to reach 100%."
      };
    }
    return {
      tier: "Awareness Learner",
      message:
        "Great effort starting your cyber safety journey! Walk through the three threat modules and retake this quiz to sharpen your defenses."
    };
  };

  const resultFeedback = getEncouragingFeedback(percentage);

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Cyber Awareness Assessment"
        title="Test Your Cyber Security Knowledge"
        subtitle="12 multiple-choice questions covering Phishing Attacks, Digital Arrest Scams, Malicious Applications, and Official Cybercrime Reporting."
        accent="purple"
        rightSlot={
          <div className="rounded-xl border border-purple-400/35 bg-purple-500/10 px-4 py-3 text-center">
            <BrainCircuit className="h-7 w-7 text-purple-300 mx-auto mb-1" />
            <span className="block text-xs font-mono text-purple-200">
              {currentScore} / {totalQuestions} Score
            </span>
          </div>
        }
      />

      {!finished ? (
        <section className="mx-auto max-w-3xl cyber-card rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Progress header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-cyan-300">
                QUESTION {currentIdx + 1} OF {totalQuestions}
              </span>
              <span className="rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-0.5 text-purple-200">
                {currentQuestion.category}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = chosenOption === idx;
              const isCorrectOption = currentQuestion.correctIndex === idx;

              let btnStyle =
                "border-slate-800 bg-[#060b19] text-slate-200 hover:border-cyan-400/50";
              if (hasAnsweredCurrent) {
                if (isCorrectOption) {
                  btnStyle = "border-emerald-400 bg-emerald-500/15 text-emerald-100";
                } else if (isSelected) {
                  btnStyle = "border-rose-400 bg-rose-500/15 text-rose-100";
                } else {
                  btnStyle = "border-slate-800/70 bg-[#050914] text-slate-500";
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={hasAnsweredCurrent}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left rounded-xl border p-4 text-sm transition-all flex items-start gap-3 cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-slate-900 font-mono text-xs font-bold text-cyan-300">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1 leading-relaxed">{option}</span>
                  {hasAnsweredCurrent && isCorrectOption && (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                  )}
                  {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                    <XCircle className="h-5 w-5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation after answer */}
          {hasAnsweredCurrent && (
            <div
              className={`rounded-xl border p-4 space-y-1.5 text-sm ${
                chosenOption === currentQuestion.correctIndex
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-100"
                  : "border-rose-500/40 bg-rose-500/10 text-rose-100"
              }`}
            >
              <div className="font-bold">
                {chosenOption === currentQuestion.correctIndex
                  ? "Correct Answer!"
                  : `Incorrect — Correct Option: ${String.fromCharCode(
                      65 + currentQuestion.correctIndex
                    )}`}
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          {/* Footer controls */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-800">
            <span className="text-xs font-mono text-slate-400">
              Current Score: <strong className="text-cyan-300">{currentScore}</strong> /{" "}
              {totalQuestions}
            </span>

            <button
              type="button"
              disabled={!hasAnsweredCurrent}
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-95 transition-opacity cursor-pointer"
            >
              <span>
                {currentIdx < totalQuestions - 1 ? "Next Question" : "View Final Results"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      ) : (
        /* Final Result Screen */
        <section className="mx-auto max-w-3xl cyber-card rounded-2xl p-6 sm:p-10 space-y-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 text-cyan-300">
            <Award className="h-9 w-9" />
          </div>

          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-purple-300">
              Quiz Complete • {resultFeedback.tier}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              You Scored {currentScore} / {totalQuestions} ({percentage}%)
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
              {resultFeedback.message}
            </p>
          </div>

          {/* Review Summary */}
          <div className="text-left space-y-2.5 pt-2 max-h-80 overflow-y-auto pr-1">
            {CYBER_QUIZ_QUESTIONS.map((q, idx) => {
              const userAns = selectedAnswers[q.id];
              const ok = userAns === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-3.5 text-xs space-y-1 ${
                    ok
                      ? "border-emerald-500/30 bg-emerald-500/5"
                      : "border-rose-500/30 bg-rose-500/5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-semibold text-white">
                    <span>
                      Q{idx + 1} ({q.category})
                    </span>
                    <span className={ok ? "text-emerald-300" : "text-rose-300"}>
                      {ok ? "Correct" : "Needs Review"}
                    </span>
                  </div>
                  <p className="text-slate-300">{q.question}</p>
                  <p className="text-cyan-200">
                    <strong>Answer:</strong> {q.options[q.correctIndex]}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white hover:from-cyan-400 hover:to-blue-500 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Restart Quiz</span>
            </button>
            <Link
              to="/safety-tips"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-400/50"
            >
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              <span>Read Daily Safety Tips</span>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
