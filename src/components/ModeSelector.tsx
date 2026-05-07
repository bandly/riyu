import styles from './ModeSelector.module.css';
import type { TrainingMode } from '../hooks/useTraining';

interface ModeSelectorProps {
  onSelectMode: (mode: TrainingMode) => void;
}

export const ModeSelector = ({ onSelectMode }: ModeSelectorProps) => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>日语50音图训练</h1>
      <p className={styles.subtitle}>选择训练模式</p>
      <div className={styles.buttons}>
        <button
          className={styles.modeButton}
          onClick={() => onSelectMode('listen')}
        >
          <span className={styles.modeIcon}>🔊</span>
          <span className={styles.modeName}>听音选假名</span>
          <span className={styles.modeDesc}>播放发音，选择正确的假名</span>
        </button>
        <button
          className={styles.modeButton}
          onClick={() => onSelectMode('read')}
        >
          <span className={styles.modeIcon}>📖</span>
          <span className={styles.modeName}>看假名选发音</span>
          <span className={styles.modeDesc}>显示假名，选择正确的罗马音</span>
        </button>
      </div>
    </div>
  );
};