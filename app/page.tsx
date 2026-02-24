'use client';

import Image from 'next/image';
import { useState } from 'react';
import { personalities, questions, type Personality } from './types';

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality['id'][]>([]);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState<Personality | null>(null);

  const handleAnswer = (personalityId: Personality['id']) => {
    const newAnswers = [...answers, personalityId];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (finalAnswers: Personality['id'][]) => {
    const counts: Record<Personality['id'], number> = {
      'bold-adventurer': 0,
      'social-butterfly': 0,
      'indulgent-treat': 0,
    };

    // Count each personality's appearances
    finalAnswers.forEach((id) => {
      counts[id]++;
    });

    // Find the winning personality
    let maxCount = 0;
    let winner: Personality['id'] = 'bold-adventurer';

    for (const [personalityId, count] of Object.entries(counts)) {
      if (count > maxCount) {
        maxCount = count;
        winner = personalityId as Personality['id'];
      }
    }

    setResult(personalities.find((p) => p.id === winner) || personalities[0]);
    setShowResult(true);
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
    setResult(null);
  };

  if (showResult && result) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <div className="bg-[#fff9f0] rounded-[20px] p-8 md:p-12 shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-[#5c4033] mb-6 text-center">
              Your Coffee Personality
            </h2>
            <div className="text-center space-y-6">
              <div className="relative w-64 h-64 mx-auto rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={result.image}
                  alt={result.coffee}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-[#d4a574] mb-2">
                  {result.name}
                </p>
                <p className="text-5xl md:text-6xl mb-4">☕</p>
                <p className="text-xl md:text-2xl text-[#5c4033] mb-2">
                  {result.coffee}
                </p>
                <p className="text-lg text-[#8b6f47] italic">
                  "{result.tagline}"
                </p>
              </div>
              <button
                onClick={handleRetake}
                className="mt-8 px-8 py-4 bg-[#d4a574] hover:bg-[#c49464] text-white font-bold rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Retake Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-[#fff9f0] rounded-[20px] p-6 md:p-10 shadow-xl">
          {/* Progress indicator */}
          <div className="mb-8">
            <p className="text-center text-[#8b6f47] font-semibold mb-4">
              Question {currentQuestion + 1} of {questions.length}
            </p>
            <div className="flex justify-center gap-2">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 w-2 rounded-full transition-all ${
                    index < currentQuestion
                      ? 'bg-[#d4a574]'
                      : index === currentQuestion
                      ? 'bg-[#d4a574] w-8'
                      : 'bg-[#e8d5c4]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Question */}
          <h2 className="text-xl md:text-2xl font-bold text-[#5c4033] mb-8 text-center leading-relaxed">
            {question.text}
          </h2>

          {/* Answer options */}
          <div className="space-y-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.personalityId)}
                className="w-full text-left px-6 py-5 bg-white hover:bg-[#f5e6d3] text-[#5c4033] rounded-2xl transition-all shadow-md hover:shadow-lg flex items-center gap-4 border-2 border-transparent hover:border-[#d4a574]"
              >
                <span className="text-3xl">{option.icon}</span>
                <span className="font-semibold text-lg">{option.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
