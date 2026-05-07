import styles from './OptionButton.module.css';

interface OptionButtonProps {
  option: string;
  isSelected: boolean;
  isCorrect: boolean;
  isAnswered: boolean;
  onClick: () => void;
}

export const OptionButton = ({
  option,
  isSelected,
  isCorrect,
  isAnswered,
  onClick,
}: OptionButtonProps) => {
  let buttonClass = styles.button;

  if (isAnswered) {
    if (isCorrect) {
      buttonClass = styles.correct;
    } else if (isSelected && !isCorrect) {
      buttonClass = styles.wrong;
    }
  }

  return (
    <button
      className={buttonClass}
      onClick={onClick}
      disabled={isAnswered}
    >
      {option}
    </button>
  );
};