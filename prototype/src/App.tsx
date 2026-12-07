import { useCallback, useState } from 'react'
import IntroScreen from './screens/IntroScreen'
import CaptureScreen from './screens/CaptureScreen'
import ProcessingScreen from './screens/ProcessingScreen'
import ReportScreen from './screens/ReportScreen'

type View = 'intro' | 'capture' | 'processing' | 'report'

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 text-[#f4f5f7]">
      <span className="font-tech text-[11px]">22:47</span>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {/* signal */}
        <svg viewBox="0 0 16 12" className="h-3 w-4" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="0.5" />
          <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.5" />
          <rect x="9" y="3" width="3" height="9" rx="0.5" />
          <rect x="13" y="0.5" width="3" height="11.5" rx="0.5" />
        </svg>
        {/* wifi */}
        <svg viewBox="0 0 16 12" className="h-3 w-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M2 4.5a9.5 9.5 0 0 1 12 0" />
          <path d="M4.5 7.5a6 6 0 0 1 7 0" />
          <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
        </svg>
        {/* battery */}
        <svg viewBox="0 0 24 12" className="h-3 w-6" fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="1" y="2" width="19" height="8" rx="2" />
          <rect x="21" y="4.5" width="2.5" height="3" rx="0.5" fill="currentColor" stroke="none" />
          <rect x="3" y="4" width="13" height="4" rx="1" fill="#F7A026" stroke="none" />
        </svg>
      </div>
    </div>
  )
}

export default function App() {
  const [view, setView] = useState<View>('intro')
  const [captureKey, setCaptureKey] = useState(0)

  const toReport = useCallback(() => setView('report'), [])
  const restart = useCallback(() => {
    setCaptureKey((k) => k + 1)
    setView('capture')
  }, [])

  return (
    <div className="dots-navy flex min-h-dvh items-center justify-center bg-[#0c0f24] sm:py-8">
      {/* phone shell: full-bleed on mobile, framed device on desktop */}
      <div className="relative flex min-h-dvh w-full flex-col overflow-hidden bg-[#0f1f3d] sm:h-[820px] sm:min-h-0 sm:w-[390px] sm:rounded-[2.6rem] sm:border sm:border-white/15 sm:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
        <StatusBar />
        <div className="flex-1 overflow-hidden">
          {view === 'intro' && <IntroScreen onStart={() => setView('capture')} />}
          {view === 'capture' && (
            <CaptureScreen
              key={captureKey}
              onBack={() => setView('intro')}
              onDone={() => setView('processing')}
            />
          )}
          {view === 'processing' && <ProcessingScreen onDone={toReport} />}
          {view === 'report' && (
            <ReportScreen onBack={() => setView('intro')} onRestart={restart} />
          )}
        </div>
      </div>
    </div>
  )
}
