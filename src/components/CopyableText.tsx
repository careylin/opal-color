import { Text, Tooltip, useToast } from '@careylin/crystals';
import styles from './CopyableText.module.css';

interface CopyableTextProps {
  /** What lands on the clipboard. */
  text: string;
  /** What's shown, when it differs from `text`. */
  displayText?: string;
  disabled?: boolean;
}

const CopyableText = ({ text, displayText, disabled = false }: CopyableTextProps) => {
  const toast = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(text)
      .then(() => {
        toast.show({ message: `Copied ${text}`, tone: 'positive', duration: 2000 });
      })
      .catch(err => {
        console.error('Failed to copy text: ', err);
      });
  };

  return (
    <Tooltip label="Copy">
      <button type="button" className={styles.copy} onClick={handleCopy} disabled={disabled}>
        <Text size={500}>{displayText || text}</Text>
      </button>
    </Tooltip>
  );
};

export default CopyableText;
