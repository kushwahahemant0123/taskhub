import { Button } from '@/components/ui/button';
import Loader from '@/components/ui/loader';
import { useGetWorkspacesQuery } from '@/hooks/use-workspace';
import type { Workspace } from '@/types';
import React, { useState } from 'react'
import { useParams } from 'react-router'

const WorkspaceDetails = () => {

    const { workspaceId } = useParams<{ workspaceId: string }>();
    const [isCreateProject, setIsCreateProject] = useState(false);
    const [isInviteMeber, setInviteMember] = useState(false);

    if (!workspaceId) {
        return <div>No Workspace found</div>;
    }

    const { data, isLoading } = useGetWorkspacesQuery() as {
        data: Workspace[];
        isLoading: boolean;
    };

    if (isLoading) {
        return <Loader />
    }




    return (
        <>
            <div className='space-y-8'>
                <div className='flex items-center justify-baseline'>
                    <h2 className='text-xl md:text-3xl font-bold'></h2>
                    <Button onClick={() => setIsCreatingWorkspace(true)}></Button>
                </div>
            </div>
        </>

    )
}

export default WorkspaceDetails