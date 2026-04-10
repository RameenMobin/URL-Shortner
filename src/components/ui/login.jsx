import React, { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { BeatLoader } from 'react-spinners'
import Error from './error'
import * as yup from 'yup'
import { login } from '@/db/apiAuth'
import useFetch from '@/hooks/use-fetch'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { UrlState } from '@/context'

const Login = () => {

    let [searchParams] = useSearchParams();
    const longLink = searchParams.get("createNew");

    const navigate = useNavigate();
    const [errors, setError] = useState([])
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    })
    const {fetchUser} = UrlState();
    const handleInputChange = (e) => {
        setFormData({ ...formData, 
            [e.target.name]: e.target.value
        })
    }
    const {data, loading, error, fn: loginFn} = useFetch(login ,formData);
    useEffect(() => {
        if (error == null && data){
            navigate(`/dashboard?${longLink ? `createNew=${longLink}` : ""}`);
            fetchUser();
        }
    }, [data, error])

    const handleLogin = async () => {
        setError([])
        try {
            const schema = yup.object().shape({
                email: yup.string()
                    .email('Invalid email')
                    .required('Email is required'),
                password: yup.string()
                    .min(6, 'Password must be at least 6 characters')
                    .required('Password is required'),
            })
            await schema.validate(formData, { abortEarly: false })
            
            // this is the api call function that is used to login the user
            await loginFn();
            console.log(data)   
        } catch (error) {
            const newErrors = {};
            error.inner.forEach(err => {
                newErrors[err.path] = err.message;
            });
            setError(newErrors)
        }
    }
  return (
    <div>
        <Card>
            <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>Login to your account</CardDescription>
            </CardHeader>
            {error && <Error message={error.message} />}
            <CardContent className="space-y-2">
                <div className="space-y-1">
                    <Input
                        name="email"
                        type="email"
                        placeholder="Enter Email"
                        onChange={handleInputChange}
                    />
                    {errors.email && < Error message={errors.email} />}
                </div>
                <div className="space-y-1">
                    <Input
                        name="password"
                        type="password"
                        placeholder="Enter Password"
                        onChange={handleInputChange}
                    />
                    {errors.password && < Error message={errors.password} />}
                </div>            
            </CardContent>
            <CardFooter>
                <Button onClick={handleLogin}>
                    {loading ? <BeatLoader size={10} color="#36d7b7" /> : "Login"}
                </Button>
            </CardFooter>
        </Card>

    </div>
  )
}

export default Login