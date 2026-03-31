import { useState, useRef, useCallback } from 'react'
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  DragOverlay,
  type DragStartEvent,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable'
import { SlideCard } from './SlideCard'
import type { SlideImage } from '../types'

interface SlideListProps {
  images: SlideImage[]
  activeIndex: number
  onSelect: (index: number) => void
  onRemove: (id: string) => void
  onReorder: (activeId: string, overId: string) => void
  onAddImages: (files: FileList | File[]) => void
}

export function SlideList({ images, activeIndex, onSelect, onRemove, onReorder, onAddImages }: SlideListProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        onAddImages(e.target.files)
        e.target.value = ''
      }
    },
    [onAddImages],
  )
  const [dragActiveId, setDragActiveId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  const handleDragStart = (event: DragStartEvent) => {
    setDragActiveId(String(event.active.id))
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setDragActiveId(null)
    const { active, over } = event
    if (over && active.id !== over.id) {
      onReorder(String(active.id), String(over.id))
    }
  }

  const handleDragCancel = () => {
    setDragActiveId(null)
  }

  if (images.length === 0) return null

  const draggedImage = dragActiveId ? images.find((img) => img.id === dragActiveId) : null
  const draggedIndex = dragActiveId ? images.findIndex((img) => img.id === dragActiveId) : -1

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <SortableContext items={images.map((img) => img.id)} strategy={rectSortingStrategy}>
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-2">
          {images.map((image, index) => (
            <SlideCard
              key={image.id}
              image={image}
              index={index}
              isActive={index === activeIndex}
              isDragOverlay={false}
              onSelect={() => onSelect(index)}
              onRemove={() => onRemove(image.id)}
            />
          ))}

          {/* 添加更多图片按钮 */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="
              aspect-[4/3] rounded-lg border-2 border-dashed border-neutral-300
              flex flex-col items-center justify-center gap-1
              text-neutral-400 hover:text-neutral-500 hover:border-neutral-400 hover:bg-neutral-50
              transition-all duration-200 cursor-pointer
            "
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            <span className="text-[10px]">添加</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </SortableContext>

      {/* 拖拽时的浮动预览 */}
      <DragOverlay dropAnimation={{ duration: 200, easing: 'ease' }}>
        {draggedImage ? (
          <SlideCard
            image={draggedImage}
            index={draggedIndex}
            isActive={false}
            isDragOverlay={true}
            onSelect={() => {}}
            onRemove={() => {}}
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
