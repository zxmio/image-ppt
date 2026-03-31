import type { AspectRatioKey, AspectRatioConfig } from './types'

export const ASPECT_RATIOS: Record<AspectRatioKey, AspectRatioConfig> = {
  '16:9': { label: '横屏 16:9', width: 16, height: 9 },
  '9:16': { label: '竖屏 9:16', width: 9, height: 16 },
  '4:3': { label: '传统 4:3', width: 4, height: 3 },
  '3:4': { label: '竖版 3:4', width: 3, height: 4 },
  '1:1': { label: '方形 1:1', width: 1, height: 1 },
}

export const ASPECT_RATIO_KEYS = Object.keys(ASPECT_RATIOS) as AspectRatioKey[]
