import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from './ui/button'
import { HeaderDropdown } from './molecules/header-dropdown'
import { UrlState } from '@/context'
import { BarLoader } from 'react-spinners'
const Header = () => {
    const navigate = useNavigate()

    const {user, loading} = UrlState();
    return (
        <>
    <nav className='flex items-center justify-between py-4'>
        <Link to="/">
            <img src="/logo.png" className='h-16' alt="logo" />
        </Link>
        <div>
            {!user ? (
            <Button onClick={() => navigate('/auth')}>Login</Button> )
            : (
            <HeaderDropdown />  
            )}
        </div>  
    </nav>
    {loading && <BarLoader className="mb-4" width={"100%"} color="#36d7b7" />}
    </>
  )
}

export default Header