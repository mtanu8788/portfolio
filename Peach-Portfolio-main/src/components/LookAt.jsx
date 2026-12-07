import { profile } from '../data'

const BASE = import.meta.env.BASE_URL

export default function LookAt({ className = "", label = "Portrait" }) {
  return <img src={`${BASE}${profile.avatar}`} className={className} alt={label} />
}
