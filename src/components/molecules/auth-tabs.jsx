import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Login from '@/components/ui/login'
  import Signup from '@/components/ui/signup'

export const AuthTabs = () => {
    return (
        <Tabs defaultValue="login" className="w-[400px]">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="signup">Signup</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <Login />
        </TabsContent>
        <TabsContent value="signup">
            <Signup />    
        </TabsContent>
      </Tabs>
    )
}

export default AuthTabs