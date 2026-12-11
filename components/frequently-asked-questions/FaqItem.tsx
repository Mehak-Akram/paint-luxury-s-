import { Minus, Plus } from 'lucide-react'
import type { FaqItem } from './faqData'

interface FaqItemProps extends FaqItem {
  id: string
  open: boolean
  onToggle: () => void
  onKeyDown?: (e: React.KeyboardEvent<HTMLButtonElement>) => void
  buttonRef?: (el: HTMLButtonElement | null) => void
}

export default function FaqItem({ question, answer, id, open, onToggle, onKeyDown, buttonRef }: FaqItemProps) {
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`

  return (
    <div className="border-b border-[#102333]/10 transition-colors duration-300 last:border-b-0">
      <h3 className="m-0">
        <button
          type="button"
          id={buttonId}
          ref={buttonRef}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          onKeyDown={onKeyDown}
          className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-300 hover:text-[#FFC928] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928] rounded-lg"
        >
          <span className="font-serif text-base font-bold tracking-tight text-[#102333] sm:text-lg">{question}</span>
          <span
            className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
              open ? 'border-[#FFC928] bg-[#FFC928] text-[#102333]' : 'border-[#102333]/15 bg-white text-[#102333] group-hover:border-[#FFC928]/50 group-hover:text-[#FFC928]'
            }`}
            aria-hidden="true"
          >
            {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="pb-5 pr-10 text-sm leading-relaxed text-gray-600 sm:text-base">{answer}</p>
        </div>
      </div>
    </div>
  )
}
