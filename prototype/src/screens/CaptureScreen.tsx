import { useEffect, useRef, useState } from 'react'
import { SHOT_STEPS } from '../data'
import { GlyphIcon, IconBack, IconCheck, IconWarn } from '../components/icons'

type CheckState =
  | { phase: 'idle' }
  | { phase: 'running'; lines: number }
  | { phase: 'failed' }

interface Props {
  onBack: () => void
  onDone: () => void
}

const CHECK_LABELS = [
  { key: 'FOCUS', ok: 'OK' },
  { key: 'EXPOSURE', ok: 'OK' },
  { key: 'GLARE', ok: 'OK' },
]

export default function CaptureScreen({ onBack, onDone }: Props) {
  const [step, setStep] = useState(0)
  const [captured, setCaptured] = useState<boolean[]>(
    Array(SHOT_STEPS.length).fill(false),
  )
  const [check, setCheck] = useState<CheckState>({ phase: 'idle' })
  const [flash, setFlash] = useState(false)
  const retakenRef = useRef<Record<number, boolean>>({})
  const timersRef = useRef<number[]>([])

  const current = SHOT_STEPS[step]
  const capturedCount = captured.filter(Boolean).length
  const allCaptured = capturedCount === SHOT_STEPS.length

  useEffect(() => {
    const timers = timersRef.current
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [])

  function runCapture() {
    if (check.phase === 'running') return
    setFlash(true)
    timersRef.current.push(window.setTimeout(() => setFlash(false), 300))
    setCheck({ phase: 'running', lines: 0 })
    ;[1, 2, 3].forEach((n, i) => {
      timersRef.current.push(
        window.setTimeout(() => setCheck({ phase: 'running', lines: n }), 350 + i * 320),
      )
    })
    timersRef.current.push(
      window.setTimeout(() => {
        // deterministic demo: first attempt on step 4 (index 3, 侧光纹理) fails the glare check
        if (step === 3 && !retakenRef.current[step]) {
          setCheck({ phase: 'failed' })
          return
        }
        const next = [...captured]
        next[step] = true
        setCaptured(next)
        setCheck({ phase: 'idle' })
        if (step < SHOT_STEPS.length - 1) {
          timersRef.current.push(
            window.setTimeout(() => setStep(step + 1), 500),
          )
        }
      }, 1450),
    )
  }

  function retake() {
    retakenRef.current[step] = true
    setCheck({ phase: 'idle' })
    timersRef.current.push(window.setTimeout(runCapture, 200))
  }

  const checking = check.phase === 'running'

  return (
    <div className="anim-fadeup flex h-full flex-col">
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
        <div className="font-tech text-[11px] uppercase tracking-[0.14em] text-[#f4f5f7]">
          AI 损伤检测
        </div>
        <div className="font-tech text-[11px] text-[#F7A026]">
          {String(Math.min(step + 1, 6)).padStart(2, '0')}/06
        </div>
      </div>

      {/* progress dots */}
      <div className="mt-3 flex justify-center gap-2.5" aria-hidden="true">
        {SHOT_STEPS.map((s, i) => (
          <span
            key={s.id}
            className={[
              'h-1.5 rounded-full transition-all duration-200',
              captured[i]
                ? 'w-5 bg-[#F7A026]'
                : i === step
                  ? 'w-5 bg-[#f4f5f7]'
                  : 'w-1.5 bg-[#33406b]',
            ].join(' ')}
          />
        ))}
      </div>

      {/* step copy */}
      <div className="px-6 pt-4">
        <div className="flex items-baseline gap-3">
          <span className="font-bebas text-2xl text-[#F7A026]">
            {String(step + 1).padStart(2, '0')}
          </span>
          <h2 className="text-lg font-semibold text-[#f4f5f7]">{current.title}</h2>
        </div>
        <p className="mt-1.5 text-xs leading-5 text-[#8b96b8]">{current.hint}</p>
      </div>

      {/* viewfinder */}
      <div className="relative flex flex-1 items-center justify-center px-6 py-4">
        <div className="dots-navy relative w-[228px] overflow-hidden rounded-2xl border border-white/20 bg-[#0c0f24] aspect-[2.5/3.5]">
          {/* corner brackets */}
          <span className="absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-[#F7A026]" aria-hidden="true" />
          <span className="absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-[#F7A026]" aria-hidden="true" />
          <span className="absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-[#F7A026]" aria-hidden="true" />
          <span className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-[#F7A026]" aria-hidden="true" />

          {/* card silhouette + glyph */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#5c6688]">
            <GlyphIcon glyph={current.glyph} className="h-14 w-14" />
            <span className="font-tech text-[10px] uppercase tracking-[0.14em]">
              {current.title}
            </span>
          </div>

          {/* scan overlay */}
          {checking && (
            <div className="anim-fadein absolute inset-0 overflow-hidden bg-[#0f1f3d]/70">
              <div className="anim-scan absolute left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-[#F7A026] to-transparent" />
              <div className="absolute inset-x-4 top-4 font-tech text-[10px] uppercase tracking-[0.14em] text-[#F7A026]">
                SCANNING…
              </div>
            </div>
          )}

          {/* flash */}
          {flash && <div className="anim-flash absolute inset-0 bg-white" />}

          {/* fail banner */}
          {check.phase === 'failed' && (
            <div className="anim-fadein absolute inset-x-0 bottom-0 border-t border-[#d63c2a]/60 bg-[#2a1110] px-4 py-3">
              <div className="flex items-center gap-2 text-[#d63c2a]">
                <IconWarn />
                <span className="font-tech text-[10px] uppercase tracking-[0.12em]">
                  GLARE TOO STRONG · 反光过强
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-4 text-[#e8a79f]">
                建议将光源角度调至 45° 并降低亮度后重拍。
              </p>
              <button
                type="button"
                onClick={retake}
                className="mt-2.5 w-full cursor-pointer rounded border border-[#d63c2a] py-2 font-tech text-[11px] uppercase tracking-[0.14em] text-[#d63c2a] transition-colors duration-150 hover:bg-[#d63c2a] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d63c2a] active:scale-[0.98]"
              >
                重新拍摄
              </button>
            </div>
          )}
        </div>
      </div>

      {/* quality readout console */}
      <div className="mx-6 min-h-[54px] rounded-md border border-white/10 bg-[#0c0f24] px-3 py-2">
        {checking ? (
          <div className="space-y-1">
            {CHECK_LABELS.slice(0, (check as { lines: number }).lines).map((l) => (
              <div key={l.key} className="anim-fadein flex justify-between font-tech text-[10px] tracking-[0.12em]">
                <span className="text-[#8b96b8]">{l.key}</span>
                <span className="text-[#46c98e]">{l.ok}</span>
              </div>
            ))}
          </div>
        ) : check.phase === 'failed' ? (
          <div className="flex justify-between font-tech text-[10px] tracking-[0.12em]">
            <span className="text-[#8b96b8]">GLARE</span>
            <span className="text-[#d63c2a]">FAIL</span>
          </div>
        ) : (
          <div className="flex h-full items-center justify-center font-tech text-[10px] uppercase tracking-[0.14em] text-[#5c6688]">
            READY · 点击快门拍摄
          </div>
        )}
      </div>

      {/* thumbnails + shutter */}
      <div className="flex items-center justify-between px-6 pb-6 pt-4">
        <div className="grid grid-cols-3 gap-1.5" aria-label="已拍摄照片">
          {SHOT_STEPS.map((s, i) => (
            <span
              key={s.id}
              className={[
                'flex h-8 w-8 items-center justify-center rounded border transition-colors duration-200',
                captured[i]
                  ? 'border-[#F7A026] bg-[#F7A026]/15 text-[#F7A026]'
                  : 'border-white/15 text-transparent',
              ].join(' ')}
            >
              {captured[i] && <IconCheck className="h-3.5 w-3.5" />}
            </span>
          ))}
        </div>

        {allCaptured ? (
          <button
            type="button"
            onClick={onDone}
            className="cursor-pointer rounded-md bg-[#F7A026] px-5 py-3 font-tech text-xs font-bold uppercase tracking-[0.16em] text-[#0f1f3d] transition-all duration-150 hover:bg-[#ffb84d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A026] active:scale-[0.98]"
          >
            生成报告 →
          </button>
        ) : (
          <button
            type="button"
            onClick={runCapture}
            disabled={checking || check.phase === 'failed'}
            aria-label="拍摄"
            className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border-4 border-[#F7A026] transition-all duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A026] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1f3d] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span
              className={[
                'h-10 w-10 rounded-full transition-colors duration-200',
                checking ? 'bg-[#8b96b8]' : 'bg-[#F7A026]',
              ].join(' ')}
            />
          </button>
        )}
      </div>
    </div>
  )
}
