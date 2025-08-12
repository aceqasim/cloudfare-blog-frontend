import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Posts from './components/Posts.jsx'
import Post from './components/Post.jsx'

const App = () => {
  return (
    <>
      <Routes>
        <Route index path="/" element={<Posts />} />
        <Route path="/post/:id" element={<Post />} />
      </Routes>
    </>
  )
}

export default App