import { useTranslation } from 'react-i18next';
import { useTelegram } from '@/app/providers/telegram-provider';
import { BuySellToggle } from '@/features/buy-sell-toggle/ui/BuySellToggle';
import { TokenAddressInput } from '@/features/token-address-input/ui/TokenAddressInput';
import { AmountInput } from '@/features/amount-input/ui/AmountInput';
import { TradeSummary } from '@/features/trade-summary/ui/TradeSummary';
import { TradeBottomNav } from '@/widgets/trade-bottom-nav/ui/TradeBottomNav';
import { Icon } from '@/shared/ui/icon/Icon';
import { useTradePage } from '../model/useTradePage';
import styles from './TradePage.module.scss';

export const TradePage = () => {
  const { t } = useTranslation('trade');
  const { webApp } = useTelegram();
  const {
    side,
    setSide,
    tokenMint,
    setTokenMint,
    amountSol,
    setAmountSol,
    quote,
    loading,
    executing,
    availableSol,
    handleExecute,
    handleBack,
    tokenInfo,
    validationError,
  } = useTradePage();

  const isQuoteValid = quote && !validationError;

  return (
    <div className={styles.page}>
      <div className={styles.backgroundEffects}>
        <div className={styles.glow1} />
        <div className={styles.glow2} />
      </div>

      <header className={styles.header}>
        <button onClick={handleBack} className={styles.backButton}>
          <Icon name="MdArrowBackIosNew" size="md" />
        </button>
        <h1 className={styles.title}>{t('executeTrade')}</h1>
        <div className={styles.placeholder} />
      </header>

      <main className={styles.content}>
        <BuySellToggle value={side} onChange={setSide} />

        <TokenAddressInput
          value={tokenMint}
          onChange={setTokenMint}
          //@ts-ignore
          error={validationError}
          tokenSymbol={tokenInfo?.symbol}
        />

        <AmountInput
          value={amountSol}
          onChange={setAmountSol}
          max={availableSol}
        />

        <div className={styles.advanced}>
          <button className={styles.advancedButton}>
            <span>{t('advancedOptions')}</span>
            <div className={styles.advancedInfo}>
              <span>{t('autoSlippage')}</span>
              <Icon name="MdChevronRight" size="md" />
            </div>
          </button>
        </div>

        {loading && <div className={styles.loading}>{t('loading')}</div>}
        {isQuoteValid && <TradeSummary quote={quote} tokenSymbol={tokenInfo?.symbol} />}
        {validationError && <div className={styles.error}>{validationError}</div>}
      </main>

      <div className={styles.bottomBar}>
        <div className={styles.gradient} />
        <button
          className={`${styles.executeButton} ${side === 'buy' ? styles.buy : styles.sell}`}
          onClick={handleExecute}
          disabled={executing || !isQuoteValid || amountSol <= 0}
        >
          <Icon name={side === 'buy' ? 'MdTrendingUp' : 'MdTrendingDown'} size="md" />
          <span>
            {executing
              ? t('executing')
              : side === 'buy'
              ? t('executeBuy')
              : t('executeSell')}
          </span>
        </button>
        <TradeBottomNav />
      </div>
    </div>
  );
};