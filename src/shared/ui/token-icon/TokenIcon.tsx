import { useState } from 'react';
import styles from './TokenIcon.module.scss';

interface TokenIconProps {
  symbol: string;
  cmcId?: number; // ID на CoinMarketCap
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const TokenIcon = ({ symbol, cmcId, size = 'md', className }: TokenIconProps) => {
  const [imageError, setImageError] = useState(false);

  const sizeMap = {
    sm: 24,
    md: 32,
    lg: 40,
  };

  const iconSize = sizeMap[size];

  // Если есть cmcId и нет ошибки загрузки, показываем изображение с CMC
  if (cmcId && !imageError) {
    return (
      <img
        src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${cmcId}.png`}
        alt={symbol}
        className={`${styles.image} ${className || ''}`}
        style={{ width: iconSize, height: iconSize }}
        onError={() => setImageError(true)}
      />
    );
  }

  // Fallback: показываем первую букву символа с градиентом
  const firstChar = symbol.charAt(0).toUpperCase();
  return (
    <div
      className={`${styles.fallback} ${styles[size]} ${className || ''}`}
      style={{ width: iconSize, height: iconSize }}
    >
      {firstChar}
    </div>
  );
};