import type { ReactElement } from 'react'

interface P {
  className?: string
}

const stroke = {
  width: '1em',
  height: '1em',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}
const fill = {
  width: '1em',
  height: '1em',
  viewBox: '0 0 24 24',
  fill: 'currentColor',
  'aria-hidden': true,
}

export const IconGitHub = ({ className }: P): ReactElement => (
  <svg {...fill} className={className}>
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
  </svg>
)
export const IconLinkedIn = ({ className }: P): ReactElement => (
  <svg {...fill} className={className}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
)
export const IconInstagram = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)
export const IconLeetCode = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M9 7l-5 5 5 5M15 7l5 5-5 5M13.5 5l-3 14" />
  </svg>
)
export const IconMail = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
)
export const IconArrowUpRight = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
)
export const IconArrowRight = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)
export const IconArrowLeft = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
)
export const IconArrowDown = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
)
export const IconArrowUp = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
)
export const IconChevron = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M6 9l6 6 6-6" />
  </svg>
)
export const IconPin = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)
export const IconCheck = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)
export const IconClose = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)
export const IconMenu = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M4 8h16M4 16h16" />
  </svg>
)
export const IconDownload = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" />
  </svg>
)
export const IconCopy = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V6a2 2 0 0 1 2-2h9" />
  </svg>
)
export const IconSend = ({ className }: P): ReactElement => (
  <svg {...stroke} className={className}>
    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
)
