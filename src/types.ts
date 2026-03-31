export interface SlideImage {
  id: string
  file: File
  objectUrl: string
  name: string
}

export type AspectRatioKey = '16:9' | '9:16' | '4:3' | '3:4' | '1:1'

export interface AspectRatioConfig {
  label: string
  width: number
  height: number
}

export type AppMode = 'edit' | 'play'
