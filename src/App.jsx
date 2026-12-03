import React from 'react'
import { fetchPhotos } from './api/mediaApi'
const App = () => {
  return (
    <div className="h-screen w-screen bg-gray-950 text-white ">
      <button onClick={() => fetchPhotos('nature')}>Get Photos</button>
    </div>
  )
}

export default App