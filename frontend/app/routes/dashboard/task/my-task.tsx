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

const TaskPage = () => {
    return (
        <div className='min-h-screen bg-muted/40 p-6'>
            <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
                {/* LEFT SECTION */}
                <div className='space-y-6 lg:col-span-2'>
                    {/* TASK HEADER */}
                    <Card className='rounded-3xl border-none shadow-sm'>
                        <CardContent className='p-6'>
                            <div className='flex flex-col gap-4 md:flex-row md:items-start md:justify-between'>
                                <div className='space-y-2'>
                                    <h1 className='text-3xl font-bold tracking-tight'>
                                        {task.title}
                                    </h1>

                                    <p className='max-w-3xl text-muted-foreground'>
                                        {task.description}
                                    </p>
                                </div>

                                <div className='flex items-center gap-2'>
                                    <Badge variant={getStatusVariant(task.status)}>
                                        {task.status}
                                    </Badge>

                                    <Badge variant='destructive'>{task.priority}</Badge>
                                </div>
                            </div>

                            <Separator className='my-6' />

                            <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
                                <div className='space-y-4'>
                                    <div className='flex items-center gap-3'>
                                        <FolderKanban className='h-5 w-5 text-muted-foreground' />

                                        <p className='text-sm'>
                                            <span className='font-semibold'>Project:</span>{' '}
                                            {task.project.name}
                                        </p>
                                    </div>

                                    <div className='flex items-center gap-3'>
                                        <CalendarDays className='h-5 w-5 text-muted-foreground' />

                                        <p className='text-sm'>
                                            <span className='font-semibold'>Due Date:</span>{' '}
                                            {task.dueDate}
                                        </p>
                                    </div>

                                    <div className='flex items-center gap-3'>
                                        <Clock3 className='h-5 w-5 text-muted-foreground' />

                                        <p className='text-sm'>
                                            <span className='font-semibold'>Estimated:</span>{' '}
                                            {task.estimateHours} hrs
                                        </p>
                                    </div>

                                    <div className='flex items-center gap-3'>
                                        <Flag className='h-5 w-5 text-muted-foreground' />

                                        <p className='text-sm'>
                                            <span className='font-semibold'>Actual:</span>{' '}
                                            {task.actualHours} hrs
                                        </p>
                                    </div>
                                </div>

                                <div className='space-y-5'>
                                    <div>
                                        <h3 className='mb-3 text-sm font-semibold'>Assignees</h3>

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
                                    </div>

                                    <div>
                                        <h3 className='mb-3 text-sm font-semibold'>Tags</h3>

                                        <div className='flex flex-wrap gap-2'>
                                            {task.tags.map((tag, index) => (
                                                <Badge key={index} variant='outline'>
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* SUBTASKS */}
                    <Card className='rounded-3xl border-none shadow-sm'>
                        <CardContent className='p-6'>
                            <div className='mb-5 flex items-center justify-between'>
                                <h2 className='text-xl font-bold'>Sub Tasks</h2>

                                <p className='text-sm font-medium text-muted-foreground'>
                                    {completedSubtasks}/{task.subTasks.length} Completed
                                </p>
                            </div>

                            <Progress value={progress} className='mb-6 h-3' />

                            <div className='space-y-3'>
                                {task.subTasks.map((subtask, index) => (
                                    <div
                                        key={index}
                                        className='flex items-center gap-3 rounded-2xl border bg-background p-4'
                                    >
                                        <Checkbox checked={subtask.completed} />

                                        <p
                                            className={`text-sm ${subtask.completed
                                                    ? 'text-muted-foreground line-through'
                                                    : 'font-medium'
                                                }`}
                                        >
                                            {subtask.title}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* COMMENTS */}
                    <Card className='rounded-3xl border-none shadow-sm'>
                        <CardContent className='p-6'>
                            <div className='mb-6 flex items-center gap-2'>
                                <MessageSquare className='h-5 w-5' />

                                <h2 className='text-xl font-bold'>Comments</h2>
                            </div>

                            <div className='space-y-4'>
                                {task.comments.map((comment, index) => (
                                    <div
                                        key={index}
                                        className='rounded-2xl bg-muted p-4'
                                    >
                                        <p className='font-semibold'>{comment.user}</p>

                                        <p className='mt-1 text-sm text-muted-foreground'>
                                            {comment.message}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className='mt-6 flex gap-3'>
                                <Input placeholder='Write a comment...' />

                                <Button>Send</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* RIGHT SIDEBAR */}
                <div className='space-y-6'>
                    {/* ATTACHMENTS */}
                    <Card className='rounded-3xl border-none shadow-sm'>
                        <CardContent className='p-6'>
                            <div className='mb-5 flex items-center gap-2'>
                                <Paperclip className='h-5 w-5' />

                                <h2 className='text-xl font-bold'>Attachments</h2>
                            </div>

                            <div className='space-y-3'>
                                {task.attachments.map((file, index) => (
                                    <div
                                        key={index}
                                        className='rounded-2xl border bg-background p-4'
                                    >
                                        <p className='font-medium'>{file.fileName}</p>

                                        <p className='text-sm text-muted-foreground'>
                                            {file.fileType}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* WATCHERS */}
                    <Card className='rounded-3xl border-none shadow-sm'>
                        <CardContent className='p-6'>
                            <h2 className='mb-5 text-xl font-bold'>Watchers</h2>

                            <div className='space-y-4'>
                                {task.watchers.map((watcher) => (
                                    <div
                                        key={watcher._id}
                                        className='flex items-center gap-3'
                                    >
                                        <Avatar>
                                            <AvatarImage src={watcher.avatar} />
                                            <AvatarFallback>{watcher.name[0]}</AvatarFallback>
                                        </Avatar>

                                        <div>
                                            <p className='font-medium'>{watcher.name}</p>
                                            <p className='text-sm text-muted-foreground'>Watching task</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default TaskPage;
