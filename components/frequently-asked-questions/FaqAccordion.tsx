'use client'

import { useCallback, useRef, useState } from 'react'
import FaqItem from './FaqItem'
import type { FaqItem as FaqItemType } from './faqData'

interface FaqAccordionProps {
  items: FaqItemType[]
  idPrefix?: string
}

export default function FaqAccordion({ items, idPrefix = 'faq' }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  const toggle = useCallback((i: number) => {
    setOpenIndex(curr => (curr === i ? null : i))
  }, [])

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
      const last = items.length - 1
      let target: number | null = null
      if (e.key === 'ArrowDown') target = i === last ? 0 : i + 1
      else if (e.key === 'ArrowUp') target = i === 0 ? last : i - 1
      else if (e.key === 'Home') target = 0
      else if (e.key === 'End') target = last
      if (target !== null) { e.preventDefault(); buttonRefs.current[target]?.focus() }
    },
    [items.length]
  )

  return (
    <div className="rounded-3xl border border-[#102333]/10 bg-white p-6 shadow-lg shadow-[#102333]/5 sm:p-8">
      {items.map((item, i) => (
        <FaqItem
          key={item.question}
          id={`${idPrefix}-${i}`}
          question={item.question}
          answer={item.answer}
          open={openIndex === i}
          onToggle={() => toggle(i)}
          onKeyDown={(e) => onKeyDown(e, i)}
          buttonRef={(el) => { buttonRefs.current[i] = el }}
        />
      ))}
    </div>
  )
}
