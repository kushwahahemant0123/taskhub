import { getData, updateData } from "@/lib/fetch-util"
import type { ChangePasswordFormData, ProfileFormData } from "@/routes/user/profile";
import { useMutation, useQuery, type QueryKey } from "@tanstack/react-query"

const queryKey: QueryKey = ["user"];

export const useUserProfileQuery = () => {
    return useQuery({
        queryKey,
        queryFn: () => getData("/users/profile"),
    })
}

export const useUpdateUserProfile = () => {
    return useMutation({
        mutationFn: (data: ProfileFormData) => updateData("/users/profile", data),
    })
}

export const useChangePassword = () => {
    return useMutation({
        mutationFn: (data: ChangePasswordFormData) => updateData("/users/change-password", data),
    })
}