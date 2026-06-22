import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { toast } from "sonner";
import type z from "zod";

import { projectSchema } from "@/lib/schema";

import {
    ProjectMemberRole,
    ProjectStatus,
    type MemberProps,
    type Project,
} from "@/types";

import {
    UseUpdateProjectMutation,
} from "@/hooks/use-project";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "../ui/form";

import { Input } from "../ui/input";

import { Textarea } from "../ui/textarea";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "../ui/popover";

import { Checkbox } from "../ui/checkbox";

import { Calendar } from "../ui/calendar";

import { Button } from "../ui/button";

interface UpdateProjectDialogProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    project: Project;
    workspaceMembers: MemberProps[];
}

export type UpdateProjectFormData = z.infer<
    typeof projectSchema
>;

const UpdateProjectDialog = ({
    isOpen,
    onOpenChange,
    project,
    workspaceMembers,
}: UpdateProjectDialogProps) => {
    const form = useForm<UpdateProjectFormData>({
        resolver: zodResolver(projectSchema),

        defaultValues: {
            title: "",
            description: "",

            status: ProjectStatus.PLANNING,

            startDate: undefined,

            dueDate: undefined,

            members: [],

            tags: "",
        },
    });



    useEffect(() => {
        if (project && isOpen) {

            form.reset({
                title: project.title || "",

                description:
                    project.description || "",

                status:
                    project.status ||
                    ProjectStatus.PLANNING,

                startDate: project.startDate
                    ? new Date(
                        project.startDate
                    ).toISOString()
                    : undefined,

                dueDate: project.dueDate
                    ? new Date(
                        project.dueDate
                    ).toISOString()
                    : undefined,

                members:
                    project.members?.map(
                        (member) => ({
                            user: member.user._id,

                            role:
                                member.role as
                                | "manager"
                                | "contributor"
                                | "viewer",
                        })
                    ) || [],

                tags:
                    project.tags?.join(", ") || "",
            });
        }
    }, [project, isOpen, form]);

    const { mutate: updateProject, isPending: updatingProject } =
        UseUpdateProjectMutation();

    const onSubmit = (
        values: UpdateProjectFormData
    ) => {
        updateProject(
            {
                projectId: project._id,

                projectData: {
                    ...values,

                    tags: values.tags
                },
            },
            {
                onSuccess: () => {
                    toast.success(
                        "Project updated successfully"
                    );

                    onOpenChange(false);
                },

                onError: (error: any) => {
                    const errorMessage =
                        error.response?.data?.message;

                    toast.error(errorMessage);
                },
            }
        );
    };


    return (
        <Dialog
            open={isOpen}
            onOpenChange={onOpenChange}
        >
            <DialogContent className="sm:max-w-[540px]">
                <DialogHeader>
                    <DialogTitle>
                        Update Project
                    </DialogTitle>

                    <DialogDescription>
                        Update your project details
                    </DialogDescription>
                </DialogHeader>

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(
                            onSubmit
                        )}
                        className="space-y-6"
                    >
                        {/* title */}

                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Project Title
                                    </FormLabel>

                                    <FormControl>
                                        <Input
                                            {...field}
                                            placeholder="Project Title"
                                        />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* description */}

                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Project Description
                                    </FormLabel>

                                    <FormControl>
                                        <Textarea
                                            {...field}
                                            placeholder="Project Description"
                                            rows={3}
                                        />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* status */}

                        <FormField
                            control={form.control}
                            name="status"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Project Status
                                    </FormLabel>

                                    <FormControl>
                                        <Select
                                            value={field.value}
                                            onValueChange={
                                                field.onChange
                                            }
                                        >
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Select Project Status" />
                                            </SelectTrigger>

                                            <SelectContent>
                                                {Object.values(
                                                    ProjectStatus
                                                ).map((status) => (
                                                    <SelectItem
                                                        key={status}
                                                        value={status}
                                                    >
                                                        {status}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* dates */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* start date */}

                            <FormField
                                control={form.control}
                                name="startDate"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Start Date
                                        </FormLabel>

                                        <FormControl>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <Button
                                                        variant={"outline"}
                                                        className={`w-full justify-start text-left font-normal ${!field.value
                                                            ? "text-muted-foreground"
                                                            : ""
                                                            }`}
                                                    >
                                                        <CalendarIcon className="size-4 mr-2" />

                                                        {field.value ? (
                                                            format(
                                                                new Date(
                                                                    field.value
                                                                ),
                                                                "PPP"
                                                            )
                                                        ) : (
                                                            <span>
                                                                Pick a date
                                                            </span>
                                                        )}
                                                    </Button>
                                                </PopoverTrigger>

                                                <PopoverContent className="w-auto p-0">
                                                    <Calendar
                                                        mode="single"
                                                        selected={
                                                            field.value
                                                                ? new Date(
                                                                    field.value
                                                                )
                                                                : undefined
                                                        }
                                                        onSelect={(
                                                            date
                                                        ) => {
                                                            field.onChange(
                                                                date?.toISOString()
                                                            );
                                                        }}
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* due date */}

                            <FormField
                                control={form.control}
                                name="dueDate"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Due Date
                                        </FormLabel>

                                        <FormControl>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <Button
                                                        variant={"outline"}
                                                        className={`w-full justify-start text-left font-normal ${!field.value
                                                            ? "text-muted-foreground"
                                                            : ""
                                                            }`}
                                                    >
                                                        <CalendarIcon className="size-4 mr-2" />

                                                        {field.value ? (
                                                            format(
                                                                new Date(
                                                                    field.value
                                                                ),
                                                                "PPP"
                                                            )
                                                        ) : (
                                                            <span>
                                                                Pick a date
                                                            </span>
                                                        )}
                                                    </Button>
                                                </PopoverTrigger>

                                                <PopoverContent className="w-auto p-0">
                                                    <Calendar
                                                        mode="single"
                                                        selected={
                                                            field.value
                                                                ? new Date(
                                                                    field.value
                                                                )
                                                                : undefined
                                                        }
                                                        onSelect={(
                                                            date
                                                        ) => {
                                                            field.onChange(
                                                                date?.toISOString()
                                                            );
                                                        }}
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        {/* tags */}

                        <FormField
                            control={form.control}
                            name="tags"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Tags
                                    </FormLabel>

                                    <FormControl>
                                        <Input
                                            {...field}
                                            placeholder="frontend, backend"
                                        />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* members */}

                        <FormField
                            control={form.control}
                            name="members"
                            render={({ field }) => {
                                const selectedMembers =
                                    field.value || [];

                                return (
                                    <FormItem>
                                        <FormLabel>
                                            Members
                                        </FormLabel>

                                        <FormControl>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <Button
                                                        variant={"outline"}
                                                        className="w-full justify-start text-left font-normal min-h-11"
                                                    >
                                                        {selectedMembers.length ===
                                                            0 ? (
                                                            <span className="text-muted-foreground">
                                                                Select Members
                                                            </span>
                                                        ) : (
                                                            `${selectedMembers.length} members selected`
                                                        )}
                                                    </Button>
                                                </PopoverTrigger>

                                                <PopoverContent className="w-[350px]">
                                                    <div className="space-y-2">
                                                        {workspaceMembers.map(
                                                            (member) => {
                                                                const selectedMember =
                                                                    selectedMembers.find(
                                                                        (m) =>
                                                                            m.user ===
                                                                            member.user._id
                                                                    );

                                                                return (
                                                                    <div
                                                                        key={member._id}
                                                                        className="flex items-center gap-2 p-2 border rounded"
                                                                    >
                                                                        <Checkbox
                                                                            checked={
                                                                                !!selectedMember
                                                                            }
                                                                            onCheckedChange={(
                                                                                checked
                                                                            ) => {
                                                                                if (
                                                                                    checked
                                                                                ) {
                                                                                    field.onChange(
                                                                                        [
                                                                                            ...selectedMembers,
                                                                                            {
                                                                                                user: member
                                                                                                    .user
                                                                                                    ._id,

                                                                                                role:
                                                                                                    "contributor",
                                                                                            },
                                                                                        ]
                                                                                    );
                                                                                } else {
                                                                                    field.onChange(
                                                                                        selectedMembers.filter(
                                                                                            (
                                                                                                m
                                                                                            ) =>
                                                                                                m.user !==
                                                                                                member
                                                                                                    .user
                                                                                                    ._id
                                                                                        )
                                                                                    );
                                                                                }
                                                                            }}
                                                                            disabled={
                                                                                member.user._id === project.createdBy

                                                                            }
                                                                        />

                                                                        <span className="flex-1 truncate">
                                                                            {
                                                                                member.user
                                                                                    .name
                                                                            }
                                                                        </span>

                                                                        {selectedMember && (
                                                                            <Select
                                                                                disabled={
                                                                                    member.user._id === project.createdBy

                                                                                }
                                                                                value={
                                                                                    selectedMember.role
                                                                                }
                                                                                onValueChange={(
                                                                                    role
                                                                                ) => {
                                                                                    field.onChange(
                                                                                        selectedMembers.map(
                                                                                            (
                                                                                                m
                                                                                            ) =>
                                                                                                m.user ===
                                                                                                    member
                                                                                                        .user
                                                                                                        ._id
                                                                                                    ? {
                                                                                                        ...m,
                                                                                                        role:
                                                                                                            role as
                                                                                                            | "manager"
                                                                                                            | "contributor"
                                                                                                            | "viewer",
                                                                                                    }
                                                                                                    : m
                                                                                        )
                                                                                    );
                                                                                }}
                                                                            >
                                                                                <SelectTrigger className="w-[130px]">
                                                                                    <SelectValue placeholder="Role" />
                                                                                </SelectTrigger>

                                                                                <SelectContent>
                                                                                    <SelectItem value="manager">
                                                                                        Manager
                                                                                    </SelectItem>

                                                                                    <SelectItem value="contributor">
                                                                                        Contributor
                                                                                    </SelectItem>

                                                                                    <SelectItem value="viewer">
                                                                                        Viewer
                                                                                    </SelectItem>
                                                                                </SelectContent>
                                                                            </Select>
                                                                        )}
                                                                    </div>
                                                                );
                                                            }
                                                        )}
                                                    </div>
                                                </PopoverContent>
                                            </Popover>
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                );
                            }}
                        />

                        <DialogFooter>
                            <Button
                                type="submit"
                                disabled={updatingProject}
                            >
                                {updatingProject
                                    ? "Updating..."
                                    : "Update Project"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
};

export default UpdateProjectDialog;