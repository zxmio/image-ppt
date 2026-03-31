import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { SlideImage } from '../types'

interface SlideCardProps {
  image: SlideImage
  index: number
  isActive: boolean
  isDragOverlay: boolean
  onSelect: () => void
  onRemove: () => void
}

export function SlideCard({
  image,
  index,
  isActive,
  isDragOverlay,
  onSelect,
  onRemove,
}: SlideCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: image.id,
    disabled: isDragOverlay,
  })

  const style = isDragOverlay
    ? undefined
    : {
        transform: CSS.Transform.toString(transform),
        transition,
      }

  return (
    <div
      ref={isDragOverlay ? undefined : setNodeRef}
      style={style}
      className={`
        group relative rounded-lg overflow-hidden select-none
        transition-all duration-150
        ${isDragOverlay ? 'shadow-2xl ring-2 ring-blue-500 scale-105 rotate-[2deg]' : ''}
        ${isDragging ? 'opacity-30' : ''}
        ${!isDragging && !isDragOverlay && isActive ? 'ring-2 ring-blue-500 shadow-md' : ''}
        ${!isDragging && !isDragOverlay && !isActive ? 'hover:shadow-md hover:ring-1 hover:ring-gray-300' : ''}
      `}
    >
      {/* 整张卡片可拖拽 + 可点击 */}
      <div
        {...(isDragOverlay ? {} : { ...attributes, ...listeners })}
        onClick={onSelect}
        className="cursor-grab active:cursor-grabbing"
      >
        <div className="aspect-[4/3] bg-gray-100">
          <img
            src={image.objectUrl}
            alt={image.name}
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>
      </div>

      {/* 序号角标 */}
      <div
        className={`
          absolute bottom-1 left-1 text-[10px] font-semibold px-1.5 py-0.5 rounded
          ${isActive ? 'bg-blue-600 text-white' : 'bg-black/50 text-white/90'}
        `}
      >
        {index + 1}
      </div>

      {/* 删除按钮 */}
      {!isDragOverlay && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
          className="
            absolute top-1 right-1 w-5 h-5 rounded-full
            bg-black/40 backdrop-blur-sm text-white/80
            flex items-center justify-center text-[10px]
            opacity-0 group-hover:opacity-100 transition-opacity
            hover:bg-red-500 hover:text-white
          "
        >
          ✕
        </button>
      )}
    </div>
  )
}
