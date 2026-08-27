import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Users from './pages/Users'
import Photos from './pages/Photos'
import UserDetail from './pages/UserDetail'
import PhotoDetail from './pages/PhotoDetail'
import Home from './pages/Home'


function App() {
  return (
    <div className="bg-gray-400 min-h-screen p-4">
      <Navbar />
      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/users' element={<Users />} />
          <Route path='/users/:id' element={<UserDetail />} />
          <Route path='/photos' element={<Photos />} />
          <Route path='/photos/:id' element={<PhotoDetail />} />
      </Routes>
    </div>
  )
}
export default App
