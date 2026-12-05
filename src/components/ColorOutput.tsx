import { Card, Stack, Text } from '@careylin/crystals';
import { useMemo, type CSSProperties } from 'react';
import styles from './ColorOutput.module.css';
import { 
  formatRgbFloat, 
  alphaToHex
} from '../utils/colorUtils';
import CopyableText from './CopyableText';
import { DEFAULT_COLOR } from '../config/colors';
import { colord } from "colord";

interface ColorOutputProps {
  rgbaValue: string | null;
  rgbFloatValue: string | null;
  hexValue: string;
  hslValue?: string | null;
  labValue?: string | null;
}

const ColorOutput = ({ 
  rgbaValue, 
  rgbFloatValue, 
  hexValue = DEFAULT_COLOR, 
  hslValue,
  labValue
}: ColorOutputProps) => {
  // Memoize all calculations to prevent unnecessary recalculations
  const formattedRgbFloat = useMemo(() => 
    rgbFloatValue ? formatRgbFloat(rgbFloatValue) : null, 
    [rgbFloatValue]
  );

  // Use Colord for lightness calculation (HSL lightness is better for contrast detection)
  const lightness = useMemo(() => {
    if (!hexValue) return 100;
    const color = colord(hexValue);
    if (!color.isValid()) return 100;
    const hsl = color.toHsl();
    return hsl.l; // HSL lightness (0-100)
  }, [hexValue]);

  const isDark = useMemo(() => 
    lightness < 50, 
    [lightness]
  );

  // Use Colord for alpha extraction
  const alpha = useMemo(() => {
    if (!rgbaValue) return 1;
    const color = colord(rgbaValue);
    return color.isValid() ? color.alpha() : 1;
  }, [rgbaValue]);

  // Check if the hex value is a hex8 (with alpha)
  const isHex8 = useMemo(() => {
    const cleanHex = hexValue.replace('#', '');
    return cleanHex.length === 8;
  }, [hexValue]);

  // Extract hex6 and alpha parts from hex8 if applicable
  const hexValues = useMemo(() => {
    const cleanHex = hexValue.replace('#', '');
    
    if (isHex8) {
      // For hex8, extract the hex6 and alpha parts
      const hex6Part = `#${cleanHex.substring(0, 6)}`;
      const alphaPart = cleanHex.substring(6, 8);
      return { 
        hex6: hex6Part, 
        hex8: hexValue,
        alphaHex: alphaPart
      };
    } else {
      // For hex6, use Colord to get hex with alpha
      const color = colord(hexValue);
      const hex6 = color.toHex();
      const hex8 = alpha < 1 ? color.alpha(alpha).toHex() : null;
      return { 
        hex6, 
        hex8,
        alphaHex: alpha < 1 ? alphaToHex(alpha) : null
      };
    }
  }, [hexValue, alpha, isHex8]);
  

  
  const calculatedHslValue = useMemo(() => {
    const color = colord(hexValue);
    if (!color.isValid()) return 'hsl(0, 0%, 100%)';
    return color.alpha(alpha).toHslString();
  }, [hexValue, alpha]);
  
  // Use provided HSL value or calculated one
  const displayHslValue = hslValue || calculatedHslValue;
  
  // Calculate LAB values if not provided using Colord
  const calculatedLabValue = useMemo(() => {
    const color = colord(hexValue);
    if (!color.isValid()) return 'lab(100% 0 0 / 1)';
    const lab = color.toLab();
    return `lab(${lab.l.toFixed(2)}% ${lab.a.toFixed(2)} ${lab.b.toFixed(2)} / ${alpha.toFixed(2)})`;
  }, [hexValue, alpha]);
  
  // Use provided LAB value or calculated one
  const displayLabValue = labValue || calculatedLabValue;
  
  const backgroundColor = alpha < 1 ? rgbaValue : hexValue;
  const defaultBackgroundColor = DEFAULT_COLOR;
  const hasValues = Boolean(hexValue && rgbaValue && rgbFloatValue);

  return (
    <Card
      className={styles.swatch}
      style={{ '--cry-card-bgcolor': backgroundColor || defaultBackgroundColor } as CSSProperties}
      data-ink={isDark ? 'light' : 'dark'}
    >
      <Stack gap={300}>
        <Stack gap={50}>
          <Text size={100} className={styles.label}>Hex</Text>
          <Stack direction="row" align="center" gap={50} className={styles.hexGroup}>
            <CopyableText text={hexValues.hex6} disabled={!hasValues} />
            {hexValues.alphaHex && hexValues.hex8 && (
              <CopyableText text={hexValues.hex8} displayText={hexValues.alphaHex} disabled={!hasValues} />
            )}
          </Stack>
        </Stack>
        <Stack gap={50}>
          <Text size={100} className={styles.label}>RGBA</Text>
          <CopyableText text={rgbaValue || '255, 255, 255, 1'} disabled={!hasValues} />
        </Stack>
        <Stack gap={50}>
          <Text size={100} className={styles.label}>RGB Float</Text>
          <CopyableText text={formattedRgbFloat || '1.0, 1.0, 1.0, 1.0'} disabled={!hasValues} />
        </Stack>
        <Stack gap={50}>
          <Text size={100} className={styles.label}>HSL</Text>
          <CopyableText text={displayHslValue || 'hsl(0, 0%, 100%)'} disabled={!hasValues} />
        </Stack>
        <Stack gap={50}>
          <Text size={100} className={styles.label}>LAB</Text>
          <CopyableText text={displayLabValue || 'lab(100% 0 0 / 1)'} disabled={!hasValues} />
        </Stack>
      </Stack>
    </Card>
  );
};

export default ColorOutput;
