import { Link } from 'react-router-dom'
import { VIDEO_STYLES } from '../data/videoPricing'
import { VideoCard } from './VideoCard'

export function VideoWork() {
  return (
    <div className="videos">
      <div>
        <h3>Video work</h3>
        <p>Short video ads we made to show three styles. They are concept demos: our own ideas, not client projects.</p>
        <p><Link to="/ai-promo-videos" className="link">See styles and prices</Link></p>
      </div>
      <ul className="trio">
        {VIDEO_STYLES.map(({ title, video, poster }) => (
          <li key={video}>
            <VideoCard title={title} video={video} poster={poster} />
            <p>{title}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
