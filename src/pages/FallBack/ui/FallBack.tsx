import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from './FallBack.module.scss';

 const FallBack: React.FC = () => {
  const { t } = useTranslation('FallBack');

  return (
    <div className={styles.container}>
      <div className={styles.icon}>📱</div>
      <h2 className={styles.title}>{t('title')}</h2>
      <p className={styles.message}>{t('message')}</p>
    </div>
  );
};
export default FallBack