export default function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="anim-fadeup flex h-full flex-col dots-dim">
      {/* brand mark */}
      <div className="flex items-center gap-3 px-6 pt-10">
        <svg viewBox="0 0 40 40" className="h-9 w-9 text-[#F7A026]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <rect x="12" y="6" width="16" height="24" rx="2.5" />
          <path d="M4 12V4h8M36 12V4h-8M4 24v8h8M36 24v8h-8" />
        </svg>
        <div className="font-tech text-[10px] uppercase text-[#8b96b8]">
          CR-PROTO · v0.1
        </div>
      </div>

      {/* wordmark */}
      <div className="px-6 pt-14">
        <div className="font-bebas text-[64px] leading-[0.9] text-[#f4f5f7]">
          CARD
          <br />
          RENEW
        </div>
        <div className="mt-3 text-xl font-semibold tracking-[0.3em] text-[#F7A026]">
          卡焕新
        </div>
        <p className="mt-4 max-w-[26ch] text-sm leading-6 text-[#8b96b8]">
          让每一张宝可梦卡牌，都有一次被安全拯救的机会。
        </p>
        <div className="mt-6 h-[2px] w-14 bg-[#d63c2a]" />
      </div>

      {/* features */}
      <div className="mt-10 flex-1 space-y-5 px-6">
        {[
          { n: '01', t: '拍 6 张引导照片', d: '取景框 + 实时质检，零门槛上手' },
          { n: '02', t: 'AI 损伤报告', d: '8 类损伤识别，附评级影响与置信度' },
          { n: '03', t: '分步修复指导', d: '白名单教程，风险前置，全程留档' },
        ].map((f) => (
          <div key={f.n} className="flex items-start gap-4">
            <span className="font-bebas text-2xl text-[#F7A026]">{f.n}</span>
            <div>
              <div className="text-sm font-medium text-[#f4f5f7]">{f.t}</div>
              <div className="mt-0.5 text-xs leading-5 text-[#8b96b8]">{f.d}</div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="px-6 pb-8">
        <button
          type="button"
          onClick={onStart}
          className="w-full cursor-pointer rounded-md bg-[#F7A026] py-4 font-tech text-sm font-bold uppercase tracking-[0.18em] text-[#0f1f3d] transition-all duration-150 hover:bg-[#ffb84d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A026] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1f3d] active:scale-[0.98]"
        >
          开始检测
        </button>
        <p className="mt-3 text-center font-tech text-[10px] uppercase tracking-[0.12em] text-[#5c6688]">
          高保真原型 · 演示数据
        </p>
      </div>
    </div>
  )
}
