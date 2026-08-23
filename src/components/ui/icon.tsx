import {
  ArrowRight,
  Code2,
  Palette,
  Sparkles,
  Zap,
  type LucideIcon,
} from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  ArrowRight,
  Code2,
  Palette,
  Sparkles,
  Zap,
}

interface DynamicIconProps {
  name: string
  className?: string
}

export function Icon({ name, className }: DynamicIconProps) {
  const LucideIcon = icons[name] ?? Sparkles
  return <LucideIcon className={className} aria-hidden />
}
