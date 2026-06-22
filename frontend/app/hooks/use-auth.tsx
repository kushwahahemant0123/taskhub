import { postData } from "@/lib/fetch-util";
import type { signInFormData } from "@/routes/auth/sign-in";

import { useMutation } from "@tanstack/react-query";
import { use } from "react";
import { data } from "react-router";


export const useSignUpMutation = () => {
    return useMutation({
        mutationFn: (data: signInFormData) => postData("/auth/register", data),

    })
}

export const useVerifyEmailMutation = () => {
    return useMutation({
        mutationFn: (data: { token: string }) => postData('/auth/verify-email', data),
    })
}

export const useSignInMutation = () => {
    return useMutation({
        mutationFn: (data: { email: string; password: string }) => postData('/auth/login', data),
    })
}

export const useForgotPasswordMutation = () => {
    return useMutation({
        mutationFn: (data: { email: string }) => postData('/auth/reset-password-request', data),
    })
}

export const useResetPasswordMutation = () => {
    return useMutation({
        mutationFn: (data: { token: string, newPassword: string, confirmPassword: string }) => postData('/auth/reset-password', data)
    })
}