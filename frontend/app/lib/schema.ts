import { ProjectStatus } from "@/types";

import { z } from "zod";

export const signInSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password is required"),
});

export const signUpSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be 8 character log"),
    name: z.string().min(3, "Name must be at least 3 character long"),
    confirmPassword: z.string().min(8, "Password must be 8 character log")
}).refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: "password do not match",
}
)

export const verifyEmailSchema = z.object({
    token: z.string().min(1, "token should required"),
})

export const forgotPasswordSchema = z.object({
    email: z.string().email("Invalid email address")
});

export const resetPasswordSchema = z.object({
    newPassword: z.string().min(8, "Password must be 8 character long"),
    confirmPassword: z.string().min(8, "password must be 8 character long ")
}).refine((data) => data.newPassword === data.confirmPassword, {
    path: ['confirmPassword'],
    message: "password do not match",
})


export const workspaceSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    color: z.string().min(3, "Color must be at least 3 characters"),
    description: z.string().optional(),
})

export const projectSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().optional(),
    status: z.nativeEnum(ProjectStatus),
    startDate: z.string().min(10, "start date is required"),
    dueDate: z.string().min(10, "Due date is required"),
    members: z.array(
        z.object({
            user: z.string(),
            role: z.enum(["manager", "contributor", "viewer"]),
        })).optional(),
    tags: z.string().optional(),
});


export const createTaskSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().optional(),
    status: z.enum(["To Do", "In Progress", "Done"]),
    priority: z.enum(["Low", "Medium", "High"]),
    dueDate: z.string().min(1, "Due date is required"),
    assignees: z.array(z.string()).min(1, "At least on assignees is requred"),
});


export const inviteMemberSchema = z.object({
    email: z.string().email(),
    role: z.enum(["admin", "member", "viewer"])
});