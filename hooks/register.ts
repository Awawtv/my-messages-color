import type { Register, ThemeSetArgs } from 'claude-code'

// Only the user's own message bubbles are restyled; everything else keeps the app's look.
// Raw colors chosen to read well in both light and dark mode.
const LOOK: ThemeSetArgs = {
  style: {
    UserMessage: {
      backgroundColor: '#2f7ae555',
      color: 'text-primary',
      fontWeight: 'bold',
      borderColor: '#5fa8ff',
      borderWidth: 2,
      radius: 14,
      padding: 12,
    },
    // Claude's replies: a light, see-through neon-yellow tint; text follows light/dark mode.
    AssistantMessage: {
      backgroundColor: '#d4ff0030',
      borderColor: '#c4e600',
      borderWidth: 2,
      color: 'text-primary',
      radius: 14,
      padding: 12,
    },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    try {
      const set = await $.theme.set(LOOK)
      $.ui.toast(set.isDrawn ? 'لون رسايلك اتفعّل' : `اللون مش متطبّق: ${set.reason}`)
    } catch (error) {
      $.ui.toast(`خطأ في اللون: ${String(error)}`)
    }

    return next(e)
  })
}
