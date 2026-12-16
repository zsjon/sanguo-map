import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const
const palette = (name: string) => Object.fromEntries(shades.map((s) => [s, `{${name}.${s}}`]))

export const AppPreset = definePreset(Aura, {
  semantic: {
    primary: palette('amber'),
    colorScheme: {
      dark: {
        surface: { 0: '#ffffff', ...palette('slate'), 900: '#141d23', 950: '#10181d' },
      },
    },
  },
})
