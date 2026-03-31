import { useState, useCallback } from 'react'
import { useSlideshow } from './hooks/useSlideshow'
import { ImageUploader } from './components/ImageUploader'
import { AspectRatioSelector } from './components/AspectRatioSelector'
import { SlideList } from './components/SlideList'
import { SlidePreview } from './components/SlidePreview'
import { SlideshowPlayer } from './components/SlideshowPlayer'

export default function App() {
  const {
    images,
    activeIndex,
    aspectRatio,
    addImages,
    removeImage,
    reorderImages,
    setAspectRatio,
    goTo,
    goNext,
    goPrev,
  } = useSlideshow()

  const [isPlaying, setIsPlaying] = useState(false)

  const handleClearAll = useCallback(() => {
    images.forEach((img) => URL.revokeObjectURL(img.objectUrl))
    // 通过添加空列表触发状态重置 — 这里直接逐个删除
    images.forEach((img) => removeImage(img.id))
  }, [images, removeImage])

  const hasImages = images.length > 0

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* 顶部栏 */}
      <header className="bg-white/80 backdrop-blur-md border-b border-neutral-200/60 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-base font-semibold text-neutral-800 tracking-tight">图片演示</h1>
            {hasImages && (
              <span className="text-xs text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">
                {images.length} 张
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {hasImages && (
              <>
                <AspectRatioSelector value={aspectRatio} onChange={setAspectRatio} />

                <div className="w-px h-5 bg-neutral-200" />

                <button
                  onClick={handleClearAll}
                  className="text-xs text-neutral-400 hover:text-red-500 transition-colors px-2 py-1"
                >
                  清空
                </button>

                <button
                  onClick={() => setIsPlaying(true)}
                  className="
                    bg-neutral-800 hover:bg-neutral-900 text-white
                    px-4 py-2 rounded-lg text-sm font-medium
                    transition-all duration-200 hover:shadow-md
                    flex items-center gap-2
                  "
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.14v14l11-7-11-7z" />
                  </svg>
                  播放
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        {hasImages ? (
          <div className="space-y-4">
            {/* 预览区 */}
            <SlidePreview
              image={images[activeIndex]}
              aspectRatio={aspectRatio}
              currentIndex={activeIndex}
              total={images.length}
              onPrev={goPrev}
              onNext={goNext}
            />

            {/* 缩略图排序列表 */}
            <SlideList
              images={images}
              activeIndex={activeIndex}
              onSelect={goTo}
              onRemove={removeImage}
              onReorder={reorderImages}
              onAddImages={addImages}
            />
          </div>
        ) : (
          <div className="max-w-lg mx-auto mt-20">
            <ImageUploader onAddImages={addImages} hasImages={false} />
          </div>
        )}
      </main>

      {/* 全屏播放模式 */}
      {isPlaying && (
        <SlideshowPlayer
          images={images}
          initialIndex={activeIndex}
          aspectRatio={aspectRatio}
          onExit={() => setIsPlaying(false)}
        />
      )}
    </div>
  )
}
