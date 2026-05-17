import React from 'react';
import { TradeQuoteResponse } from '@/entities/trade/model/types';
import styles from './TradeSummary.module.scss';

interface TradeSummaryProps {
  quote: TradeQuoteResponse | null;
  tokenSymbol?: string;
}

export const TradeSummary: React.FC<TradeSummaryProps> = ({ quote, tokenSymbol }) => {
  if (!quote) return null;

  const outputAmount = parseFloat(quote.outputAmount);
  const priceImpact = quote.priceImpact * 100;
  const feeSol = parseFloat(quote.fee) || 0;

  return (
    <div className={styles.container}>
      <div className={styles.row}>
        <span className={styles.label}>Est. received</span>
        <span className={styles.value}>
          {outputAmount.toFixed(6)} {tokenSymbol || 'TOKEN'}
        </span>
      </div>
      <div className={styles.row}>
        <span className={styles.label}>Price impact</span>
        <span className={styles.value}>{priceImpact.toFixed(2)}%</span>
      </div>
      <div className={styles.row}>
        <span className={styles.label}>Network fee</span>
        <span className={styles.value}>{feeSol.toFixed(6)} SOL</span>
      </div>
      <div className={styles.row}>
        <span className={styles.label}>Router</span>
        <span className={styles.value}>{quote.router}</span>
      </div>
    </div>
  );
};