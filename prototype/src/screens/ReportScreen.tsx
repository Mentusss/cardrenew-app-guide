import { useState } from 'react'
import {
  ADVICE_STYLE,
  DAMAGES,
  REPORT_META,
  SCORE,
  SEVERITY_COLOR,
  type Damage,
} from '../data'
import { IconBack, IconChevron, IconWarn } from '../components/icons'

interface Props {
  onBack: () => void
  onRestart: () => void
}

function SeverityBar({ severity }: { severity: 1 | 2 | 3 }) {
  return (
    <div className="flex gap-1" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className="h-1.5 w-3.5 rounded-full"
          style={{
            backgroundColor:
              n <= severity ? SEVERITY_COLOR[severity] : '#33406b',
          }}
        />
      ))}
    </div>
  )
}

function Stars({ n }: { n: number }) {
  return (
    <span className="font-tech text-[10px] tracking-[0.08em] text-[#f0c040]" aria-label={`可修复性 ${n}/5`}>
      {'★'.repeat(n)}{'☆'.repeat(5 - n)}
    </span>
  )
}

function DamageRow({ d, open, onToggle }: { d: Damage; open: boolean; onToggle: () => void }) {
  const [checkedSteps, setCheckedSteps] = useState<Set<number>>(new Set())
  const advice = ADVICE_STYLE[d.advice]

  function toggleStep(i: number) {
    setCheckedSteps((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-left transition-colors duration-150 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F7A026]"
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[13px] font-medium text-[#f4f5f7]">{d.name}</span>
            <span className={`shrink-0 rounded-sm border px-1.5 py-0.5 font-tech text-[9px] uppercase tracking-[0.08em] ${advice.cls}`}>
              {d.chip}
            </span>
          </div>
          <div className="mt-1.5 flex items-center gap-3">
            <SeverityBar severity={d.severity} />
            <span className="font-tech text-[10px] text-[#8b96b8]">{d.severityLabel} · 置信 {d.confidence}%</span>
          </div>
        </div>
        <IconChevron className={`h-4 w-4 shrink-0 text-[#8b96b8] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="anim-fadein px-4 pb-4">
          <div className="rounded-md border border-white/10 bg-[#0c0f24] p-3.5">
            <div className="flex items-center justify-between font-tech text-[10px] tracking-[0.08em] text-[#8b96b8]">
              <span>{d.area}</span>
              <Stars n={d.repairability} />
            </div>
            <p className="mt-2.5 text-xs leading-5 text-[#c6ccdf]">{d.detail}</p>
            <div className="mt-2.5 border-l-2 border-[#d63c2a] pl-3 text-[11px] leading-[18px] text-[#e8a79f]">
              {d.impact}
            </div>

            {d.plan && (
              <div className="mt-3 rounded-md border border-[#F7A026]/40 bg-[#F7A026]/5 p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-[#F7A026]">修复方案 · {d.plan.title}</span>
                  <span className="shrink-0 font-tech text-[9px] uppercase tracking-[0.08em] text-[#8b96b8]">{d.plan.duration}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {d.plan.tools.map((t) => (
                    <span key={t} className="rounded-sm border border-white/15 px-1.5 py-0.5 font-tech text-[9px] text-[#c6ccdf]">
                      {t}
                    </span>
                  ))}
                </div>
                <ol className="mt-3 space-y-2">
                  {d.plan.steps.map((s, i) => (
                    <li key={i}>
                      <button
                        type="button"
                        onClick={() => toggleStep(i)}
                        aria-pressed={checkedSteps.has(i)}
                        className="flex w-full cursor-pointer items-start gap-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A026]"
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border font-tech text-[9px] transition-colors duration-150 ${
                            checkedSteps.has(i)
                              ? 'border-[#46c98e] bg-[#46c98e]/20 text-[#46c98e]'
                              : 'border-white/25 text-transparent'
                          }`}
                        >
                          ✓
                        </span>
                        <span className={`text-[11px] leading-[17px] transition-colors duration-150 ${checkedSteps.has(i) ? 'text-[#5c6688] line-through' : 'text-[#c6ccdf]'}`}>
                          {i + 1}. {s}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
                <div className="mt-3 flex items-start gap-2 rounded-sm border border-[#F7A026]/30 px-2.5 py-2">
                  <IconWarn className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F7A026]" />
                  <p className="text-[10px] leading-[16px] text-[#d9b98a]">{d.plan.risk}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default function ReportScreen({ onBack, onRestart }: Props) {
  const [openId, setOpenId] = useState<string | null>('stain')
  const [toast, setToast] = useState(false)

  function save() {
    setToast(true)
    window.setTimeout(() => setToast(false), 2200)
  }

  return (
    <div className="anim-fadeup relative flex h-full flex-col">
      {/* header */}
      <div className="flex items-center justify-between px-4 pt-4">
        <button
          type="button"
          onClick={onBack}
          aria-label="返回首页"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#f4f5f7] transition-colors duration-150 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A026]"
        >
          <IconBack />
        </button>
        <div className="font-tech text-[11px] uppercase tracking-[0.14em] text-[#f4f5f7]">检测报告</div>
        <div className="w-10" aria-hidden="true" />
      </div>

      {/* scrollable body */}
      <div className="mt-3 flex-1 overflow-y-auto pb-5">
        <div className="px-5">
          <div className="font-tech text-[9px] uppercase tracking-[0.12em] text-[#5c6688]">
            {REPORT_META.id} · {REPORT_META.time} · {REPORT_META.model}
          </div>

          {/* card identity */}
          <div className="mt-3 flex items-center gap-4 rounded-lg border border-white/10 bg-[#16224a] p-4">
            <svg viewBox="0 0 40 56" className="h-14 w-10 shrink-0" aria-hidden="true">
              <rect x="1" y="1" width="38" height="54" rx="4" fill="#22264b" stroke="#3a4a7d" />
              <rect x="6" y="7" width="28" height="24" rx="2" fill="url(#hol)"/>
              <defs>
                <linearGradient id="hol" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f0c040" stopOpacity="0.9" />
                  <stop offset="0.5" stopColor="#d63c2a" stopOpacity="0.7" />
                  <stop offset="1" stopColor="#5d8dff" stopOpacity="0.8" />
                </linearGradient>
              </defs>
              <rect x="6" y="35" width="28" height="3" rx="1" fill="#8b96b8" />
              <rect x="6" y="41" width="18" height="3" rx="1" fill="#5c6688" />
            </svg>
            <div className="min-w-0">
              <div className="text-base font-semibold text-[#f4f5f7]">{REPORT_META.cardName}</div>
              <div className="mt-0.5 flex items-center gap-2">
                <span className="text-xs text-[#8b96b8]">{REPORT_META.setInfo}</span>
                <span className="rounded-sm bg-[#f0c040]/15 px-1.5 py-0.5 font-tech text-[9px] tracking-[0.1em] text-[#f0c040]">{REPORT_META.rarity}</span>
              </div>
              <div className="mt-1 font-tech text-[9px] tracking-[0.1em] text-[#5c6688]">
                OCR 置信度 {REPORT_META.ocrConfidence}%
              </div>
            </div>
          </div>

          {/* score panel (trading-card style) */}
          <div className="mt-4 rounded-lg border border-[#f0c040]/25 bg-[#16224a] p-5">
            <div className="font-tech text-[9px] uppercase tracking-[0.14em] text-[#8b96b8]">
              预估等级区间 · 非官方
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="font-bebas text-[64px] leading-none text-[#f0c040]">{SCORE.range}</span>
              <span className="font-tech text-[10px] tracking-[0.1em] text-[#5c6688]">/ 10</span>
            </div>
            <div className="mt-3 h-[2px] w-full bg-[#d63c2a]" />
            <div className="mt-3 grid grid-cols-3 divide-x divide-white/10">
              {SCORE.stats.map((s) => (
                <div key={s.label} className="px-2 text-center first:pl-0 last:pr-0">
                  <div className="font-bebas text-3xl text-[#f4f5f7]">{s.value}</div>
                  <div className="mt-0.5 font-tech text-[8px] uppercase tracking-[0.1em] text-[#8b96b8]">{s.label}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[10px] leading-4 text-[#5c6688]">
              模拟 PSA 评分维度的参考区间，不代表任何评级机构的官方结果。
            </p>
          </div>

          {/* damage list */}
          <div className="mt-5 flex items-baseline justify-between">
            <h3 className="text-sm font-semibold text-[#f4f5f7]">损伤清单</h3>
            <span className="font-tech text-[10px] tracking-[0.1em] text-[#8b96b8]">{DAMAGES.length} 项</span>
          </div>
          <div className="mt-2 rounded-lg border border-white/10 bg-[#16224a]">
            {DAMAGES.map((d) => (
              <DamageRow
                key={d.id}
                d={d}
                open={openId === d.id}
                onToggle={() => setOpenId(openId === d.id ? null : d.id)}
              />
            ))}
          </div>

          {/* transparency note */}
          <div className="mt-4 rounded-md border border-white/10 px-3.5 py-3 text-[10px] leading-[16px] text-[#8b96b8]">
            本报告包含「本卡经过养护处理」的透明披露声明，建议在交易时随卡出示。CardRenew 不会帮助隐瞒修复历史。
          </div>
        </div>
      </div>

      {/* footer CTA */}
      <div className="border-t border-white/10 bg-[#0f1f3d] px-5 pb-6 pt-3">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={save}
            className="flex-1 cursor-pointer rounded-md bg-[#F7A026] py-3.5 font-tech text-xs font-bold uppercase tracking-[0.16em] text-[#0f1f3d] transition-all duration-150 hover:bg-[#ffb84d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A026] active:scale-[0.98]"
          >
            保存到档案
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="flex-1 cursor-pointer rounded-md border border-[#F7A026] py-3.5 font-tech text-xs uppercase tracking-[0.16em] text-[#F7A026] transition-all duration-150 hover:bg-[#F7A026] hover:text-[#0f1f3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A026] active:scale-[0.98]"
          >
            重新检测
          </button>
        </div>
      </div>

      {/* toast */}
      {toast && (
        <div className="anim-toast absolute bottom-24 left-1/2 z-10 rounded-md border border-[#46c98e]/50 bg-[#0e2a1f] px-4 py-2.5 font-tech text-[11px] tracking-[0.08em] text-[#46c98e]">
          已保存 · 档案 CR-20261207-0842
        </div>
      )}
    </div>
  )
}
