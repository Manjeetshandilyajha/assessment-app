import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  { id: "q1", type: "text", label: "What is your developer handle?", placeholder: "@coder_pro" },
  { id: "q2", type: "radio", label: "Which hook is used for side effects?", options: ["useEffect", "useState", "useMemo", "useContext"] },
  { id: "q3", type: "checkbox", label: "Select MERN components:", options: ["MongoDB", "Express", "React", "Node.js"] },
  { id: "q4", type: "radio", label: "Is Tailwind a CSS framework?", options: ["Yes", "No"] },
  { id: "q5", type: "text", label: "Best backend language?", placeholder: "JavaScript, Java, etc." },
  { id: "q6", type: "radio", label: "Which is faster?", options: ["Virtual DOM", "Real DOM"] },
  { id: "q7", type: "checkbox", label: "State management tools:", options: ["Redux", "Zustand", "Context API", "Recoil"] },
  { id: "q8", type: "radio", label: "Does Node.js use Chrome's V8 engine?", options: ["True", "False"] },
  { id: "q9", type: "text", label: "Favorite IDE?", placeholder: "VS Code" },
  { id: "q10", type: "radio", label: "What does JSX stand for?", options: ["JavaScript XML", "JavaScript Xylophone"] },
  { id: "q11", type: "checkbox", label: "Cloud providers:", options: ["AWS", "Vercel", "Azure", "Render"] },
  { id: "q12", type: "radio", label: "React is a...?", options: ["Library", "Framework"] },
  { id: "q13", type: "text", label: "Who created React?", placeholder: "Meta/Facebook" },
  { id: "q14", type: "radio", label: "API architecture style?", options: ["REST", "GraphQL", "gRPC", "SOAP"] },
  { id: "q15", type: "checkbox", label: "Testing libraries:", options: ["Jest", "Cypress", "Enzyme", "Mocha"] },
  { id: "q16", type: "radio", label: "Is MongoDB SQL or NoSQL?", options: ["SQL", "NoSQL"] },
  { id: "q17", type: "text", label: "What is the package manager for Node?", placeholder: "npm / yarn / pnpm" },
  { id: "q18", type: "radio", label: "Express is a framework for...?", options: ["Node.js", "Python"] },
  { id: "q19", type: "checkbox", label: "Frontend languages:", options: ["HTML", "CSS", "JS", "TypeScript"] },
  { id: "q20", type: "radio", label: "Final question: Do you love coding?", options: ["Yes", "Absolutely"] },
];

export default function Assessment() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(null);
  const { register, handleSubmit, trigger, formState: { errors } } = useForm();
  const progress = ((step + 1) / questions.length) * 100;

  const nextStep = async () => {
    const valid = await trigger(questions[step].id);
    if (valid && step < questions.length - 1) setStep(s => s + 1);
  };

  const onSubmit = async (data) => setSubmitted(data);

  if (submitted) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 p-4">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl text-white max-w-lg w-full">
        <h1 className="text-3xl font-bold mb-4 text-emerald-400">🎉 Submitted!</h1>
        <p className="text-slate-300 mb-6">Here are your answers:</p>
        <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
          {Object.entries(submitted).map(([k, v]) => (
            <p key={k} className="text-sm border-b border-white/10 pb-1">
              <span className="text-emerald-400 font-semibold">{k}:</span> {Array.isArray(v) ? v.join(', ') : v}
            </p>
          ))}
        </div>
        <button onClick={() => window.location.reload()} className="mt-6 w-full py-3 bg-emerald-500 rounded-full font-bold hover:bg-emerald-600 transition">Retake Quiz</button>
      </div>
    </div>
  );

  return (

    

    <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 flex flex-col items-center justify-center p-4 font-sans">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 w-full h-2 bg-white/20">
        <motion.div className="h-full bg-emerald-400" animate={{ width: `${progress}%` }} transition={{ duration: 0.5, ease: "easeInOut" }} />
      </div>

      <div className="w-full max-w-2xl md:max-w-lg lg:max-w-xl px-4 sm:px-6">
        <div className="mb-6 text-center">
          <span className="text-indigo-200 font-semibold text-sm">Question {step + 1} / {questions.length}</span>
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">{questions[step].label}</h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl shadow-xl"
            >
              {questions[step].type === "text" && (
                <input
                  {...register(questions[step].id, { required: "This field is required" })}
                  placeholder={questions[step].placeholder}
                  className="w-full p-4 rounded-2xl bg-slate-900 text-white text-lg focus:ring-2 focus:ring-emerald-400 outline-none transition"
                />
              )}

              {questions[step].type === "radio" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                  {questions[step].options.map(opt => (
                    <label key={opt} className="flex items-center p-3 bg-slate-900 rounded-2xl cursor-pointer hover:bg-slate-800 transition border-2 border-transparent peer-checked:border-emerald-400">
                      <input type="radio" value={opt} {...register(questions[step].id, { required: "Select an option" })} className="hidden peer" />
                      <div className="w-5 h-5 rounded-full border-2 border-emerald-400 mr-3 peer-checked:bg-emerald-400 transition" />
                      {opt}
                    </label>
                  ))}
                </div>
              )}

              {questions[step].type === "checkbox" && (
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 mt-3">
                  {questions[step].options.map(opt => (
                    <label key={opt} className="flex items-center p-3 bg-slate-900 rounded-2xl cursor-pointer hover:bg-slate-800 transition border-2 border-transparent">
                      <input type="checkbox" value={opt} {...register(questions[step].id, { required: "Pick at least one" })} className="hidden peer" />
                      <div className="w-5 h-5 border-2 border-emerald-400 rounded mr-3 flex-shrink-0 peer-checked:bg-emerald-400 transition" />
                      {opt}
                    </label>
                  ))}
                </div>
              )}

              {errors[questions[step].id] && <p className="text-red-400 mt-2 text-sm italic">⚠️ {errors[questions[step].id].message}</p>}
            </motion.div>
          </AnimatePresence>

          {/* Navigation buttons */}
          <div className="mt-6 flex flex-col sm:flex-row justify-between gap-3">
            <button type="button" onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-700 hover:bg-slate-600 disabled:opacity-40 transition">Previous</button>

            {step < questions.length - 1 ? (
              <button type="button" onClick={nextStep}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-500 text-white font-bold transition">Next</button>
            ) : (
              <button type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold transition">Submit</button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
