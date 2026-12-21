import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer>
      © {new Date().getFullYear()} {profile.shortName} · {profile.title}
    </footer>
  )
}
