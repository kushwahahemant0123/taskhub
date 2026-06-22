import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Loader from '@/components/ui/loader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetWorkspaceDetailsQuery } from '@/hooks/use-workspace';
import type { Workspace } from '@/types';
import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'

const Members = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const workspaceId = searchParams.get("workspaceId");
    const initialSearch = searchParams.get("search") || "";
    const [search, setSearch] = useState<string>(initialSearch);

    useEffect(() => {

        const params: Record<string, string> = {};
        searchParams.forEach((Value, key) => {
            params[key] = Value;
        });
        params.search = search;

        setSearchParams(params, { replace: true });

    }, [search]

    );
    useEffect(() => {
        const urlSearch = searchParams.get('search') || "";
        if (urlSearch !== search) setSearch(urlSearch);
    }, [searchParams]);

    const { data, isLoading } = useGetWorkspaceDetailsQuery(workspaceId!) as {
        data: Workspace;
        isLoading: boolean;
    };
    if (isLoading) {
        return (
            <div>
                <Loader />
            </div>
        )
    }
    if (!data || !workspaceId) return <div>No workspace found</div>;

    const filteredMembers = data?.members?.filter(
        (member) =>
            member.user.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()) ||
            member.user.email.toLocaleLowerCase().includes(search.toLocaleLowerCase()) ||
            member.role?.toLocaleLowerCase().includes(search.toLocaleLowerCase())
    );
    return (

        <div className='space-y-6'>
            <div className='flex items-start md:items-center justify-between'>
                <h1 className='text-2xl font-bold'>Workspace Members</h1>

            </div>
            <Input placeholder='search members....'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className='max-w-md' />

            <Tabs defaultValue="list">
                <TabsList>
                    <TabsTrigger value='list'>
                        List View
                    </TabsTrigger>
                    <TabsTrigger value='board'>
                        Board View
                    </TabsTrigger>
                </TabsList>

                <TabsContent value='list'>
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                Members
                            </CardTitle>
                            <CardDescription>
                                {filteredMembers?.length} members in your workspace
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div>
                                {filteredMembers.map((member) => (
                                    <div key={member.user._id}
                                        className='flex flex-col md:flex-row  items-center justify-between p-4 gap-3'>
                                        <div className='flex items-center space-x-4'>
                                            <Avatar className='bg-gray-500'>
                                                <AvatarImage src={member.user.profilePicture} />
                                                <AvatarFallback>
                                                    {member.user.name.charAt(0)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p>{member.user.name}</p>
                                                <p>{member.user.email}</p>
                                            </div>

                                        </div>
                                        <div className='flex items-center space-x-1 ml-11 md:ml-0'>
                                            <Badge
                                                variant={["admin", "owner"].includes(member.role) ? "destructive" : "secondary"} className='capitalize'>
                                                {member.role}
                                            </Badge>
                                            <Badge variant={"outline"}>{data.name}</Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value='board'>
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                        {
                            filteredMembers.map((member) => {
                                const fullName = member.user.name;
                                const words = fullName ? fullName.trim().split(/\s+/) : [];
                                const firstInitial = words[0] ? words[0].charAt(0) : '';
                                const lastInitial = words.length > 1 ? words[words.length - 1].charAt(0) : '';
                                return (
                                    <Card key={member.user._id} className='w-auto'>
                                        <CardContent className='p-6 flex flex-col items-center text-center'>
                                            <Avatar className='bg-gray-500 size-20 mb-4'>
                                                <AvatarImage src={member.user.profilePicture} />
                                                <AvatarFallback className='uppercase'>

                                                    {firstInitial + lastInitial}
                                                </AvatarFallback>
                                            </Avatar>
                                            <h3 className='text-lg font-medium mb-2' >
                                                {member.user.name}
                                            </h3>
                                            <p className='text-sm text-gray-500 mb-2'>{member.user.email}</p>
                                            <Badge variant={["admin", "owner"].includes(member.role) ? "destructive" : "secondary"}>
                                                {member.role}
                                            </Badge>
                                        </CardContent>
                                    </Card>
                                )
                            })
                        }
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default Members