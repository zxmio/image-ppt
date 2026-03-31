import { ASPECT_RATIOS } from '../constants'
import type { SlideImage, AspectRatioKey } from '../types'

interface SlidePreviewProps {
  image: SlideImage | undefined
  aspectRatio: AspectRatioKey
  currentIndex: number
  total: number
  onPrev: () => void
  onNext: () => void
}

export function SlidePreview({
  image,
  aspectRatio,
  currentIndex,
  total,
  onPrev,
  onNext,
}: SlidePreviewProps) {
  const ratio = ASPECT_RATIOS[aspectRatio]
  const hasPrev = currentIndex > 0
  const hasNext = currentIndex < total - 1

  return (
    <div className="relative group rounded-2xl overflow-hidden bg-neutral-100 shadow-lg">
      <div
        className="relative w-full"
        style={{ aspectRatio: `${ratio.width} / ${ratio.height}`, maxHeight: '65vh' }}
      >
        {image ? (
          <img
            src={image.objectUrl}
            alt={image.name}
            className="absolute inset-0 w-full h-full object-contain transition-opacity duration-300"
            key={image.id}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-400 gap-3">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
            <span className="text-sm">添加图片开始演示</span>
          </div>
        )}

        {/* 左右导航按钮 */}
        {total > 0 && (
          <>
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              className={`
                absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full
                flex items-center justify-center
                transition-all duration-200
                ${hasPrev
                  ? 'bg-black/10 backdrop-blur-md text-neutral-600 hover:bg-black/20 opacity-0 group-hover:opacity-100'
                  : 'hidden'
                }
              `}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={onNext}
              disabled={!hasNext}
              className={`
                absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full
                flex items-center justify-center
                transition-all duration-200
                ${hasNext
                  ? 'bg-black/10 backdrop-blur-md text-neutral-600 hover:bg-black/20 opacity-0 group-hover:opacity-100'
                  : 'hidden'
                }
              `}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        )}

        {/* 页码 */}
        {total > 0 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/30 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full">
            {currentIndex + 1} / {total}
          </div>
        )}
      </div>
    </div>
  )
}
