import type { TrainingMode } from '../hooks/useTraining';
import type { Kana } from '../data/kana';
import { OptionButton } from './OptionButton';
import { ProgressBar } from './ProgressBar';
import styles from './TrainingCard.module.css';

interface TrainingCardProps {
  mode: TrainingMode;
  currentQuestion: Kana | null;
  options: string[];
  correctAnswer: string;
  currentIndex: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  selectedAnswer: string | null;
  isAnswered: boolean;
  isFinished: boolean;
  onSelectAnswer: (answer: string) => void;
  onNext: () => void;
  onRestart: () => void;
  onSpeak: (text: string) => void;
  onBack: () => void;
}

export const TrainingCard = ({
  mode,
  currentQuestion,
  options,
  correctAnswer,
  currentIndex,
  totalQuestions,
  correctCount,
  wrongCount,
  selectedAnswer,
  isAnswered,
  isFinished,
  onSelectAnswer,
  onNext,
  onRestart,
  onSpeak,
  onBack,
}: TrainingCardProps) => {
  if (isFinished) {
    const accuracy = Math.round((correctCount / totalQuestions) * 100);
    return (
      <div className={styles.container}>
        <h2 className={styles.resultTitle}>训练完成!</h2>
        <div className={styles.resultStats}>
          <p>正确: {correctCount}</p>
          <p>错误: {wrongCount}</p>
          <p className={styles.accuracy}>正确率: {accuracy}%</p>
        </div>
        <div className={styles.resultButtons}>
          <button className={styles.restartButton} onClick={onRestart}>
            再练一次
          </button>
          <button className={styles.backButton} onClick={onBack}>
            返回首页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <ProgressBar
        current={currentIndex + 1}
        total={totalQuestions}
        correct={correctCount}
        wrong={wrongCount}
      />

      <div className={styles.questionArea}>
        {mode === 'listen' ? (
          <button
            className={styles.playButton}
            onClick={() => currentQuestion && onSpeak(currentQuestion.hiragana)}
          >
            🔊 播放发音
          </button>
        ) : (
          <div className={styles.kanaDisplay}>
            <span className={styles.hiragana}>{currentQuestion?.hiragana}</span>
            <span className={styles.katakana}>{currentQuestion?.katakana}</span>
          </div>
        )}
      </div>

      <div className={styles.optionsGrid}>
        {options.map((option, index) => (
          <OptionButton
            key={index}
            option={option}
            isSelected={selectedAnswer === option}
            isCorrect={option === correctAnswer}
            isAnswered={isAnswered}
            onClick={() => onSelectAnswer(option)}
          />
        ))}
      </div>

      {isAnswered && (
        <button className={styles.nextButton} onClick={onNext}>
          下一题
        </button>
      )}

      <button className={styles.backLink} onClick={onBack}>
        返回首页
      </button>
    </div>
  );
};