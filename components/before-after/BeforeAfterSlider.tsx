'use client'

import Image from 'next/image'
import { ArrowLeftRight } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'

interface BeforeAfterSliderProps {
  beforeImage: string
  afterImage: string
  beforeAlt?: string
  afterAlt?: string
  beforeLabel?: string
  afterLabel?: string
  initialPosition?: number
  className?: string
}

function Layer({ image, alt }: { image: string; alt: string }) {
  return (
    <div className="absolute inset-0 h-full w-full">
      <Image src={image} alt={alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-center" draggable={false} />
    </div>
  )
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt = 'Before photo',
  afterAlt = 'After photo',
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
  initialPosition = 50,
  className,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)
  const [position, setPosition] = useState(initialPosition)

  const setFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, pct)))
  }, [])

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      draggingRef.current = true
      e.currentTarget.setPointerCapture(e.pointerId)
      setFromClientX(e.clientX)
    },
    [setFromClientX]
  )

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return
      setFromClientX(e.clientX)
    },
    [setFromClientX]
  )

  const endDrag = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }, [])

  const onKeyDown = useCallback((e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setPosition(p => Math.max(0, p - 5)) }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setPosition(p => Math.min(100, p + 5)) }
    else if (e.key === 'Home') { e.preventDefault(); setPosition(0) }
    else if (e.key === 'End') { e.preventDefault(); setPosition(100) }
  }, [])

  return (
    <div
      ref={containerRef}
      className={`relative aspect-[4/3] w-full touch-none select-none overflow-hidden rounded-2xl bg-[#102333]/5 ${className ?? ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <Layer image={afterImage} alt={afterAlt} />

      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Layer image={beforeImage} alt={beforeAlt} />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 z-30 rounded-full border border-white/30 bg-[#102333]/75 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 z-30 rounded-full border border-white/30 bg-[#FFC928] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#102333] shadow-sm">
        {afterLabel}
      </span>

      <div className="pointer-events-none absolute inset-y-0 z-20" style={{ left: `${position}%` }}>
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(16,35,51,0.25)]" />
        <button
          type="button"
          role="slider"
          aria-label="Drag to compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-orientation="horizontal"
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="pointer-events-auto absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#102333]/10 bg-white text-[#102333] shadow-lg transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928]"
        >
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
