
import { useState } from "react";
import {
    Archive,
    CalendarDays,
    FolderKanban,
    RotateCcw,
    Trash2,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

import { Loader } from "@/components/loader";

import {
    useArchivedTasksQuery,
    useArchivedTaskMutation,
    useDeleteTaskMutation,
} from "@/hooks/use-task";

import type { Task } from "@/types";
import { toast } from "sonner";

const ArchivedTasksPage = () => {
    const [search, setSearch] = useState("");

    const { data, isPending } =
        useArchivedTasksQuery(search) as {
            data: Task[];
            isPending: boolean;
        };

    const tasks = data || [];

    const {
        mutate: archiveTask,
        isPending: archivingTask,
    } = useArchivedTaskMutation();

    const {
        mutate: deleteTask,
        isPending: deletingTask,
    } = useDeleteTaskMutation();

    const handleRestoreTask = (
        taskId: string
    ) => {
        archiveTask(
            { taskId },
            {
                onSuccess: () => {
                    toast.success(
                        "Task restored successfully"
                    );
                },

                onError: (error: any) => {
                    toast.error(
                        error?.response?.data?.message ||
                        "Failed to restore task"
                    );
                },
            }
        );
    };

    const handleDeleteTask = (
        taskId: string
    ) => {
        deleteTask(
            { taskId },
            {
                onSuccess: () => {
                    toast.success(
                        "Task deleted successfully"
                    );
                },

                onError: (error: any) => {
                    toast.error(
                        error?.response?.data?.message ||
                        "Failed to delete task"
                    );
                },
            }
        );
    };

    return (
        <div className="min-h-screen bg-muted/40 p-6">

            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div>
                    <h1 className="text-4xl font-bold tracking-tight">
                        Archived Tasks
                    </h1>

                    <p className="mt-2 text-muted-foreground">
                        Restore or permanently delete archived tasks.
                    </p>
                </div>

                <Input
                    placeholder="Search archived tasks..."
                    className="w-[250px]"
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                />
            </div>

            {isPending ? (
                <Loader />
            ) : tasks.length === 0 ? (

                <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed bg-background py-20 text-center">

                    <Archive className="mb-4 size-12 text-muted-foreground" />

                    <h2 className="text-2xl font-bold">
                        No Archived Tasks
                    </h2>

                    <p className="mt-2 text-muted-foreground">
                        No archived tasks found.
                    </p>

                </div>

            ) : (

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                    {tasks.map((task) => (

                        <Card
                            key={task._id}
                            className="rounded-3xl border-none shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
                        >

                            <CardContent className="p-6">

                                <div className="mb-4 flex items-start justify-between">

                                    <div>

                                        <h2 className="line-clamp-1 text-xl font-bold">
                                            {task.title}
                                        </h2>

                                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                                            {task.description}
                                        </p>

                                    </div>

                                    <Badge variant="outline">
                                        Archived
                                    </Badge>

                                </div>

                                <div className="space-y-4">

                                    <div className="flex items-center justify-between text-sm">

                                        <div className="flex items-center gap-2 text-muted-foreground">

                                            <FolderKanban className="size-4" />

                                            <span>
                                                {task.project?.title}
                                            </span>

                                        </div>

                                        <Badge>
                                            {task.priority}
                                        </Badge>

                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">

                                        <CalendarDays className="size-4" />

                                        {task.dueDate
                                            ? new Date(
                                                task.dueDate
                                            ).toLocaleDateString()
                                            : "No Due Date"}

                                    </div>

                                    <div className="flex items-center justify-between pt-4">

                                        <div className="flex -space-x-2">

                                            {task.assignees?.map(
                                                (user) => (

                                                    <Avatar
                                                        key={user._id}
                                                        className="border-2 border-background"
                                                    >

                                                        <AvatarImage
                                                            src={
                                                                user.profilePicture
                                                            }
                                                        />

                                                        <AvatarFallback>
                                                            {user.name?.[0]}
                                                        </AvatarFallback>

                                                    </Avatar>
                                                )
                                            )}

                                        </div>

                                        <div className="flex gap-2">

                                            <Button
                                                size="sm"
                                                variant="outline"
                                                disabled={
                                                    archivingTask
                                                }
                                                onClick={() =>
                                                    handleRestoreTask(
                                                        task._id
                                                    )
                                                }
                                            >
                                                <RotateCcw className="mr-2 size-4" />
                                                Restore
                                            </Button>

                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                disabled={
                                                    deletingTask
                                                }
                                                onClick={() =>
                                                    handleDeleteTask(
                                                        task._id
                                                    )
                                                }
                                            >
                                                <Trash2 className="mr-2 size-4" />
                                                Delete
                                            </Button>

                                        </div>

                                    </div>

                                </div>

                            </CardContent>

                        </Card>

                    ))}
                </div>

            )}
        </div>
    );
};

export default ArchivedTasksPage;

