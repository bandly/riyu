import { useState, useCallback, useMemo } from 'react';
import type { Kana } from '../data/kana';
import { allKana } from '../data/kana';

export type TrainingMode = 'listen' | 'read';

interface TrainingState {
  currentQuestion: Kana | null;
  options: string[];
  correctAnswer: string;
  currentIndex: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  isFinished: boolean;
  selectedAnswer: string | null;
  isAnswered: boolean;
}

export const useTraining = (
  mode: TrainingMode,
  questionCount: number = 20,
  categories?: Kana['category'][]
) => {
  const questions = useMemo(() => {
    let filteredKana = categories
      ? allKana.filter(k => categories.includes(k.category))
      : allKana;

    const shuffled = [...filteredKana].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, questionCount);
  }, [questionCount, categories]);

  const [state, setState] = useState<TrainingState>(() => ({
    currentQuestion: questions[0] || null,
    options: generateOptions(questions[0], mode, questions),
    correctAnswer: getCorrectAnswer(questions[0], mode),
    currentIndex: 0,
    totalQuestions: questions.length,
    correctCount: 0,
    wrongCount: 0,
    isFinished: false,
    selectedAnswer: null,
    isAnswered: false,
  }));

  const selectAnswer = useCallback((answer: string) => {
    if (state.isAnswered) return;

    const isCorrect = answer === state.correctAnswer;
    setState(prev => ({
      ...prev,
      selectedAnswer: answer,
      isAnswered: true,
      correctCount: isCorrect ? prev.correctCount + 1 : prev.correctCount,
      wrongCount: isCorrect ? prev.wrongCount : prev.wrongCount + 1,
    }));
  }, [state.isAnswered, state.correctAnswer]);

  const nextQuestion = useCallback(() => {
    const nextIndex = state.currentIndex + 1;
    if (nextIndex >= state.totalQuestions) {
      setState(prev => ({ ...prev, isFinished: true }));
      return;
    }

    const nextQuestion = questions[nextIndex];
    setState({
      currentQuestion: nextQuestion,
      options: generateOptions(nextQuestion, mode, questions),
      correctAnswer: getCorrectAnswer(nextQuestion, mode),
      currentIndex: nextIndex,
      totalQuestions: questions.length,
      correctCount: state.correctCount,
      wrongCount: state.wrongCount,
      isFinished: false,
      selectedAnswer: null,
      isAnswered: false,
    });
  }, [state.currentIndex, state.totalQuestions, state.correctCount, state.wrongCount, questions, mode]);

  const restart = useCallback(() => {
    const newQuestions = [...allKana]
      .filter(k => categories ? categories.includes(k.category) : true)
      .sort(() => Math.random() - 0.5)
      .slice(0, questionCount);

    setState({
      currentQuestion: newQuestions[0] || null,
      options: generateOptions(newQuestions[0], mode, newQuestions),
      correctAnswer: getCorrectAnswer(newQuestions[0], mode),
      currentIndex: 0,
      totalQuestions: newQuestions.length,
      correctCount: 0,
      wrongCount: 0,
      isFinished: false,
      selectedAnswer: null,
      isAnswered: false,
    });
  }, [mode, questionCount, categories]);

  return {
    ...state,
    selectAnswer,
    nextQuestion,
    restart,
  };
};

function getCorrectAnswer(kana: Kana | null, mode: TrainingMode): string {
  if (!kana) return '';
  // 听音选假名模式，返回假名（默认显示平假名）
  // 看假名选发音模式，返回罗马音
  return mode === 'listen' ? kana.hiragana : kana.romaji;
}

function generateOptions(kana: Kana | null, mode: TrainingMode, pool: Kana[]): string[] {
  if (!kana) return [];

  const correctAnswer = getCorrectAnswer(kana, mode);
  const otherKana = pool.filter(k => k !== kana);

  // 随机选择3个干扰项
  const shuffled = otherKana.sort(() => Math.random() - 0.5);
  const wrongAnswers = shuffled.slice(0, 3).map(k => getCorrectAnswer(k, mode));

  // 合并正确答案和干扰项，然后随机排序
  const allOptions = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);
  return allOptions;
}