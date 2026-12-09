
import type { FormEvent } from "react";
import { useAuth } from "@clerk/react";
import {
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import type { Employee } from "../types/employee";
import { useFormInput } from "./useFormInput";
import * as employeeService from "../services/employeeService";

export function useEmployees() {
    const { getToken } = useAuth();
    const queryClient = useQueryClient();

    const firstName = useFormInput();
    const lastName = useFormInput();
    const departmentName = useFormInput();

    const departmentsQuery = useQuery({
        queryKey: ["departments"],
        queryFn: ({ signal }) =>
            employeeService.getDepartments(signal),
        staleTime: 60_000,
    });

    const employeeMutation = useMutation({
        mutationFn: async (input: {
            employee: Employee;
            departmentName: string;
        }) => {
            const token = await getToken();

            if (!token) {
                throw new Error("You must be logged in.");
            }

            return employeeService.createEmployee(
                input.employee,
                input.departmentName,
                token
            );
        },

        onSuccess: async (updatedDepartments) => {
            await queryClient.cancelQueries({
                queryKey: ["departments"],
            });

            queryClient.setQueryData(
                ["departments"],
                updatedDepartments
            );

            firstName.reset();
            lastName.reset();
            departmentName.reset();
        },
    });

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (employeeMutation.isPending) return;

        employeeMutation.reset();

        const nameCheck = firstName.validate((value) =>
            employeeService.validateInput(value, "firstName")
        );

        const departmentCheck = departmentName.validate((value) =>
            employeeService.validateInput(value, "departmentName")
        );

        if (!nameCheck.isValid || !departmentCheck.isValid) return;

        employeeMutation.mutate({
            employee: {
                firstName: firstName.value,
                lastName: lastName.value,
            },
            departmentName: departmentName.value,
        });
    }

    const departments = departmentsQuery.data ?? [];

    const error =
        employeeMutation.error ?? departmentsQuery.error;

    const errors = error ? [error.message] : [];

    return {
        departments,
        firstName,
        lastName,
        departmentName,
        errors,
        handleSubmit,
    };
}
