import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'

// 한강 야경: 남색 밤하늘, 강물 위 다리 불빛 색(노랑·하늘·주황)을 강조색으로 씁니다.
const { theme, problems } = makeColors({
  label: '서울 한강 야경',
  only: 'dark',
  roles: { accent: '#6fb6ff', danger: '#ff6b6b', success: '#6fd39a', warning: '#f2c46d', pro: '#c79bff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a1022',
        'surface-1': '#111a33',
        'surface-2': '#17213f',
        'surface-3': '#1c2748',
        'text-primary': '#eef2fb',
        'text-secondary': '#c3cbe0',
        'text-muted': '#9ba6c2',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'hangang', glass: { blur: 0, tint: '#0a1022', opacity: 0.45 } },
}

async function apply($: EngineInterface) {
  const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

  if (unpainted !== undefined) {
    $.ui.toast(unpainted)
  }
  const set = await $.theme.set(LOOK)

  if (!set.isDrawn) {
    $.ui.status(set.reason)
  }

  return set
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await apply($)
    $.command.register({ name: 'hangang', description: '한강 야경 테마를 다시 적용합니다' })

    return next(e)
  })

  on('command.run', { command: 'hangang' }, async $ => {
    const set = await apply($)

    return { text: set.isDrawn ? '한강 야경 테마를 다시 적용했습니다.' : `테마가 그려지지 않았습니다: ${set.reason}` }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.props.scene !== 'hangang' || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="서울 한강 야경: 다리 위를 지나는 차량, 뜨고 지는 달, 떨어지는 별" isInteractive />
  })
}
