import MediaItem from './MediaItem'
import { mediaItems } from '../data/media'

function MediaFeed() {
  return (
    <div className="feed">
      <div className="feed__list">
        {mediaItems.map((item) => (
          <MediaItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default MediaFeed
