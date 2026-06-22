// My Tasks Page (Task List UI)
import React from 'react';
import {
    CalendarDays,
    Clock3,
    Flag,
    FolderKanban,
    Paperclip,
    MessageSquare,
} from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const task = {
    title: 'Build Project Management Dashboard',
    description:
        'Create a responsive dashboard with analytics, authentication, charts and task management features.',
    status: 'In Progress',
    priority: 'High',
    project: {
        name: 'Task Manager Pro',
    },
    assignees: [
        {
            _id: '1',
            name: 'Hemant',
            avatar: 'https://i.pravatar.cc/150?img=11',
        },
        {
            _id: '2',
            name: 'Ayushi',
            avatar: 'https://i.pravatar.cc/150?img=12',
        },
    ],
    watchers: [
        {
            _id: '3',
            name: 'Avi',
            avatar: 'https://i.pravatar.cc/150?img=13',
        },
    ],
    dueDate: '28 May 2026',
    estimateHours: 18,
    actualHours: 9,
    tags: ['React', 'Dashboard', 'Frontend'],
    subTasks: [
        {
            title: 'Setup Layout',
            completed: true,
        },
        {
            title: 'Create Sidebar',
            completed: true,
        },
        {
            title: 'Connect Backend API',
            completed: false,
        },
        {
            title: 'Add Charts Section',
            completed: false,
        },
    ],
    attachments: [
        {
            fileName: 'dashboard-ui.png',
            fileType: 'image/png',
        },
        {
            fileName: 'api-docs.pdf',
            fileType: 'application/pdf',
        },
    ],
    comments: [
        {
            user: 'Ayushi',
            message: 'UI is looking really smooth ✨',
        },
        {
            user: 'Hemant',
            message: 'Working on backend integration.',
        },
    ],
};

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

const completedSubtasks = task.subTasks.filter(
    (task) => task.completed
).length;

const progress =
    (completedSubtasks / task.subTasks.length) * 100 || 0;

const tasks = [
    task,
    {
        ...task,
        title: 'Build Authentication System',
        priority: 'Medium',
        status: 'Review',
    },
    {
        ...task,
        title: 'Create Kanban Board UI',
        priority: 'High',
        status: 'Done',
    },
];

const MyTasksPage = () => {
    return (
        <div className='min-h-screen bg-muted/40 p-6'>
            <div className='mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
                <div>
                    <h1 className='text-4xl font-bold tracking-tight'>My Tasks</h1>
                    <p className='mt-2 text-muted-foreground'>
                        Manage your assigned tasks and track project progress.
                    </p>
                </div>

                <div className='flex gap-3'>
                    <Input placeholder='Search tasks...' className='w-[250px]' />
                    <Button>Create Task</Button>
                </div>
            </div>

            <div className='grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'>
                {tasks.map((task, index) => {
                    const completedSubtasks = task.subTasks.filter(
                        (item) => item.completed
                    ).length;

                    const progress =
                        (completedSubtasks / task.subTasks.length) * 100 || 0;

                    return (
                        <Card
                            key={index}
                            className='rounded-3xl border-none shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl'
                        >
                            <CardContent className='p-6'>
                                <div className='mb-4 flex items-start justify-between gap-3'>
                                    <div>
                                        <h2 className='line-clamp-1 text-xl font-bold'>
                                            {task.title}
                                        </h2>

                                        <p className='mt-1 line-clamp-2 text-sm text-muted-foreground'>
                                            {task.description}
                                        </p>
                                    </div>

                                    <Badge variant={getStatusVariant(task.status)}>
                                        {task.status}
                                    </Badge>
                                </div>

                                <div className='mb-5 flex flex-wrap gap-2'>
                                    {task.tags.map((tag, tagIndex) => (
                                        <Badge key={tagIndex} variant='outline'>
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>

                                <div className='space-y-4'>
                                    <div className='flex items-center justify-between text-sm'>
                                        <div className='flex items-center gap-2 text-muted-foreground'>
                                            <FolderKanban className='h-4 w-4' />
                                            <span>{task.project.name}</span>
                                        </div>

                                        <Badge variant='destructive'>{task.priority}</Badge>
                                    </div>

                                    <div className='flex items-center justify-between text-sm'>
                                        <div className='flex items-center gap-2 text-muted-foreground'>
                                            <CalendarDays className='h-4 w-4' />
                                            <span>{task.dueDate}</span>
                                        </div>

                                        <div className='flex items-center gap-1 text-muted-foreground'>
                                            <Clock3 className='h-4 w-4' />
                                            <span>{task.estimateHours}h</span>
                                        </div>
                                    </div>

                                    <div>
                                        <div className='mb-2 flex items-center justify-between text-sm'>
                                            <span className='font-medium'>Progress</span>

                                            <span className='text-muted-foreground'>
                                                {completedSubtasks}/{task.subTasks.length}
                                            </span>
                                        </div>

                                        <Progress value={progress} className='h-2' />
                                    </div>

                                    <div className='flex items-center justify-between pt-3'>
                                        <div className='flex items-center -space-x-3'>
                                            {task.assignees.map((user) => (
                                                <Avatar
                                                    key={user._id}
                                                    className='border-2 border-background'
                                                >
                                                    <AvatarImage src={user.avatar} />
                                                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                                                </Avatar>
                                            ))}
                                        </div>

                                        <Button size='sm'>View Details</Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default MyTasksPage;
