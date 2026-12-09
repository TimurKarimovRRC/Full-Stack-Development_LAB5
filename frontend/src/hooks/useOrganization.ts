
import type { FormEvent } from "react";
import { useAuth } from "@clerk/react";
import {
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import type { Employee } from "../types/employee";
import { useFormInput } from "./useFormInput";
import * as organizationService from "../services/organizationService";

export function useOrganization() {
    const { getToken } = useAuth();
    const queryClient = useQueryClient();

    const firstName = useFormInput();
    const lastName = useFormInput();
    const roleTitle = useFormInput();

    const rolesQuery = useQuery({
        queryKey: ["roles"],
        queryFn: ({ signal }) =>
            organizationService.getRoles(signal),
        staleTime: 60_000,
    });

    const roleMutation = useMutation({
        mutationFn: async (input: {
            employee: Employee;
            title: string;
        }) => {
            const token = await getToken();

            if (!token) {
                throw new Error("You must be logged in.");
            }

            return organizationService.createRole(
                input.employee,
                input.title,
                token
            );
        },

        onSuccess: async (updatedRoles) => {
            await queryClient.cancelQueries({
                queryKey: ["roles"],
            });

            queryClient.setQueryData(
                ["roles"],
                updatedRoles
            );

            firstName.reset();
            lastName.reset();
            roleTitle.reset();
        },
    });

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (roleMutation.isPending) return;

        roleMutation.reset();

        const nameCheck = firstName.validate((value) =>
            organizationService.validateInput(value, "firstName")
        );

        const roleCheck = roleTitle.validate((value) =>
            organizationService.validateInput(value, "title")
        );

        if (!nameCheck.isValid || !roleCheck.isValid) return;

        roleMutation.mutate({
            employee: {
                firstName: firstName.value,
                lastName: lastName.value,
            },
            title: roleTitle.value,
        });
    }

    const roles = rolesQuery.data ?? [];

    const error =
        roleMutation.error ?? rolesQuery.error;

    const errors = error ? [error.message] : [];

    return {
        roles,
        firstName,
        lastName,
        roleTitle,
        errors,
        handleSubmit,
    };
}
