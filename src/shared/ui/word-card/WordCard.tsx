import styles from './WordCard.module.scss';

interface WordCardProps {
  index: number;
  word: string;
}

export const WordCard = ({ index, word }: WordCardProps) => {
  return (
    <div className={styles.wordCard}>
      <span className={styles.index}>{index}</span>
      <span className={styles.word}>{word}</span>
    </div>
  );
};