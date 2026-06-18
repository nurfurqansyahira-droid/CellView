import React, { useState } from "react";
import { Flashcard, QuizQuestion } from "../types";
import { Check, ClipboardList, Award, HelpCircle, ArrowRight, RotateCcw, ThumbsUp, Flame, Play, Star } from "lucide-react";

interface InteractiveLearningProps {
  onQuizPass: (score: number) => void;
  completedQuizzesCount: number;
}

const FLASHCARDS_DATA: Flashcard[] = [
  {
    id: "fc1",
    question: "What is the primary physical function of the cellulose Cell Wall in plant cells?",
    answer: "To provide absolute rigidity, structural defense, and prevent the cell from exploding (lysis) when absorbing water under massive hypotonic osmotic pressure.",
    category: "Botanical Cytology"
  },
  {
    id: "fc2",
    question: "How do Scanning Electron Microscopy (SEM) and Transmission Electron Microscopy (TEM) differ fundamentally?",
    answer: "SEM scans the surface of a metal-coated specimen to produce highly dimensional 3D topological portraits. TEM shoots high-voltage electron beams *through* ultra-thin slices (60-90 nm) to expose cross-sectional internal organelle structures.",
    category: "Microscopy Physics"
  },
  {
    id: "fc3",
    question: "Why do red blood cells (erythrocytes) naturally develop a central biconcave pallor?",
    answer: "Because they maturely eject their nucleus first to maximize space for hemoglobin oxygen loading. This creates a thinner center (1 µm) than rim (2 µm), which diffuses oxygen 40% faster!",
    category: "Erythrocyte Physiology"
  },
  {
    id: "fc4",
    question: "What chemical binds AT-rich DNA double-strands to produce a radiant blue color under fluorescent microscopes?",
    answer: "DAPI (4',6-diamidino-2-phenylindole) staining. Perfect for highlighting nuclear locations under UV excitation filters.",
    category: "Histological Staining"
  },
  {
    id: "fc5",
    question: "What molecular motor protein is mainly responsible for the fast cytoplasmic streaming (cyclosis) of chloroplasts?",
    answer: "Myosins (specifically Class XI plant myosins) traveling along internal actin cytoskeleton tracks like motorized subways.",
    category: "Molecular Motors"
  }
];

const MC_QUIZ_DATA: QuizQuestion[] = [
  {
    id: "q1",
    question: "Which of the following microscopy techniques allows biologists to inspect dynamic, living cells in real-time WITHOUT chemical stains?",
    options: [
      "Phase Contrast Microscopy",
      "Scanning Electron Microscopy (SEM)",
      "Transmission Electron Microscopy (TEM)",
      "Fluorescence Immunostaining"
    ],
    correctIndex: 0,
    explanation: "Phase Contrast utilizes slight phase differences in light rays passing through living structures. Since stain chemicals are often toxic and kill cells, Phase Contrast is the premier method for live cell biology.",
    category: "Imaging Systems"
  },
  {
    id: "q2",
    question: "What is the specific biological purpose of folding the inner mitochondrial membrane into cristae shelves?",
    options: [
      "To store genomic mitochondrial DNA blocks",
      "To massively increase the surface area available for Electron Transport Chains and ATP Synthase complexes",
      "To prevent toxic metabolic waste leakage into the cytosol",
      "To accelerate ribosomal translation of outer cell proteins"
    ],
    correctIndex: 1,
    explanation: "By repeating fine folds (cristae), the mitochondrion packs a huge physical membrane surface area into a tiny space. This hosts hundreds of thousands of oxidative phosphorylation complexes, boosting cellular ATP potential.",
    category: "Organelles"
  },
  {
    id: "q3",
    question: "Under a fluorescence microscope, red signals signify MAP2 markers. What cytoplasmic structure are you resolving?",
    options: [
      "Actin active spines",
      "Mitochondrial outer walls",
      "Microtubules stabilizing dendritic shafts of axons",
      "Ribosome factory centers"
    ],
    correctIndex: 2,
    explanation: "Anti-MAP2 antibodies identify Microtubule-Associated Protein 2 which specifically reinforces and stabilizes microtubules within dendritic structures of neuronal pipelines.",
    category: "Neuro-histology"
  },
  {
    id: "q4",
    question: "When a sentinel Macrophage pursues and engulfs a toxic bacterium, what metabolic sequence handles destruction?",
    options: [
      "Mitotic spindle alignment and chromatid splitting",
      "Clathrin-mediated endosome secretion directly into bloodstream",
      "The primary phagosome vacuole fuses directly with acidic lysosome vesicles",
      "The golgi apparatus packages and stores bacterial strands"
    ],
    correctIndex: 3,
    explanation: "Engulfed bacteria are sequestered in a protective vesicle called a phagosome. This fuses with hydrolytic lysosomes loaded with acidic degradative enzymes, chemically shredding the invader.",
    category: "Immunological Defense"
  }
];

