import BackButton from '@/components/back-button';
import { Loader } from '@/components/loader';
import { CommentSection } from '@/components/task/comment-section';
import { SubTasksDetails } from '@/components/task/sub-tasks';
import TaskActivity from '@/components/task/task-activity';
import { TaskAssigneesSelector } from '@/components/task/task-assignees-selector';
import { TaskDescription } from '@/components/task/task-description';
import { TaskPrioritySelector } from '@/components/task/task-priority-selector';
import { TaskStatusSelector } from '@/components/task/task-status-selector';
import { TaskTitle } from '@/components/task/task-title';
import Watchers from '@/components/task/watchers';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useArchivedTaskMutation, useDeleteTaskMutation, useTaskByIdQuery, useWatchTaskMutation } from '@/hooks/use-task';
import { useAuth } from '@/provider/auth-context';
import type { Project, Task } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { Eye, EyeOff } from 'lucide-react';
import React from 'react'
import { useNavigate, useParams } from 'react-router'
import { toast } from 'sonner';

const TaskDetails = () => {
    const { user } = useAuth();
    const { mutate: deleteTask, isPending: deletingTask } = useDeleteTaskMutation();
    const { mutate: watchTask, isPending: watchingTask } = useWatchTaskMutation();
    const { mutate: archievedTask, isPending: archivingTask } = useArchivedTaskMutation();
    const { taskId, projectId, workspaceId } = useParams<
        {
            taskId: string;
            projectId: string;
            workspaceId: string;
        }
    >();
    const navigate = useNavigate();

    const { data, isLoading } = useTaskByIdQuery(taskId!) as {
        data: {
            task: Task;
            project: Project;
        };
        isLoading: boolean;
    };
    if (isLoading) {
        return <div ><Loader /></div>;
    }
    if (!data) {
        return (<div className='flex items-center justify-center h-screen'>
            <div className='text-2xl font-bold'>No task found</div>
        </div>);

    }
    const goBack = () => navigate(-1);
    //delete task 
    const handleDeleteTask = () => {
        deleteTask({ taskId: taskId! }, {
            onSuccess: () => {
                goBack()
                toast.success("Task deleted successfully");

            },
            onError: (error: any) => {
                console.log(error);
                const errorMessage =
                    error?.response?.data?.message ||
                    "Something went wrong";
                toast.error(errorMessage)
            }
        })
    }

    const { task, project } = data;
    const isUserWatching = task?.watchers?.some(
        (watcher) => watcher._id.toString() === user?._id.toString()
    )




    const members = task?.assignees || [];
    // console.log(data);

    const handleWatchTask = () => {
        watchTask(
            { taskId: task._id },
            {
                onSuccess: () => {
                    toast.success("Task watched");
                },
                onError: () => {
                    toast.error("Failed to watch task");
                },
            }
        );
    };

    const handleAchievedTask = () => {
        archievedTask(
            { taskId: task._id },
            {
                onSuccess: () => {
                    toast.success("Task achieved");
                },
                onError: () => {
                    toast.error("Failed to achieve task");
                },
            }
        );
    };


    return (

        <div className='container mx-auto p-0 py-4 md:px-4'>
            {/*task header*/}
            <div className='flex flex-col md:flex-row items-center justify-between mb-6'>

                <div className='flex flex-col md:flex-row md:items-center'>

                    <BackButton />
                    <h1 className='text-xl md:text-2xl font-bold'>{task.title.toUpperCase()}</h1>
                    {
                        task.isArchived && < Badge className='ml-2' variant={'outline'}>
                            Archived
                        </Badge>
                    }
                </div>

                <div className='flex space-x-2 mt-4 md:mt-0 '>
                    <Button className='w-fit'
                        variant={'outline'}
                        size="sm"
                        onClick={handleWatchTask}
                        disabled={watchingTask}
                    >{isUserWatching ? <><EyeOff className='mr-2 size-4' /> Unwatch</> : <> <Eye className='mr-2 size-4' />Watch</>}</Button>
                    <Button
                        className='w-fit'
                        variant={'outline'}
                        size="sm"
                        onClick={handleAchievedTask}
                        disabled={archivingTask}>
                        {task.isArchived ? "Unarchived" : "Archived"}
                    </Button>
                </div>
            </div>

            <div className='flex flex-col lg:flex-row gap-6'>
                <div className=' lg:col-span-2 ' >
                    <div className='bg-card rounded-lg p-6 shadow-sm mb-6 w-max'>
                        <div className='flex flex-col md:flex-row justify-between items-center mb-4'>
                            <div>
                                <Badge
                                    variant={
                                        task.priority === "High"
                                            ? "destructive"
                                            : task.priority === "Medium"
                                                ? "default"
                                                : "outline"
                                    }
                                    className="mb-2 capitalize"
                                >
                                    {task.priority} Priority
                                </Badge>

                                <TaskTitle title={task.title.toUpperCase()} taskId={task._id} />

                                <div className="text-sm md:text-base text-muted-foreground">
                                    Created at:{" "}
                                    {formatDistanceToNow(new Date(task.createdAt), {
                                        addSuffix: true,
                                    })}
                                </div>
                            </div>

                            <div className='flex items-center gap-2 mt-4 md:mt-0'>
                                <TaskStatusSelector status={task.status} taskId={task._id} />
                                <Button
                                    variant={"destructive"}
                                    size="sm"
                                    onClick={handleDeleteTask}
                                    className="hidden md:block"
                                >
                                    Delete Task
                                </Button>
                            </div>

                        </div>
                        <div className="mb-6">
                            <h3 className="text-sm font-medium text-muted-foreground mb-0">
                                Description
                            </h3>

                            <TaskDescription
                                description={task.description || ""}
                                taskId={task._id}
                            />
                        </div>
                        <TaskAssigneesSelector
                            task={task}
                            assignees={task.assignees}
                            projectMembers={project.members as any}
                        />
                        <TaskPrioritySelector priority={task.priority} taskId={task._id} />
                        <SubTasksDetails subTasks={task.subTasks || []} taskId={task._id} />

                    </div>
                    <CommentSection taskId={task._id} members={project.members as any} />
                </div>



                {/* right side */}
                <div className="w-full">
                    <Watchers watchers={task.watchers || []} />

                    <TaskActivity resourceId={task._id} />
                </div>
            </div>
        </div>
    )
}

export default TaskDetails