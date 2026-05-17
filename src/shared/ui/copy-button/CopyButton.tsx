import { useState } from 'react';
import { useTelegram } from '@/app/providers/telegram-provider';
import { Button, ButtonProps } from '@/shared/ui/button/Button';
import { Icon } from '@/shared/ui/icon/Icon';
import styles from './CopyButton.module.scss';

interface CopyButtonProps extends Omit<ButtonProps, 'children'> {
  textToCopy: string;
  label?: string;
  showLabel?: boolean;
}

export const CopyButton = ({
  textToCopy,
  label = 'Copy',
  showLabel = true,
  ...props
}: CopyButtonProps) => {
  const [copied, setCopied] = useState(false);
  const { webApp } = useTelegram();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      webApp?.HapticFeedback.notificationOccurred('success');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      webApp?.HapticFeedback.notificationOccurred('error');
    }
  };

  return (
    <button
     
      onClick={handleCopy}
      className={styles.copyButton}
      {...props}
    >
      <Icon name={copied ? 'MdCheck' : 'MdContentCopy'} size="sm" />
      
    </button>
  );
};