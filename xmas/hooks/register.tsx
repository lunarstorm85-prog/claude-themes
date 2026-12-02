import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'

// 크리스마스: 깊은 전나무 초록 바탕, 빨강·금색 강조.
const { theme, problems } = makeColors({
  label: '크리스마스',
  only: 'dark',
  roles: { accent: '#ff6b5e', danger: '#ff5c5c', success: '#5fd08a', warning: '#f5c84c', pro: '#c9a2ff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0b1713',
        'surface-1': '#11211b',
        'surface-2': '#172a23',
        'surface-3': '#1b3029',
        'text-primary': '#f6f2ea',
        'text-secondary': '#d3cdbf',
        'text-muted': '#a9a393',
      },
    },
  },
})

const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'xmas', glass: { blur: 0, tint: '#0b1713', opacity: 0.5 } },
}

// 답이 끝나면 작은 종소리 (데스크톱 앱에서 스피커를 켰을 때만)
const WITH_SOUND: ThemeSetArgs = {
  ...BASE,
  sound: {
    cues: {
      done: { layers: [{ wave: 'bell', notes: ['E5', 'G5', 'C6'], step: 0.12, gain: 0.35 }] },
    },
  },
}

async function apply($: EngineInterface) {
  const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

  if (unpainted !== undefined) {
    $.ui.toast(unpainted)
  }
  let set
  try {
    set = await $.theme.set(WITH_SOUND)
  } catch {
    set = await $.theme.set(BASE)
  }

  if (!set.isDrawn) {
    $.ui.status(set.reason)
  }

  return set
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await apply($)
    $.command.register({ name: 'xmas', description: '크리스마스 테마를 적용합니다' })

    return next(e)
  })

  on('command.run', { command: 'xmas' }, async $ => {
    const set = await apply($)

    return { text: set.isDrawn ? '크리스마스 테마를 적용했습니다.' : `테마가 그려지지 않았습니다: ${set.reason}` }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.props.scene !== 'xmas' || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="크리스마스 눈 내리는 밤: 반짝이는 트리와 마을, 하늘을 지나는 썰매" isInteractive />
  })
}
