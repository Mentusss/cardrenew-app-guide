import { useEffect, useRef, useState } from 'react'

const STEPS = [
  '透视矫正 · 卡轮廓提取',
  '污渍 / 水渍 / 白边分割推理',
  '折痕 / 卷曲形变分类',
  '中心偏移 · 缺角几何测量',
  '规则引擎汇总 · 生成报告',
]

export default function ProcessingScreen({ onDone }: { onDone: () => void }) {
  const [lines, setLines] = useState(0)
  const doneRef = useRef(false)

  useEffect(() => {
    const timers: number[] = []
    STEPS.forEach((_, i) => {
      timers.push(window.setTimeout(() => setLines(i + 1), 480 * (i + 1)))
    })
    timers.push(
      window.setTimeout(() => {
        if (!doneRef.current) {
          doneRef.current = true
          onDone()
        }
      }, 480 * STEPS.length + 900),
    )
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [onDone])

  return (
    <div className="anim-fadein flex h-full flex-col items-center justify-center bg-[#0c0f24] px-8">
      {/* grid loader: per-cell pulse with pseudo-random delays */}
      <div className="grid grid-cols-8 gap-1.5" aria-hidden="true">
        {Array.from({ length: 64 }).map((_, i) => (
          <span
            key={i}
            className="cell-pulse h-2.5 w-2.5 rounded-[2px] bg-[#F7A026]"
            style={{ animationDelay: `${((i * 137) % 800) / 1000}s` }}
          />
        ))}
      </div>

      <div className="mt-8 font-tech text-[11px] uppercase tracking-[0.18em] text-[#f4f5f7]">
        ANALYZING 6 PHOTOS
      </div>

      {/* pipeline readout */}
      <div className="mt-6 w-full max-w-[280px] space-y-2">
        {STEPS.slice(0, lines).map((s, i) => (
          <div key={s} className="anim-fadein flex items-center justify-between font-tech text-[10px] tracking-[0.08em]">
            <span className="text-[#8b96b8]">{s}</span>
            <span className="text-[#46c98e]">✓</span>
            <span className="hidden">{i}</span>
          </div>
        ))}
      </div>

      {/* progress bar */}
      <div className="mt-6 h-1 w-full max-w-[280px] overflow-hidden rounded-full bg-[#22264b]">
        <div
          className="h-full bg-[#F7A026] transition-all duration-500 ease-out"
          style={{ width: `${(lines / STEPS.length) * 100}%` }}
        />
      </div>

      <div className="mt-4 font-tech text-[10px] uppercase tracking-[0.12em] text-[#5c6688]">
        科普 · 侧光拍摄能放大表面划痕的明暗对比
      </div>
    </div>
  )
}
