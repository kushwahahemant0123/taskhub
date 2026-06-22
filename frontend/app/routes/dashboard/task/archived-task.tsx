import React, { useState } from 'react';

import {
    CalendarDays,
    Clock3,
    FolderKanban,
} from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { useGetMyTasksQuery } from '@/hooks/use-task';
import type { Task } from '@/types';
import Loader from '@/components/ui/loader';
import { Link } from 'react-router';



const getStatusVariant = (status: string) => {
    switch (status) {
        case 'Done':
            return 'default';

        case 'In Progress':
            return 'secondary';

        case 'Review':
            return 'outline';

        default:
            return 'outline';
    }
};

const MyTasksPage = () => {

    const [search, setSearch] = useState("");

    const { data, isPending } =
        useGetMyTasksQuery(search) as {
            data: Task[];
            isPending: boolean
        }

    const tasks = data || [];

    const handleViewDetails = () => {

    }



    return (
        <div className='min-h-screen bg-muted/40 p-6'>

            {/* HEADER */}

            <div className='mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>

                <div>
                    <h1 className='text-4xl font-bold tracking-tight'>
                        My Tasks
                    </h1>

                    <p className='mt-2 text-muted-foreground'>
                        Manage your assigned tasks and track progress.
                    </p>
                </div>

                <div className='flex gap-3'>

                    <Input
                        placeholder='Search tasks...'
                        className='w-[250px]'
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <Button>Create Task</Button>

                </div>

            </div>

            {/* TASK GRID */}

            {isPending ? <Loader /> : tasks.length === 0 ? (

                <div className='col-span-full flex flex-col items-center justify-center rounded-3xl border border-dashed bg-background py-20 text-center'>

                    <h2 className='text-2xl font-bold'>
                        No Archived Tasks Found
                    </h2>

                    <p className='mt-2 text-muted-foreground'>
                        No No Archived tasks matched your search.
                    </p>

                </div>

            ) : <div className='grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'>

                {tasks.map((task: any) => {

                    const completedSubtasks =
                        task.subTasks?.filter(
                            (item: any) => item.completed
                        ).length || 0;

                    const progress =
                        (completedSubtasks /
                            (task.subTasks?.length || 1)) *
                        100 || 0;

                    return (
                        <Card
                            key={task._id}
                            className='rounded-3xl border-none shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl'
                        >
                            <CardContent className='p-6'>

                                {/* TITLE */}

                                <div className='mb-4 flex items-start justify-between gap-3'>

                                    <div>

                                        <h2 className='line-clamp-1 text-xl font-bold'>
                                            {task.title}
                                        </h2>

                                        <p className='mt-1 line-clamp-2 text-sm text-muted-foreground'>
                                            {task.description}
                                        </p>

                                    </div>

                                    <Badge
                                        variant={getStatusVariant(task.status)}
                                    >
                                        {task.status}
                                    </Badge>

                                </div>

                                {/* TAGS */}

                                <div className='mb-5 flex flex-wrap gap-2'>

                                    {task.tags?.map(
                                        (tag: string, index: number) => (
                                            <Badge
                                                key={index}
                                                variant='outline'
                                            >
                                                {tag}
                                            </Badge>
                                        )
                                    )}

                                </div>

                                {/* DETAILS */}

                                <div className='space-y-4'>

                                    <div className='flex items-center justify-between text-sm'>

                                        <div className='flex items-center gap-2 text-muted-foreground'>

                                            <FolderKanban className='h-4 w-4' />

                                            <span>
                                                {task.project?.title}
                                            </span>

                                        </div>

                                        <Badge className={task.priority === "High"
                                            ? "bg-red-500 text-white"
                                            : task.priority === "Medium"
                                                ? "bg-orange-500 text-white"
                                                : "bg-slate-500 text-white"}>
                                            {task.priority}
                                        </Badge>

                                    </div>

                                    <div className='flex items-center justify-between text-sm'>

                                        <div className='flex items-center gap-2 text-muted-foreground'>

                                            <CalendarDays className='h-4 w-4' />

                                            <span>
                                                {task.dueDate
                                                    ? new Date(
                                                        task.dueDate
                                                    ).toLocaleDateString()
                                                    : 'No Due Date'}
                                            </span>

                                        </div>

                                        <div className='flex items-center gap-1 text-muted-foreground'>

                                            <Clock3 className='h-4 w-4' />

                                            <span>
                                                {task.estimateHours || 0}h
                                            </span>

                                        </div>

                                    </div>

                                    {/* ASSIGNEES */}

                                    <div className='flex items-center justify-between pt-3'>

                                        <div className='flex items-center -space-x-3'>

                                            {task.assignees?.map((user: any) => (

                                                <Avatar
                                                    key={user._id}
                                                    className='border-2 border-background'
                                                >

                                                    <AvatarImage
                                                        src={user.profilePicture}
                                                    />

                                                    <AvatarFallback>
                                                        {user.name?.[0]}
                                                    </AvatarFallback>

                                                </Avatar>

                                            ))}

                                        </div>

                                        <Link
                                            to={`/workspaces/${task.project?.workspace}/projects/${task.project?._id}/tasks/${task._id}`}
                                        >
                                            <Button size='sm'>
                                                View Details
                                            </Button>
                                        </Link>
                                    </div>

                                </div>

                            </CardContent>
                        </Card>
                    );
                })}
            </div>}
        </div >
    );
};

export default MyTasksPage;