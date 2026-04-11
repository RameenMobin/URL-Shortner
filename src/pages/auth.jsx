import React from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { AuthTabs } from '@/components/molecules/auth-tabs'
import { UrlState } from '@/context'

const Auth = () => {
  let [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const {isAuthenticated, loading} = UrlState();
  const longLink = searchParams.get("createNew");

  // does the navigation to the dashboard if the user is authenticated and the loading is false
  useEffect(() => {
    if (isAuthenticated && !loading)
      navigate(`/dashboard?${longLink ? `createNew=${longLink}` : ""}`);
  }, [isAuthenticated, loading, navigate]);

  return (
    <div className="mt-36 flex flex-col items-center gap-10">
      <h1 className="text-5xl font-extrabold">
        {searchParams.get("createNew")
          ? "Hold up! Let's login first.."
          : "Login / Signup"}
      </h1>
      <AuthTabs />
    </div>
  );
}

export default Auth