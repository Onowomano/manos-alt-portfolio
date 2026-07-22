// Each entry renders one item in the scrolling feed.
// type: 'video' | 'gif' | 'placeholder'
// - video: { id, type: 'video', src: '/media/your-file.mp4', poster: '/media/your-poster.jpg' }
// - gif:   { id, type: 'gif', src: '/media/your-file.gif', alt: 'description' }
// Drop the actual files in public/media/ and reference them here with a leading slash.
export const mediaItems = [
  { id: 1, type: 'video', src: '/media/semicolon-motion.webm' },
  { id: 2, type: 'video', src: '/media/obengine-motion.webm' },
  { id: 3, type: 'video', src: '/media/unyte-motion.mp4' },
  { id: 4, type: 'video', src: '/media/vasiti-motion.webm' },
 
]
