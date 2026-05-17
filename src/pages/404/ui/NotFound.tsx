
import { useNavigate } from 'react-router-dom';
import style from './NotFound.module.scss';
import { useTranslation } from 'react-i18next';
export const NotFound = () => {
  const navigate = useNavigate();
      const { t } = useTranslation('404');
  const goHome = () => navigate('/');

  return (
    <div className={style.container}>
      <h1 className={style.title}>{t('title')}</h1>
      <p className={style.message}>
       {t('message')}
      </p>
      <button className={style.button} onClick={goHome}>
        {t('back')}
      </button>
    </div>
  );
};

export default NotFound;
