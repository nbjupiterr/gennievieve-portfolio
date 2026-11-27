import { useState } from 'react'

type ProfileAvatarProps = {
  idleSrc: string
  activeSrc: string
  alt: string
}

export function ProfileAvatar({ idleSrc, activeSrc, alt }: ProfileAvatarProps) {
  const [showActive, setShowActive] = useState(false)

  return (
    <span
      className={`profile-avatar${showActive ? ' profile-avatar--active' : ''}`}
      tabIndex={0}
      role="img"
      aria-label={alt}
      onPointerEnter={() => setShowActive(true)}
      onPointerLeave={() => setShowActive(false)}
      onFocus={() => setShowActive(true)}
      onBlur={() => setShowActive(false)}
    >
      <img
        className="profile-avatar__photo profile-avatar__photo--idle"
        src={idleSrc}
        alt=""
        width={120}
        height={120}
        draggable={false}
      />
      <img
        className="profile-avatar__photo profile-avatar__photo--active"
        src={activeSrc}
        alt=""
        width={120}
        height={120}
        draggable={false}
      />
    </span>
  )
}