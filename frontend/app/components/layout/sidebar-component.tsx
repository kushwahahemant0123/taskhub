import { cn } from '@/lib/utils'
import { useAuth } from '@/provider/auth-context'
import type { Workspace } from '@/types'
import { CheckCircle2, ChevronLeft, ChevronRight, LayoutDashboard, ListCheck, LogOut, Settings, Users, Wrench } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router'
import { Button } from '../ui/button'
import { ScrollArea } from '../ui/scroll-area'
import { SidebarNav } from './sizebar-nav'

export const SideBarComponent = ({ currentWorkspace }: { currentWorkspace: Workspace | null }) => {
    const { user, logout } = useAuth()
    const [IsCollapesed, setIsCollapesed] = useState(false);
    const navItems = [
        {
            title: "Dashboard",
            href: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            title: "Workspaces",
            href: "/workspaces",
            icon: Users,
        },
        {
            title: "My Tasks",
            href: "/my-tasks",
            icon: ListCheck,
        },
        {
            title: "Members",
            href: "/members",
            icon: Users
        },
        {
            title: "Achieved",
            href: "/achieved",
            icon: CheckCircle2,
        },
        {
            title: "Settings",
            href: "/settings",
            icon: Settings,
        },
    ]
    return (
        <div className={cn('flex flex-col border-r bg-sidebar transition-all duration-300',
            IsCollapesed ? "w-16 md:w[80px]" : "w-16 md:w-[240px]"
        )}>
            <div className='flex h-14 items-center border-b px-4 mb-4'>
                <Link to='/dashboard' className='flex items-center'>
                    {
                        !IsCollapesed && (
                            <div className='flex items-center gap-2'>
                                <Wrench className='size-6 text-blue-500' />
                                <span className='font-semibold text-lg hidden md:block'>TaskHub</span>
                            </div>
                        )}
                </Link>
                <Button variant={'ghost'} size='icon' className='ml-auto hidden md:block' onClick={() => setIsCollapesed(!IsCollapesed)}>
                    {IsCollapesed ? (<ChevronRight className='size-4' />) : (
                        <ChevronLeft className='size-4' />
                    )}
                </Button>

            </div>

            <ScrollArea className='flex-1 px-3 py-2'>
                <SidebarNav
                    items={navItems}
                    isCollapesed={IsCollapesed}
                    className={cn(IsCollapesed && 'items-center space-y-2')}
                    currentWorkspace={currentWorkspace} />
            </ScrollArea>
            <div className='border-t'>
                <Button variant={'ghost'} size={IsCollapesed ? "icon" : 'default'} onClick={logout}>
                    <LogOut className={cn('size-4', IsCollapesed && "mr-2")} />
                    <span className='hidden md:block'>Logout</span>
                </Button>
            </div>
        </div>
    )
}
