// import { useTranslation } from 'react-i18next';
// import { Icon } from '@/shared/ui/icon/Icon';
// import { Button } from '@/shared/ui/button/Button';
// import { Input } from '@/shared/ui/input/Input';
// import { useConfirmPhrase } from '../model/use-confirm-phrase';
// import styles from './ConfirmPhrasePage.module.scss';

// export const ConfirmPhrasePage = () => {
//   const { t } = useTranslation('confirm-phrase');
//   const {
//     word3,
//     setWord3,
//     word11,
//     setWord11,
//     error,
//     handleBack,
//     handleSubmit,
//     mnemonicExists,
//   } = useConfirmPhrase();

//   if (!mnemonicExists) {
//     return <div className={styles.error}>Missing recovery phrase</div>;
//   }

//   return (
//     <div className={styles.page}>
//       {/* Background effects */}
//       <div className={styles.backgroundEffects}>
//         <div className={styles.glow1} />
//         <div className={styles.glow2} />
//       </div>

//       <main className={styles.mainContent}>
//         {/* Header */}
//         <header className={styles.header}>
//           <button onClick={handleBack} className={styles.backButton}>
//             <Icon name="MdArrowBack" size="md" />
//           </button>
//           <h1 className={styles.title}>{t('title')}</h1>
//           <div className={styles.placeholder} />
//         </header>

//         {/* Content */}
//         <div className={styles.content}>
//           <div className={styles.instruction}>
//             <p>{t('instruction')}</p>
//           </div>

//           {/* Input card */}
//           <div className={styles.card}>
//             {/* Word #3 */}
//             <div className={styles.inputGroup}>
//               <label className={styles.label}>
//                 {t('wordLabel', { number: 3 })}
//               </label>
//               <Input
//                 value={word3}
//                 onChange={(e) => setWord3(e.target.value)}
//                 placeholder={t('wordPlaceholder', { number: 3 })}
//                 autoComplete="off"
//                 spellCheck={false}
//               />
//             </div>

//             {/* Word #11 */}
//             <div className={styles.inputGroup}>
//               <label className={styles.label}>
//                 {t('wordLabel', { number: 11 })}
//               </label>
//               <Input
//                 value={word11}
//                 onChange={(e) => setWord11(e.target.value)}
//                 placeholder={t('wordPlaceholder', { number: 11 })}
//                 autoComplete="off"
//                 spellCheck={false}
//               />
//             </div>

//             {/* Error message */}
//             <div className={`${styles.errorMessage} ${error ? styles.visible : ''}`}>
//               {error && (
//                 <>
//                   <Icon name="MdError" size="xs" />
//                   <span>{error}</span>
//                 </>
//               )}
//             </div>
//           </div>

//           {/* Security notice */}
//           <div className={styles.security}>
//             <Icon name="MdShield" size="xs" />
//             <p>{t('security')}</p>
//           </div>
//         </div>

//         {/* Footer button */}
//         <footer className={styles.footer}>
//           <Button
//             variant="primary"
//             fullWidth
//             onClick={handleSubmit}
//             className={styles.submitButton}
//           >
//             <Icon name="MdLock" size="sm" />
//             <span>{t('confirmButton')}</span>
//           </Button>
//         </footer>
//       </main>
//     </div>
//   );
// };