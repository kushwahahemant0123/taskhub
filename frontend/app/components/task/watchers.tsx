import React from 'react'

import type { User } from '@/types'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'

const Watchers = ({ watchers }: { watchers: User[] }) => {
    return (
        <div>
            <h3 className='text-lg font-medium mb-4'>
                Watchers
            </h3>
            <div>
                {watchers && watchers.length > 0 ? (
                    watchers.map((watcher) => (
                        <div key={watcher._id} className='flex items-center gap-2'>
                            <Avatar>
                                <AvatarImage src={watcher.profilePicture} />
                                <AvatarFallback>{watcher.name.charAt(0)}</AvatarFallback>


                            </Avatar>

                            <p className='text-sm text-muted-foreground'>{watcher.name}</p>
                        </div>
                    ))
                ) : (<p className='text-sm text-muted-foreground'>No watchers</p>)}
            </div>
        </div>
    )
}

export default Watchers