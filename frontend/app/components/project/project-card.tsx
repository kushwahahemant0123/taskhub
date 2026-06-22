import type { Project } from '@/types'
import React from 'react'
import { Link } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { CalendarDays } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { getTaskStatusColor } from '@/lib';
import { Progress } from '../ui/progress';

interface ProjectCardProps {
    project: Project;
    progress: number;
    workspaceId: string;
}

const ProjectCard = ({
    project,
    progress,
    workspaceId
}: ProjectCardProps) => {
    return (
        <Link to={`/workspaces/${workspaceId}/projects/${project._id}`}>
            <Card className='transition-all duration-300 hover:shadow-md hover:translate-y-1'>
                <CardHeader>
                    <div className='flex items-center justify-between'>
                        <CardTitle>
                            {project.title}
                        </CardTitle>
                        <span className={cn("text-sx rounded-full", getTaskStatusColor(project.status))}>
                            {project.status}
                        </span>
                    </div>
                    <CardDescription className='line-clamp-2'>
                        {project.description || "No descrioption"}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div>
                        <div>
                            <div className='flex justify-between'>
                                <span>Progress</span>
                                <span>{progress}%</span>
                            </div>
                            <Progress value={progress} className='h2' />
                        </div>

                        <div className='flex items-center justify-between mt-1.5'>
                            <div className='flex items-center text-sm text-muted-foreground'>
                                <span>{project.tasks.length}</span>
                                <span>Tasks</span>
                            </div>
                            {project.dueDate && (
                                <div className='flex items-center text-xs text-muted-foreground'>
                                    <CalendarDays />
                                    <span>{format(project.dueDate, "MMM d, yyyy")}</span>
                                </div>
                            )}
                        </div>

                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}

export default ProjectCard;