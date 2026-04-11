import React, { useState } from 'react'
import { BarLoader } from 'react-spinners'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Filter, FilterIcon } from 'lucide-react'
import Error from '@/components/ui/error'
import useFetch from '@/hooks/use-fetch'
import { getUrls } from '@/db/apiUrls'
import { getClicks } from '@/db/apiClicks'
import { useEffect } from 'react'
import { UrlState } from '@/context'
import LinkCard from '@/components/ui/link-card'
import { CreateLink } from '@/components/ui/create-link'
const Dashboard = () => {

  const [search, setSearch] = useState('')
  const {user} = UrlState();
  const {data: urls, loading, error, fn: fnUrls} = useFetch(getUrls, user.id);
  
  const {data: clicks, loading: loadingClicks, error: errorClicks, fn: fnClicks} = useFetch(getClicks, urls?.map(url => url.id));
  
  useEffect(() => {
    fnUrls();
   
  }, []);

  useEffect(() => {
    if (urls?.length > 0) {
      fnClicks();
    }
  }, [urls]);

  const filteredUrls = urls?.filter(url => url.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className='flex flex-col gap-8'>
      {
        (loading || loadingClicks) && <BarLoader width={"100%"} color="#36d7b7" />}
      
        <div className='grid grid-cols-2 gap-4'>

        
          <Card>
            <CardHeader>
              <CardTitle>Links Created</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{urls?.length}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Total Clicks</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{clicks?.length}</p>
            </CardContent>
          </Card>
        </div>
        <div className='flex justify-between'>
          <h1 className='text-4xl font-extrabold'>Your Links</h1>
          {/* <Button>Create New Link</Button> */}
          <CreateLink />
        </div>

        <div className='relative'>
          <Input type='text' placeholder='Search your links' 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <FilterIcon className='absolute right-2 top-2 p-1' />
        </div>
       { error && <Error message='No links found' />}
       {(filteredUrls || []).map((url, i) => (
        <LinkCard key={i} url={url} fetchUrls={fnUrls} />
      ))}
    </div>
  )
}

export default Dashboard