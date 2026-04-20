'use client'

type OpenFormButtonProps = {
  href: string
  label: string
}

export default function OpenFormButton ({ href, label }: OpenFormButtonProps) {
  return (
    <button
      type="button"
      className="inline-flex items-center justify-center  border border-black bg-black px-5 py-3 font-semibold text-white transition-opacity hover:opacity-85 hover:cursor-pointer"
      onClick={() => window.open(href, '_blank', 'noopener,noreferrer')}
    >
      {label}
    </button>
  )
}
