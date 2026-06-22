import { RecentProjects } from '@/components/dashboard/recent-projects';
import { StatsCard } from '@/components/dashboard/stat-card';
import { StatisticsCharts } from '@/components/dashboard/statistics-charts';
import { UpcomingTasks } from '@/components/dashboard/upcoming-tasks';
import Loader from '@/components/ui/loader';
import { useGetWorkspaceStatsQuery } from '@/hooks/use-workspace';
import type { Project, ProjectStatusData, StatsCardProps, Task, TaskPriorityData, TaskTrendsData, WorkspaceProductivityData } from '@/types';

import { useSearchParams } from 'react-router';

const Dashboard = () => {
    const [searchParams] = useSearchParams()
    const workspaceId = searchParams.get("workspaceId");
    const { data, isPending } = useGetWorkspaceStatsQuery(workspaceId!,) as {
        data: {
            stats: StatsCardProps,
            taskTrendsData: TaskTrendsData[],
            projectStatusData: ProjectStatusData[],
            taskPriorityData: TaskPriorityData[],
            workspaceProductivityData: WorkspaceProductivityData[],
            upcomingTasks: Task[];
            recentProjects: Project[];
        },
        isPending: boolean;


    }
    if (!workspaceId) {
        return (
            <div className="flex h-[60vh] items-center justify-center">
                <h2 className="text-xl font-semibold text-muted-foreground">
                    No workspace found
                </h2>
            </div>
        );
    }
    if (isPending) {
        console.log(data);
        return (
            <div>
                <Loader />
            </div>
        )
    }
    console.log(data)
    return (
        <div className="space-y-8 2xl:space-y-12">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Dashboard</h1>
            </div>

            <StatsCard data={data.stats} />
            <StatisticsCharts
                stats={data.stats}
                taskTrendsData={data.taskTrendsData}
                projectStatusData={data.projectStatusData}
                taskPriorityData={data.taskPriorityData}
                workspaceProductivityData={data.workspaceProductivityData}
            />

            <div className="grid gap-6 lg:grid-cols-2">
                <RecentProjects data={data.recentProjects} />
                <UpcomingTasks data={data.upcomingTasks} />
            </div>


        </div>
    )
}

export default Dashboard;