export default function InteractiveLearning({
  onQuizPass,
  completedQuizzesCount
}: InteractiveLearningProps) {
  const [activeTab, setActiveTab] = useState<"flashcards" | "labeling" | "quizzes">("flashcards");

  // Flashcards State
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quizzes State
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizSelectedAnswer, setQuizSelectedAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  // Labeling Mini Game States
  const [labelGameStarted, setLabelGameStarted] = useState(false);
  const [activeLabelQuest, setActiveLabelQuest] = useState<number>(0);
  const [labelFinished, setLabelFinished] = useState(false);
  const [labelMistakes, setLabelMistakes] = useState(0);
  const [labelSelected, setLabelSelected] = useState<string | null>(null);

  const labelingQuests = [
    {
      highlight: "A nucleated sphere containing DNA wrapped in chromosomes",
      options: ["Nucleus", "Mitochondria", "Cell Wall", "Ribosome"],
      correct: "Nucleus",
      tip: "Stains brilliant blue under DAPI and coordinates all biological functions."
    },
    {
      highlight: "Rigid outer cellulose boundary keeping organic cells safe from hydraulic lysis",
      options: ["Cell Membrane", "Cell Wall", "Golgi Body", "Chloroplast"],
      correct: "Cell Wall",
      tip: "Specific to plant grids, maintaining structural columns higher."
    },
    {
      highlight: "Double membrane energy producing engines showing internal cristae folds",
      options: ["Lysosomes", "Vacuoles", "Mitochondria", "Endoplasmic Reticulum"],
      correct: "Mitochondria",
      tip: "Uses aerobic phosphorylation pathways to yield ATP currencies."
    },
    {
      highlight: "Coin-like stacked grana executing photosynthetic oxygen release in plants",
      options: ["Ribosome", "Chloroplast", "Nucleolus", "Cytoplasm"],
      correct: "Chloroplast",
      tip: "Contains chlorophyll pigments capturing solar wave radiations."
    }
  ];

  // Logic functions
  const handleNextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCardIndex((prev) => (prev + 1) % FLASHCARDS_DATA.length);
    }, 150);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCardIndex((prev) => (prev - 1 + FLASHCARDS_DATA.length) % FLASHCARDS_DATA.length);
    }, 150);
  };

  const handleSelectQuizAnswer = (idx: number) => {
    if (quizSubmitted) return;
    setQuizSelectedAnswer(idx);
  };

  const handleSubmitQuizAnswer = () => {
    if (quizSelectedAnswer === null || quizSubmitted) return;
    setQuizSubmitted(true);
    if (quizSelectedAnswer === MC_QUIZ_DATA[quizIndex].correctIndex) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuizQuestion = () => {
    setQuizSelectedAnswer(null);
    setQuizSubmitted(false);
    if (quizIndex < MC_QUIZ_DATA.length - 1) {
      setQuizIndex((prev) => prev + 1);
    } else {
      setQuizComplete(true);
      // Report XP / passes up
      onQuizPass(quizScore);
    }
  };

  const restartQuiz = () => {
    setQuizIndex(0);
    setQuizScore(0);
    setQuizSelectedAnswer(null);
    setQuizSubmitted(false);
    setQuizComplete(false);
    setQuizStarted(true);
  };

  const handleLabelAnswer = (opt: string) => {
    if (labelSelected) return;
    setLabelSelected(opt);
    const correct = opt === labelingQuests[activeLabelQuest].correct;
    if (!correct) {
      setLabelMistakes((p) => p + 1);
    }
  };

  const handleNextLabelQuest = () => {
    setLabelSelected(null);
    if (activeLabelQuest < labelingQuests.length - 1) {
      setActiveLabelQuest((p) => p + 1);
    } else {
      setLabelFinished(true);
      if (labelMistakes === 0) {
        onQuizPass(4); // perfect mark counts as pass
      }
    }
  };

  const restartLabeling = () => {
    setActiveLabelQuest(0);
    setLabelMistakes(0);
    setLabelSelected(null);
    setLabelFinished(false);
    setLabelGameStarted(true);
  };

  return (
    <div className="py-2 transition-all duration-200" id="interactive-learning-suite">
      
      {/* Sub Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <span className="h-6 w-1.5 bg-blue-600 rounded-full"></span>
            <span>Interactive Bio-Learning Centre</span>
          </h2>
          <p className="text-slate-500 mt-1 dark:text-slate-400 text-sm">
            Hone active-recall skills and verify histological diagnostic logic.
          </p>
        </div>

        {/* Tab Actions */}
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl space-x-1">
          <button
            onClick={() => setActiveTab("flashcards")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all ${
              activeTab === "flashcards"
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-200 shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
            }`}
          >
            Flashcards Study
          </button>
          <button
            onClick={() => setActiveTab("labeling")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all ${
              activeTab === "labeling"
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-200 shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
            }`}
          >
            Label Highlight Game
          </button>
          <button
            onClick={() => setActiveTab("quizzes")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all ${
              activeTab === "quizzes"
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-200 shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
            }`}
          >
            Quizzes Sandbox
          </button>
        </div>
      </div>

      {/* 1. Flashcards Suite */}
      {activeTab === "flashcards" && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-center">
            <span className="text-xs uppercase font-bold tracking-widest text-slate-400">Recall Deck ({cardIndex + 1}/{FLASHCARDS_DATA.length})</span>
          </div>

          {/* Flip Container */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className={`relative min-h-[220px] md:min-h-[260px] bg-white dark:bg-slate-800 border-2 rounded-2xl p-6 flex flex-col justify-between items-center text-center cursor-pointer select-none transition-all duration-300 transform md:hover:scale-[1.01] shadow-lg ${
              isFlipped 
                ? "border-emerald-500/40 dark:border-emerald-400/30 shadow-emerald-500/5 bg-emerald-500/[0.01]" 
                : "border-slate-200 dark:border-slate-700 hover:border-slate-300 shadow-slate-200/50"
            }`}
          >
            <div className="w-full flex justify-between text-[10px] font-mono font-bold uppercase text-slate-400">
              <span>{FLASHCARDS_DATA[cardIndex].category}</span>
              <span className="text-blue-500 flex items-center space-x-1">
                <Star className="h-3 w-3 fill-blue-500" />
                <span>Recall Challenge</span>
              </span>
            </div>

            <div className="my-auto max-w-lg">
              {isFlipped ? (
                <div className="space-y-2 animate-fade-in text-left">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600">Verified Answer</span>
                  <p className="text-slate-700 dark:text-slate-250 text-sm md:text-base leading-relaxed font-sans">{FLASHCARDS_DATA[cardIndex].answer}</p>
                </div>
              ) : (
                <div className="space-y-2 animate-fade-in">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-500">Target Question</span>
                  <p className="text-slate-900 dark:text-white text-base md:text-lg font-bold tracking-tight leading-relaxed">{FLASHCARDS_DATA[cardIndex].question}</p>
                </div>
              )}
            </div>

            <span className="text-[10px] font-bold text-slate-400 font-mono">
              {isFlipped ? "⚡ CLICK TO SEE QUESTION" : "👁️ CLICK TO FLIP AND VET ANSWER"}
            </span>
          </div>

          {/* Flashcard navigation buttons */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevCard}
              className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 cursor-pointer transition-all"
            >
              Previous Card
            </button>
            <button
              onClick={handleNextCard}
              className="px-5 py-2 bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold rounded-xl shadow-md cursor-pointer transition-all"
            >
              Next Card
            </button>
          </div>
        </div>
      )}

      {/* 2. Labeling Highlight Game */}
      {activeTab === "labeling" && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-md space-y-6">
          {!labelGameStarted && !labelFinished ? (
            <div className="text-center py-6 space-y-4">
              <Award className="h-12 w-12 text-teal-600 dark:text-teal-400 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Ultrastructure diagnostic matching game</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                Test your cellular terminology speed. Match descriptions to the correct organelle terms perfectly to earn rewards.
              </p>
              <button
                onClick={() => setLabelGameStarted(true)}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer transition-all"
              >
                Launch Diagnostic Matching
              </button>
            </div>
          ) : labelFinished ? (
            <div className="text-center py-6 space-y-4 animate-fade-in">
              <ThumbsUp className="h-12 w-12 text-emerald-600 mx-auto" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Matching complete!</h3>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl inline-block">
                <span className="text-xs uppercase text-slate-400 font-bold block">Status result</span>
                <span className="text-lg font-extrabold text-slate-800 dark:text-white">
                  {labelMistakes === 0 ? "🏆 perfect diagnostic score!" : `${labelMistakes} mistakes reported`}
                </span>
              </div>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                {labelMistakes === 0 
                  ? "Flawless score reported up! You unlocked the 'Clotting Analyst' scientific credit." 
                  : "Keep studying to master all organelle structures."}
              </p>
              <button
                onClick={restartLabeling}
                className="px-5 py-2 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
              >
                Retry Matching Game
              </button>
            </div>
          ) : (
            <div className="space-y-5 animate-fade-in">
              <div className="flex items-center justify-between border-b pb-3 mb-2 dark:border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">Diagnosing: {activeLabelQuest + 1} of {labelingQuests.length}</span>
                <span className="text-[10px] font-mono text-red-500 font-bold flex items-center space-x-1">
                  <Flame className="h-3 w-3" />
                  <span>Mistakes: {labelMistakes}</span>
                </span>
              </div>

              {/* Quest description block */}
              <div className="p-5 bg-teal-50 dark:bg-slate-850 border border-teal-500/10 rounded-2xl">
                <span className="text-[9px] uppercase font-bold tracking-widest text-teal-600 block mb-1">Interactive task detail</span>
                <p className="text-sm md:text-base text-slate-800 dark:text-slate-200 font-semibold leading-relaxed">
                  "Target highlights: <span className="text-teal-700 dark:text-teal-300 underline underline-offset-4 decoration-2">{labelingQuests[activeLabelQuest].highlight}</span>"
                </p>
                <p className="text-[10px] font-medium text-slate-400 mt-2 italic">Histology Hint: {labelingQuests[activeLabelQuest].tip}</p>
              </div>

              {/* Option blocks */}
              <div className="grid grid-cols-2 gap-3.5">
                {labelingQuests[activeLabelQuest].options.map((option) => {
                  const isSubmitted = labelSelected !== null;
                  const isCorrect = option === labelingQuests[activeLabelQuest].correct;
                  const isThisSelected = labelSelected === option;

                  let cardStyle = "border-slate-200 dark:border-slate-800 hover:border-slate-300 hover:bg-slate-50/50";
                  if (isSubmitted) {
                    if (isCorrect) {
                      cardStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-bold pointer-events-none";
                    } else if (isThisSelected) {
                      cardStyle = "border-red-500 bg-red-500/10 text-red-800 dark:text-red-300 pointer-events-none";
                    } else {
                      cardStyle = "opacity-40 border-slate-200 dark:border-slate-800 pointer-events-none";
                    }
                  }

                  return (
                    <button
                      key={option}
                      onClick={() => handleLabelAnswer(option)}
                      className={`p-3.5 border-2 rounded-xl text-xs font-semibold cursor-pointer text-center select-none transition-all ${cardStyle}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {/* Confirm / Continue Actions */}
              {labelSelected !== null && (
                <div className="flex justify-end pt-2">
                  <button
                    onClick={handleNextLabelQuest}
                    className="px-5 py-2 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center space-x-1"
                  >
                    <span>Continue Study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 3. Quiz Module */}
      {activeTab === "quizzes" && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-md">
          {!quizStarted && !quizComplete ? (
            <div className="text-center py-6 space-y-4">
              <ClipboardList className="h-12 w-12 text-blue-600 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Undergraduate Cytology Exam Prep</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Test your mastery of diagnostic histology, microscope physical theories, staining methodologies, and subcellular structures.
              </p>
              <button
                onClick={() => setQuizStarted(true)}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer"
              >
                Launch Exam Sandbox ({MC_QUIZ_DATA.length} core questions)
              </button>
            </div>
          ) : quizComplete ? (
            <div className="text-center py-6 space-y-4">
              <Award className="h-12 w-12 text-yellow-500 mx-auto animate-bounce" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Exam completed successfully</h3>
              <div className="p-5 bg-indigo-50 dark:bg-indigo-950/20 rounded-2xl inline-block border border-indigo-150">
                <span className="text-xs uppercase text-indigo-500 font-semibold block">Total Exam Score</span>
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {quizScore} / {MC_QUIZ_DATA.length}
                </span>
                <p className="text-[10px] font-mono text-slate-400 mt-1">Accuracy: {((quizScore / MC_QUIZ_DATA.length) * 100).toFixed(0)}%</p>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                {quizScore >= 3 
                  ? "Great job! Your performance has tracked biological milestones successfully." 
                  : "Keep studying of micrograph details and attempt again!"}
              </p>
              <button
                onClick={restartQuiz}
                className="px-5 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-50 cursor-pointer"
              >
                Restart Exam Prep
              </button>
            </div>
          ) : (
            <div className="space-y-5 animate-fade-in">
              <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
                <span className="text-[10px] uppercase font-bold font-mono text-slate-400">Exam item: {quizIndex + 1} of {MC_QUIZ_DATA.length}</span>
                <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                  Score: {quizScore}
                </span>
              </div>

              {/* Main question */}
              <div>
                <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase">Interactive Question</span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1 leading-relaxed">
                  {MC_QUIZ_DATA[quizIndex].question}
                </h4>
              </div>

              {/* Options lists */}
              <div className="space-y-2 pt-1">
                {MC_QUIZ_DATA[quizIndex].options.map((opt, idx) => {
                  const isSelected = quizSelectedAnswer === idx;
                  const isCorrectAnswer = MC_QUIZ_DATA[quizIndex].correctIndex === idx;

                  let buttonStyle = "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700";
                  if (isSelected && !quizSubmitted) {
                    buttonStyle = "border-indigo-600 dark:border-indigo-400 ring-2 ring-indigo-500/20";
                  } else if (quizSubmitted) {
                    if (isCorrectAnswer) {
                      buttonStyle = "border-emerald-500 bg-emerald-500/10 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-300 font-bold";
                    } else if (isSelected) {
                      buttonStyle = "border-red-500 bg-red-500/10 dark:bg-red-950/20 text-red-700 dark:text-red-400";
                    } else {
                      buttonStyle = "opacity-40 border-slate-200 dark:border-slate-800";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectQuizAnswer(idx)}
                      className={`w-full p-3.5 border-2 rounded-xl text-xs font-semibold text-left select-none cursor-pointer transition-all ${buttonStyle}`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{opt}</span>
                        {quizSubmitted && isCorrectAnswer && (
                          <Check className="h-4 w-4 text-emerald-600" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Rationale explanation box when submitted */}
              {quizSubmitted && (
                <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border rounded-xl border-slate-100 dark:border-slate-800/80 animate-fade-in text-xs leading-relaxed space-y-1">
                  <span className="font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest text-[9px] block">Scientific Rationale</span>
                  <p className="text-slate-700 dark:text-slate-300">{MC_QUIZ_DATA[quizIndex].explanation}</p>
                </div>
              )}

              {/* Submission actions */}
              <div className="flex justify-end pt-2">
                {!quizSubmitted ? (
                  <button
                    onClick={handleSubmitQuizAnswer}
                    disabled={quizSelectedAnswer === null}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md ${
                      quizSelectedAnswer !== null
                        ? "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                        : "bg-slate-100 text-slate-400 border border-slate-200 pointer-events-none"
                    }`}
                  >
                    Submit Diagnostic Answer
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuizQuestion}
                    className="px-5 py-2.5 bg-slate-900 dark:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 hover:bg-slate-800 shadow-md cursor-pointer"
                  >
                    <span>{quizIndex === MC_QUIZ_DATA.length - 1 ? "Check score" : "Next Question"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
