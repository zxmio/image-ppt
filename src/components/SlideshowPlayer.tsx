import { useEffect, useCallback, useState } from 'react'
import { ASPECT_RATIOS } from '../constants'
import type { SlideImage, AspectRatioKey } from '../types'

interface SlideshowPlayerProps {
  images: SlideImage[]
  initialIndex: number
  aspectRatio: AspectRatioKey
  onExit: () => void
}

export function SlideshowPlayer({
  images,
  initialIndex,
  aspectRatio,
  onExit,
}: SlideshowPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const ratio = ASPECT_RATIOS[aspectRatio]
  const currentImage = images[currentIndex]

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, images.length - 1))
  }, [images.length])

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }, [])

  // 键盘导航
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault()
          goNext()
          break
        case 'ArrowLeft':
          e.preventDefault()
          goPrev()
          break
        case 'Escape':
          e.preventDefault()
          onExit()
          break
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrev, onExit])

  if (!currentImage) return null

  return (
    <div className="fixed inset-0 z-50 bg-neutral-100 select-none">
      {/* 幻灯片 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="relative max-w-full max-h-full"
          style={{ aspectRatio: `${ratio.width} / ${ratio.height}`, width: '100%', height: '100%' }}
        >
          <img
            src={currentImage.objectUrl}
            alt={currentImage.name}
            className="absolute inset-0 w-full h-full object-contain"
            key={currentImage.id}
            draggable={false}
          />
        </div>
      </div>

      {/* 左右点击区域（不可见） */}
      <div className="absolute inset-0 flex">
        <div className="w-1/3 h-full cursor-pointer" onClick={goPrev} />
        <div className="w-1/3 h-full" />
        <div className="w-1/3 h-full cursor-pointer" onClick={goNext} />
      </div>
    </div>
  )
}
