import React from 'react'
import { cn } from '#/lib/utils'

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
  href?: string
  iconSrc?: string
  variant?: 'dark' | 'light'
  iconRotation?: string // e.g., 'rotate-90', 'rotate-180'
  hoverTranslate?: 'x' | 'y' // Menentukan arah pergeseran panah saat di-hover
  target?: string
  rel?: string
  className?: string
}

export default function ActionButton({
  label,
  href,
  iconSrc,
  variant = 'dark',
  iconRotation = '',
  hoverTranslate = 'x',
  target,
  rel,
  className,
  ...props
}: ActionButtonProps) {
  
  // Base classes yang selalu ada di setiap tombol
  const baseClasses = "inline-flex items-center justify-center gap-3 px-[30px] py-[15px] rounded-[2px] font-sans font-medium text-base md:text-[18px] transition-all duration-300 group cursor-pointer border"
  
  // Varian warna
  const variantClasses = variant === 'dark' 
    ? "border-[#1f1f1f] text-[#1f1f1f] hover:bg-[#1f1f1f] hover:text-[#fbfbfb]" 
    : "border-[#fbfbfb] text-[#fbfbfb] hover:bg-[#fbfbfb] hover:text-[#1f1f1f]"
  
  // Logika pergeseran ikon panah saat di-hover
  const hoverTranslateClass = hoverTranslate === 'x' 
    ? "group-hover:translate-x-1.5" 
    : "group-hover:translate-y-1.5"
  
  // Logika inversi warna panah saat di-hover
  const iconFilterClass = variant === 'dark'
    ? "filter invert-[12%] sepia-[11%] saturate-[0%] group-hover:invert-0 brightness-0 group-hover:brightness-200"
    : "filter invert-0 group-hover:invert"

  const combinedClasses = cn(baseClasses, variantClasses, className)

  const renderContent = () => (
    <>
      <span>{label}</span>
      {iconSrc && (
        <img
          src={iconSrc}
          alt="Arrow Icon"
          className={`w-4 h-4 object-contain transition-transform ${iconRotation} ${hoverTranslateClass} ${iconFilterClass}`}
        />
      )}
    </>
  )

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={combinedClasses}>
        {renderContent()}
      </a>
    )
  }

  return (
    <button className={combinedClasses} {...props}>
      {renderContent()}
    </button>
  )
}
