import type { SocialIconId } from '../types'

type SocialIconProps = {
  icon: SocialIconId
}

export function SocialIcon({ icon }: SocialIconProps) {
  switch (icon) {
    case 'email':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
          <rect
            x="3"
            y="5"
            width="18"
            height="14"
            rx="1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M3 7l9 7 9-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="miter"
          />
        </svg>
      )
    case 'github':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
          <path
            fill="currentColor"
            d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.32.1-2.74 0 0 .84-.27 2.75 1.02A9.3 9.3 0 0112 6.84c.85.01 1.71.12 2.51.35 1.91-1.29 2.75-1.02 2.75-1.02.55 1.42.2 2.48.1 2.74.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.12 10.12 0 0022 12.26C22 6.58 17.52 2 12 2z"
          />
        </svg>
      )
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            fill="currentColor"
            d="M7 10v7H5v-7h2zm-1-3.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM9 10h2v1.05h.03c.28-.53.97-1.1 2-1.1 2.14 0 2.53 1.41 2.53 3.25V17h-2v-4.1c0-.98-.02-2.24-1.37-2.24-1.33 0-1.53 1.04-1.53 2.11V17H9v-7z"
          />
        </svg>
      )
    default:
      return null
  }
}