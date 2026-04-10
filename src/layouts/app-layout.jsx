import Header from '@/components/header'
import React from 'react'
import { Outlet } from 'react-router-dom'

const AppLayout = () => {
  return (
    <div>
        <main className='container mx-auto min-h-screen w-full px-4 sm:px-6'>
            {/* {Header} */}
            <Header />
            {/* body */}
            <Outlet />
        </main>            
        {/* {Footer} */}
        <div className="p-10 text-center bg-gray-800 mt-10">
            Made with ❤️ by Rameen
        </div>

    </div>
  )
}

export default AppLayout