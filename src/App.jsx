import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ArtistProfile from './pages/ArtistProfile.jsx'
import ArtworkDetail from './pages/ArtworkDetail.jsx'
import Timeline from './pages/Timeline.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/artist/:id" element={<ArtistProfile />} />
      <Route path="/artwork/:id" element={<ArtworkDetail />} />
      <Route path="/history" element={<Timeline />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}
