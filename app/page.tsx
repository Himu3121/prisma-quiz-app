'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);

  const questions = [
    { question: "What is the core focus of PrismaX platform?", options: ["Building teleoperation with real world data flywheel", "Manufacturing and selling physical robots only", "Developing simulation based robotics software", "Creating a pure crypto token distribution service"], answer: "Building teleoperation with real world data flywheel" },
    { question: "For which purpose is Unitree G1 mainly used in PrismaX fleet?", options: ["Heavy industrial lifting and warehouse work", "Advertising, conference demos and tour guiding", "Deep space exploration and research missions", "Large scale construction automation tasks"], answer: "Advertising, conference demos and tour guiding" },
    { question: "Which firm is the lead investor in PrismaX?", options: ["Sequoia Capital and Tiger Global", "Lightspeed Venture Partners", "Binance Labs and Andreessen Horowitz", "a16z Crypto CSX"], answer: "a16z Crypto CSX" },
    { question: "What does “Data Flywheel” mean in PrismaX?", options: ["Robot battery charging and power system", "Using only simulated laboratory data", "Crypto token reward and distribution system", "Collecting real world data through teleoperation"], answer: "Collecting real world data through teleoperation" },
    { question: "What was PrismaX’s main challenge at YHack?", options: ["Block stacking using real robot arms", "Fastest coding and programming contest", "Robot hardware design and building contest", "AI model training competition only"], answer: "Block stacking using real robot arms" },
    { question: "Which robot is most popular for demos in PrismaX fleet?", options: ["Boston Dynamics Spot quadruped", "Tesla Optimus Gen 3 humanoid", "Unitree G1 humanoid robot", "Figure 02 advanced humanoid"], answer: "Unitree G1 humanoid robot" },
    { question: "How does PrismaX position itself in robotics?", options: ["Open teleoperation and coordination layer", "Pure hardware manufacturing company", "Only simulation software provider", "Pure DeFi and lending platform"], answer: "Open teleoperation and coordination layer" },
    { question: "What is the biggest challenge for PrismaX teleoperation?", options: ["Very high operational cost issues", "Limited robot battery life only", "Latency and real world precision handling", "Slow internet connection problems"], answer: "Latency and real world precision handling" },
    { question: "What type of data does PrismaX value the most?", options: ["Social media and online user data", "Simulated laboratory training data", "Pure text based conversation data", "Real world teleoperation data from robots"], answer: "Real world teleoperation data from robots" },
    { question: "What is PrismaX long term vision?", options: ["Creating decentralized physical AI infrastructure", "Showcasing robots only at big events", "Building only consumer grade robots", "Making exclusive robots for government use"], answer: "Creating decentralized physical AI infrastructure" }
  ];

  useEffect(() => {
    if (showResult) return;
    if (timeLeft === 0) {
      handleNext();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, showResult]);

  const handleNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeLeft(15);
    } else {
      setShowResult(true);
    }
  };

  const handleAnswer = (option: string) => {
    if (option === questions[currentQuestion].answer) setScore(score + 1);
    handleNext();
  };

  return (
    <main 
      className="flex flex-col items-center justify-center min-h-screen p-6 bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{ 
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/background.png')" 
      }}
    >
      <div className="absolute inset-0 z-0 opacity-40 blur-[150px]" style={{ background: "radial-gradient(circle at center, rgba(59, 130, 246, 0.8) 0%, rgba(59, 130, 246, 0.2) 50%, rgba(0, 0, 0, 0) 70%)" }}></div>

      <div className="z-10 w-full flex flex-col items-center justify-center font-sans">
        <h1 className="text-6xl font-extrabold mb-8 text-white tracking-tighter text-center drop-shadow-lg">
          PrismaX Expert Quiz
        </h1>
        
        {!showResult ? (
          <div className="p-10 bg-[#202020]/50 backdrop-blur-md rounded-2xl w-full max-w-3xl border-2 border-blue-500/50 shadow-[0_0_50px_rgba(59,130,246,0.3)]">
            <div className="flex justify-between items-center mb-6">
              <span className="text-[#DFD8D0] font-bold text-lg">Question {currentQuestion + 1} of {questions.length}</span>
              <span className={`text-2xl font-bold ${timeLeft <= 5 ? 'text-red-500' : 'text-blue-400'}`}>Time: {timeLeft}s</span>
            </div>
            
            <p className="text-3xl mb-8 font-bold leading-snug tracking-tight text-[#DFD8D0] drop-shadow-md">
              {questions[currentQuestion].question}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {questions[currentQuestion].options.map((opt) => (
                <button 
                  key={opt} 
                  onClick={() => handleAnswer(opt)} 
                  className="text-left p-5 bg-[#202020]/90 text-[#FFFFFF] rounded-xl transition duration-300 font-semibold text-lg border border-[#DFD8D0]/30 hover:bg-blue-600/80 hover:border-blue-400 hover:scale-[1.02] active:scale-[0.98]"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center p-12 bg-[#202020]/80 backdrop-blur-md rounded-2xl border-2 border-blue-500 shadow-[0_0_60px_rgba(59,130,246,0.4)]">
            <p className="text-4xl font-bold mb-6 text-[#FFFFFF]">Quiz Completed!</p>
            <p className="text-7xl font-extrabold text-[#DFD8D0] mb-8">{score} / {questions.length}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-10 py-4 bg-[#DFD8D0] text-[#202020] rounded-lg hover:bg-[#FFFFFF] transition font-bold text-lg"
            >
              Restart Quiz
            </button>
          </div>
        )}
      </div>
    </main>
  );
}