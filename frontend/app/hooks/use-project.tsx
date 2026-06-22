import type { CreateProjectFormData } from '@/components/project/create-project';
import type { UpdateProjectFormData } from '@/components/project/update-project';
import { getData, postData, updateData } from '@/lib/fetch-util';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import { data } from 'react-router';

export const UseCreateProject = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: {
            projectData: CreateProjectFormData;
            workspaceId: string;
        }) => postData(`/projects/${data.workspaceId}/create-project`, data.projectData),
        onSuccess: (data: any) => {
            queryClient.invalidateQueries({
                queryKey: ['workspace', data.workspace]
            });
        }
    });
}


export const UseProjectQuery = (projectId: string) => {
    return useQuery({
        queryKey: ['project', projectId],
        queryFn: () => getData(`/projects/${projectId}/tasks`),
    });
};

export const UseUpdateProjectMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (data: {
            projectData: UpdateProjectFormData;
            projectId: string;
        }) => updateData(`/projects/${data.projectId}`, data.projectData),
        onSuccess: (data: any) => {
            queryClient.invalidateQueries({
                queryKey: ["project", data._id]
            }),
                // all projects list refetch
                queryClient.invalidateQueries({
                    queryKey: ["projects"],
                });
        }
    })
}
