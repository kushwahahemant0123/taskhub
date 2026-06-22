import type { TaskPriority } from "@/types";

import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

import { useUpdateTaskPriorityMutation } from "@/hooks/use-task";





export const TaskPrioritySelector = ({
    taskId,
    priority
}: { taskId: string; priority: TaskPriority }) => {

    const { mutate, isPending } = useUpdateTaskPriorityMutation();

    const handlePriorityChange = (value: string) => {
        mutate(
            { taskId, priority: value as TaskPriority },
            {
                onSuccess: () => {
                    toast.success("Priority updated successfully");
                },
                onError: (error: any) => {
                    const errorMessage = error.response?.data?.message;

                    toast.error(errorMessage);
                    console.log(error);
                }
            }

        )



    };
    return (
        <Select value={priority || ""} onValueChange={handlePriorityChange}>

            <SelectTrigger className="w-[180px]" disabled={isPending}>
                <SelectValue placeholder="Priority" />
            </SelectTrigger>

            <SelectContent>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
            </SelectContent>
        </Select>
    )


}