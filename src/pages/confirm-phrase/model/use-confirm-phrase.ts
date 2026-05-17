// import { useState, useEffect } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { useTelegram } from '@/app/providers/telegram-provider';
// import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
// import { confirmWallet } from '@/app/store/slices/walletSlice';

// export const useConfirmPhrase = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { webApp } = useTelegram();
//   const dispatch = useAppDispatch();

//   const mnemonicFromState = location.state?.mnemonic as string[] | undefined;
//   const mnemonicFromStore = useAppSelector(state => state.wallet.mnemonic);
//   const isConfirmed = useAppSelector(state => state.wallet.isConfirmed);

//   const mnemonic = mnemonicFromState || mnemonicFromStore;

//   const [word3, setWord3] = useState('');
//   const [word11, setWord11] = useState('');
//   const [error, setError] = useState<string | null>(null);

//   // Если кошелек уже подтвержден - редирект на портфолио
//   useEffect(() => {
//     if (isConfirmed) {
//       navigate('/portfolio', { replace: true });
//     }
//   }, [isConfirmed, navigate]);

//   const handleBack = () => {
//     webApp?.HapticFeedback.impactOccurred('light');
//     navigate(-1);
//   };

//   const handleSubmit = () => {
//     if (!mnemonic) {
//       setError('Missing mnemonic');
//       return;
//     }

//     const isWord3Correct = word3.trim().toLowerCase() === mnemonic[2]?.toLowerCase();
//     const isWord11Correct = word11.trim().toLowerCase() === mnemonic[10]?.toLowerCase();

//     if (isWord3Correct && isWord11Correct) {
//       webApp?.HapticFeedback.notificationOccurred('success');
//       dispatch(confirmWallet());
//       navigate('/portfolio');
//     } else {
//       webApp?.HapticFeedback.notificationOccurred('error');
//       setError('Incorrect words. Please try again.');
//     }
//   };

//   return {
//     word3,
//     setWord3,
//     word11,
//     setWord11,
//     error,
//     handleBack,
//     handleSubmit,
//     mnemonicExists: !!mnemonic,
//   };
// };