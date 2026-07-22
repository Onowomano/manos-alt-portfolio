import Sidebar from './components/Sidebar'
import MediaFeed from './components/MediaFeed'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="layout">
      <Sidebar />
      <MediaFeed />
      <Footer />
    </div>
  )
}

export default App
