import styles from './ProgressBar.module.scss';

interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  className?: string;
}

export const ProgressBar = ({ value, max, color, className }: ProgressBarProps) => {
  const percent = Math.min(100, (value / max) * 100);
  return (
    <div className={`${styles.progressBar} ${className || ''}`}>
      <div
        className={styles.fill}
        style={{ width: `${percent}%`, backgroundColor: color }}
      />
    </div>
  );
};