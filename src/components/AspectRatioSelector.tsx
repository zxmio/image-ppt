import { ASPECT_RATIOS, ASPECT_RATIO_KEYS } from '../constants'
import type { AspectRatioKey } from '../types'

interface AspectRatioSelectorProps {
  value: AspectRatioKey
  onChange: (ratio: AspectRatioKey) => void
}

export function AspectRatioSelector({ value, onChange }: AspectRatioSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-medium text-neutral-400 mr-1">比例</span>
      {ASPECT_RATIO_KEYS.map((key) => {
        const r = ASPECT_RATIOS[key]
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={`
              group relative rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-200
              ${value === key
                ? 'bg-neutral-800 text-white shadow-sm'
                : 'text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100'
              }
            `}
          >
            {/* 比例预览小方块 */}
            <span className="flex items-center gap-1.5">
              <span
                className={`
                  inline-block border rounded-sm
                  ${value === key ? 'border-white/40' : 'border-neutral-300'}
                `}
                style={{
                  width: Math.round((r.width / Math.max(r.width, r.height)) * 14),
                  height: Math.round((r.height / Math.max(r.width, r.height)) * 14),
                }}
              />
              {r.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
