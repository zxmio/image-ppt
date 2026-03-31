import { useState, useCallback } from 'react'
import { arrayMove } from '@dnd-kit/sortable'
import type { SlideImage, AspectRatioKey } from '../types'

export function useSlideshow() {
  const [images, setImages] = useState<SlideImage[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [aspectRatio, setAspectRatio] = useState<AspectRatioKey>('16:9')

  const addImages = useCallback((files: FileList | File[]) => {
    const newImages: SlideImage[] = Array.from(files)
      .filter((file) => file.type.startsWith('image/'))
      .map((file) => ({
        id: crypto.randomUUID(),
        file,
        objectUrl: URL.createObjectURL(file),
        name: file.name,
      }))
    setImages((prev) => [...prev, ...newImages])
  }, [])

  const removeImage = useCallback(
    (id: string) => {
      setImages((prev) => {
        const target = prev.find((img) => img.id === id)
        if (target) URL.revokeObjectURL(target.objectUrl)
        const next = prev.filter((img) => img.id !== id)
        // 调整 activeIndex 避免越界
        setActiveIndex((idx) => Math.min(idx, Math.max(0, next.length - 1)))
        return next
      })
    },
    [],
  )

  const reorderImages = useCallback((activeId: string, overId: string) => {
    setImages((prev) => {
      const oldIndex = prev.findIndex((img) => img.id === activeId)
      const newIndex = prev.findIndex((img) => img.id === overId)
      if (oldIndex === -1 || newIndex === -1) return prev
      return arrayMove(prev, oldIndex, newIndex)
    })
  }, [])

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(Math.max(0, Math.min(index, images.length - 1)))
    },
    [images.length],
  )

  const goNext = useCallback(() => {
    setActiveIndex((prev) => Math.min(prev + 1, images.length - 1))
  }, [images.length])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => Math.max(prev - 1, 0))
  }, [])

  return {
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
  }
}
