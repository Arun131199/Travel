import { Outlet } from 'react-router-dom'
import './App.css'
import HomeLayout from './layout/HomeLayout'
import Navbar from './layout/Navbar'
import { SpeedInsights } from '@vercel/speed-insights/react';

function App() {
  return (
    <div>
      <Navbar />
      <main className='p-3'>
        <Outlet />
      </main>
      <SpeedInsights />
    </div>
  )
}

export default App
