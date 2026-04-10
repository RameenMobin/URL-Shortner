import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { LandingAccordian } from '@/components/molecules/landing-accordian'

const Landing = () => {
    const [longUrl, setLongUrl] = useState('')
    const navigate = useNavigate()
    const handleShorten = (e) => {
        e.preventDefault()
        if (longUrl) {
            navigate(`/auth?createNew=${longUrl}`)        
        }
        
    }

  return (
    <div className="flex flex-col items-center">
        <h2 className="my-10 sm:my-16 text-3xl sm:text-6xl lg:text-7xl text-white text-center font-extrabold">
            The only URL Shortener <br /> you&rsquo;ll ever need! 👇
        </h2>
        <form onSubmit={handleShorten} className="sm:h-14 flex flex-col sm:flex-row w-full md:w-2/4 gap-2">
            <Input
             type="url"
             placeholder="Enter your loooong URL"
             value={longUrl}
             onChange={(e) => setLongUrl(e.target.value)}
             className="h-full flex-1 py-4 px-4"
            />
            <Button  type="submit" className="h-full" variant="destructive">Shorten</Button>
        </form>
        <img
            src="/banner1.jpg" // replace with 2 in small screens
            className="w-full my-11 md:px-11"
        />
        <LandingAccordian />
    </div>
  )
}

export default Landing