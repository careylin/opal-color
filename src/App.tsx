import { useState, useEffect } from 'react'
import {
  PageLayout,
  PageLayoutContent,
  PageLayoutHeader,
  PageLayoutPane,
  Stack,
  ThemeToggle,
  ToastProvider,
} from '@careylin/crystals'
import { AppToolbar } from './components/AppToolbar'
import ColorConverter from './components/ColorConverter'
import ColorOutput from './components/ColorOutput'
import { DEFAULT_COLOR, DEFAULT_RGBA, DEFAULT_FLOAT, DEFAULT_HSL, DEFAULT_LAB } from './config/colors'
import './App.css'

function App() {
  const [rgbaValue, setRgbaValue] = useState<string | null>(null);
  const [rgbFloatValue, setRgbFloatValue] = useState<string | null>(null);
  const [hexValue, setHexValue] = useState<string>(DEFAULT_COLOR);
  const [hslValue, setHslValue] = useState<string | null>(null);
  const [labValue, setLabValue] = useState<string | null>(null);

  // Set default color on initial load
  useEffect(() => {
    setRgbaValue(`rgba(${DEFAULT_RGBA})`);
    setRgbFloatValue(`rgba(${DEFAULT_FLOAT})`);
    setHexValue(DEFAULT_COLOR);
    setHslValue(DEFAULT_HSL);
    setLabValue(DEFAULT_LAB);
  }, []);

  const handleColorConvert = (rgba: string, rgbFloat: string, hex: string, hsl: string, lab: string) => {
    setRgbaValue(rgba);
    setRgbFloatValue(rgbFloat);
    setHexValue(hex);
    setHslValue(hsl);
    setLabValue(lab);
  };

  return (
    <ToastProvider>
      <PageLayout variant="app-shell">
        <PageLayoutHeader padded className="app-header">
          <AppToolbar
            title="Opal ✽"
            description="Convert between Hex, RGBA, RGB float, HSL and LAB"
          >
            <ThemeToggle />
          </AppToolbar>
        </PageLayoutHeader>

        <PageLayoutPane position="start" width="md" sticky padded>
          {/* Vertical spacing lives on the Stack, not the pane: a sticky pane caps its
              own height at the viewport, and padding on it would push past that. */}
          <Stack className="app-pane-body">
            <ColorConverter onConvert={handleColorConvert} />
          </Stack>
        </PageLayoutPane>

        <PageLayoutContent className="app-content">
          <ColorOutput
            rgbaValue={rgbaValue}
            rgbFloatValue={rgbFloatValue}
            hexValue={hexValue}
            hslValue={hslValue}
            labValue={labValue}
          />
        </PageLayoutContent>
      </PageLayout>
    </ToastProvider>
  )
}

export default App
