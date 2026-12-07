import { profile } from '../data'
import Wave from './Wave'

export default function About() {
  return (
    <section className="about section tint" id="about">
      <Wave />
      <div className="wrap ab-photo-grid">
        <div className="ab-photo-only">
          <img src={profile.avatar} alt={profile.full} />
        </div>
      </div>
    </section>
  )
}
