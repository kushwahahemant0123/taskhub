import type { Project } from '@/types';
import React from 'react'
import { NoDataFound } from '../no-data-found';
import { Link } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import ProjectCard from '../project/project-card';
import { getProjectProgress } from '@/lib';

interface ProjectListProps {
    workspaceId: string;
    projects: Project[];
    onCreateProject: () => void;
}

const ProjectList = ({
    workspaceId,
    projects,
    onCreateProject,

}: ProjectListProps) => {
    console.log(projects.length)

    return (

        <div>
            <h3 className='text-xl font-medium mb-4'>Projects</h3>
            <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>

                {

                    projects.length == 0 ? (
                        <NoDataFound
                            title='No project found'
                            description='Crdate a project to get started'
                            buttonText='Create Project'
                            buttonAction={onCreateProject} />
                    ) : (projects.map((project) => {

                        const projectProgress = getProjectProgress(project.tasks);
                        console.log(projectProgress);
                        console.log(project);
                        return (
                            <ProjectCard
                                key={project._id}
                                project={project}
                                progress={projectProgress}
                                workspaceId={workspaceId} />


                        )
                    }))}
            </div>
        </div>
    )
}

export default ProjectList;