import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTelegram } from '@/app/providers/telegram-provider';
import { Card } from '@/shared/ui/card/Card';
import { Icon } from '@/shared/ui/icon/Icon';
import { TokenIcon } from '@/shared/ui/token-icon/TokenIcon';
import { Position } from '@/entities/portfolio/model/types';
import styles from './PositionCard.module.scss';

interface PositionCardProps {
  position: Position;
}

export const PositionCard = ({ position }: PositionCardProps) => {
  const { t } = useTranslation('portfolio');
  const { webApp } = useTelegram();
  const navigate = useNavigate();
  const isPositive = position.pnlPercent >= 0;

  const handleSell = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    navigate('/trade', {
      state: {
        tokenAddress: position.tokenAddress,
        side: 'sell',
        amount: position.valueCurrent,
      },
    });
  };

  const handleDetails = () => {
    webApp?.HapticFeedback.impactOccurred('light');
    // TODO: переход на детали позиции
    console.log('Details for', position.tokenSymbol);
  };

  return (
    <Card className={styles.positionCard} withMetallic={false}>
      <div className={styles.header}>
        <div className={styles.tokenInfo}>
          <TokenIcon
            symbol={position.tokenSymbol}
            cmcId={position.cmcId}
            size="lg"
          />
          <div>
            <div className={styles.tokenNameRow}>
              <span className={styles.tokenSymbol}>{position.tokenSymbol}</span>
              <span className={styles.positionType}>LONG</span>
            </div>
            <div className={styles.entryInfo}>
              Entry: ${position.entryPrice.toFixed(6)}
            </div>
          </div>
        </div>
        <div className={styles.pnlInfo}>
          <div className={`${styles.pnlPercent} ${isPositive ? styles.positive : styles.negative}`}>
            {isPositive ? '+' : ''}{position.pnlPercent}%
          </div>
          <div className={`${styles.pnlAbsolute} ${isPositive ? styles.positive : styles.negative}`}>
            {isPositive ? '+' : ''}${Math.abs(position.pnlAbsolute).toFixed(2)}
          </div>
        </div>
      </div>

      <div className={styles.details}>
        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>{t('valueChange')}</span>
          <div className={styles.valueChange}>
            <span className={styles.value}>${position.valueStart.toFixed(2)}</span>
            <Icon name="MdArrowForward" size="xs" className={styles.arrow} />
            <span className={styles.value}>${position.valueCurrent.toFixed(2)}</span>
          </div>
        </div>
        <div className={`${styles.detailItem} ${styles.right}`}>
          <span className={styles.detailLabel}>TP / SL</span>
          <span className={styles.tpSl}>- / -</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.actionButton} onClick={handleSell}>
          <Icon name="MdSell" size="xs" />
          <span>{t('sell')}</span>
        </button>
        <button className={styles.actionButton} onClick={handleDetails}>
          <Icon name="MdAnalytics" size="xs" />
          <span>{t('details')}</span>
        </button>
      </div>
    </Card>
  );
};