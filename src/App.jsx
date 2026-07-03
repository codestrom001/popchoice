import { useState } from "react";
import QuestionsView from "./components/QuestionsView";
import ResultView from "./components/ResultView";
import { getMovieRecommendation } from "./api/ai";

export default function App() {
  const [step, setStep] = useState("questions");
  const [result, setResult] = useState(null);

  async function handleSubmit(data) {
    console.log("📩 USER DATA:", data);

    setStep("loading");

    try {
      const aiResult = await getMovieRecommendation(data);

      console.log("🤖 AI RESULT:", aiResult);

      // IMPORTANT: only move if result exists
      if (aiResult) {
        setResult(aiResult);
        setStep("result");
      } else {
        console.log("❌ Empty AI result");
        setStep("questions");
      }

    } catch (error) {
      console.log("🔥 AI ERROR:", error);

      // DO NOT auto-reset silently
      setStep("questions");
    }
  }

  function goAgain() {
    setResult(null);
    setStep("questions");
  }

  return (
    <>
      {step === "questions" && (
        <QuestionsView onSubmit={handleSubmit} />
      )}

      {step === "loading" && (
        <main className="container">
          <div className="logo">
            <h1>Thinking... 🎬</h1>
          </div>
        </main>
      )}

      {step === "result" && result && (
        <ResultView goAgain={goAgain} data={result} />
      )}
    </>
  );
}