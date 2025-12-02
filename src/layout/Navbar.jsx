import { useNavigate } from 'react-router-dom'
import logo from '../assets/logo/logo.png'
import Button from '../Componenet/Button/Button'

export default function Navbar() {
    const navigation = useNavigate()
    return (
        <section className='bg-gray-800 flex items-center justify-between  px-8 fixed top-0 z-50 h-20 w-full'>
            <div className=''>
                <img src={logo} alt="" srcset="" className='h-20 w-20' />
            </div>
            <div className='flex items-center gap-4'>
                <div className='text-white hover:text-orange-500 cursor-pointer' onClick={() => navigation('home')}>
                    <p>Home</p>
                </div>
                <div className='text-white hover:text-orange-500 cursor-pointer'>
                    <p>Destination</p>
                </div>
                <div className='text-white hover:text-orange-500 cursor-pointer'>
                    <p>My Bookings</p>
                </div>
                <div className='text-white hover:text-orange-500 cursor-pointer'>
                    <p>Tours</p>
                </div>
                <div className='text-white hover:text-orange-500 cursor-pointer'>
                    <p>Blogs</p>
                </div>
            </div>
            <div className='flex gap-4'>
                <Button
                    children={"SignIn"}
                    variant='white'
                    size='sm'
                />
                <Button
                    children={"SignUp"}
                    variant='orange'
                    size='sm'
                />
            </div>
        </section >
    )
}