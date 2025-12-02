import { Outlet } from 'react-router-dom'
import './App.css'
import HomeLayout from './layout/HomeLayout'
import Navbar from './layout/Navbar'

function App() {
  return (
    <div>
      <Navbar />
      <main className='p-3'>
        <Outlet />
      </main>
    </div>
  )
}

export default App
