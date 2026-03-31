import { useCallback, useRef, useState } from 'react'

interface ImageUploaderProps {
  onAddImages: (files: FileList | File[]) => void
  hasImages: boolean
}

export function ImageUploader({ onAddImages, hasImages }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragOver, setIsDragOver] = useState(false)

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)
      if (e.dataTransfer.files.length > 0) {
        onAddImages(e.dataTransfer.files)
      }
    },
    [onAddImages],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false)
  }, [])

  const handleClick = useCallback(() => {
    inputRef.current?.click()
  }, [])

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        onAddImages(e.target.files)
        e.target.value = ''
      }
    },
    [onAddImages],
  )

  // 紧凑模式：已有图片时
  if (hasImages) {
    return (
      <button
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl
          text-sm font-medium transition-all duration-200
          ${isDragOver
            ? 'bg-blue-50 text-blue-600 ring-2 ring-blue-300'
            : 'bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-300 hover:shadow-sm'
          }
        `}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="hidden"
        />
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </svg>
        添加更多图片
      </button>
    )
  }

  // 大面积空状态
  return (
    <div
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`
        cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center
        transition-all duration-200
        ${isDragOver
          ? 'border-blue-400 bg-blue-50/80 scale-[1.01]'
          : 'border-neutral-300 hover:border-neutral-400 hover:bg-neutral-50'
        }
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />
      <div className="flex flex-col items-center gap-3 text-neutral-400">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
        <div>
          <p className="text-sm font-medium text-neutral-500">点击选择或拖拽图片到此处</p>
          <p className="text-xs text-neutral-400 mt-1">支持 JPG、PNG、WebP 等格式，可批量添加</p>
        </div>
      </div>
    </div>
  )
}
