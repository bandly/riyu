import { useState } from 'react';
import type { TrainingMode } from './hooks/useTraining';
import { useTraining } from './hooks/useTraining';
import { useSpeech } from './hooks/useSpeech';
import { ModeSelector } from './components/ModeSelector';
import { TrainingCard } from './components/TrainingCard';
import './App.css';

function App() {
  const [mode, setMode] = useState<TrainingMode | null>(null);
  const { speak } = useSpeech();
  const training = useTraining(mode || 'listen', 20);

  const handleSelectMode = (selectedMode: TrainingMode) => {
    setMode(selectedMode);
  };

  const handleBack = () => {
    setMode(null);
    training.restart();
  };

  if (!mode) {
    return <ModeSelector onSelectMode={handleSelectMode} />;
  }

  return (
    <TrainingCard
      mode={mode}
      currentQuestion={training.currentQuestion}
      options={training.options}
      correctAnswer={training.correctAnswer}
      currentIndex={training.currentIndex}
      totalQuestions={training.totalQuestions}
      correctCount={training.correctCount}
      wrongCount={training.wrongCount}
      selectedAnswer={training.selectedAnswer}
      isAnswered={training.isAnswered}
      isFinished={training.isFinished}
      onSelectAnswer={training.selectAnswer}
      onNext={training.nextQuestion}
      onRestart={training.restart}
      onSpeak={speak}
      onBack={handleBack}
    />
  );
}

export default App;