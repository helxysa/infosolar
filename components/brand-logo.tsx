import Image from 'next/image'
import { cn } from '@/lib/utils'

type BrandLogoProps = {
  className?: string
  priority?: boolean
}

export function BrandLogo({ className, priority }: BrandLogoProps) {
  return (
    <span
      className={cn(
        'inline-flex h-10 w-10 shrink-0 overflow-hidden rounded-xl',
        'bg-white/15 ring-2 ring-white/35 shadow-md',
        className
      )}
    >
      <Image
        src="/avatars/logo.jpg"
        alt="InforSolar"
        width={44}
        height={44}
        className="h-full w-full object-contain"
        priority={priority}
      />
    </span>
  )
}
