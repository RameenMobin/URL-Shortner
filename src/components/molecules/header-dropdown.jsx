import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { LinkIcon, LogOut } from "lucide-react"
import { UrlState } from '@/context'
import { Link, useNavigate } from "react-router-dom"
import useFetch from "@/hooks/use-fetch"
import { logout } from "@/db/apiAuth"
export const HeaderDropdown = () => {
    const {user, loading, fetchUser} = UrlState();
    const navigate = useNavigate();
    const {fn: logoutFn} = useFetch(logout);
    const handleLogout = async () => {
        await logoutFn();
        navigate('/');
        await fetchUser();
    }
    return (
                <DropdownMenu>
                    <DropdownMenuTrigger className="w-10 rounded-full overflow-hidden">
                    <Avatar>
                        <AvatarImage src={user.user_metadata.profile_pic} referrerPolicy="no-referrer" />
                        <AvatarFallback>
                            {user.user_metadata.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                        </AvatarFallback>
                    </Avatar>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuGroup>
                        <DropdownMenuLabel>{user.user_metadata.name}</DropdownMenuLabel>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                        <DropdownMenuItem>
                            <Link to='/dashboard' className='flex'>
                                <LinkIcon className='mr-2 w-4 h-4' />
                                My Links
                            </Link>
                            
                            
                        </DropdownMenuItem>
                        <DropdownMenuItem className='text-red-400' onClick={handleLogout}>
                            <LogOut className='mr-2 w-4 h-4' />
                            <span>Logout</span>
                        </DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>)
}