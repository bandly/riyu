import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  current: number;
  total: number;
  correct: number;
  wrong: number;
}

export const ProgressBar = ({ current, total, correct, wrong }: ProgressBarProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.stats}>
        <span>进度: {current}/{total}</span>
        <span className={styles.correct}>正确: {correct}</span>
        <span className={styles.wrong}>错误: {wrong}</span>
      </div>
      <div className={styles.bar}>
        <div
          className={styles.fill}
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
    </div>
  );
};