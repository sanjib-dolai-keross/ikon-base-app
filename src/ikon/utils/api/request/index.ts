"use server";

import { ApiRequest } from "../baseApiRequest";
// import {
//     NamespaceResponseDto,
//     NamespaceRequestDto,
//     UserAssignmentRequestDto,
//     CredentialDto,
//     CredentialAssignmentRequestDto,
// } from "./type";

const IKON_STUDIO_CREDENTIAL_SERVICE_URL = `${process.env.IKON_STUDIO_CREDENTIAL_SERVICE_URL}/api/v1/namespaces`;

/*NAMESPACE CRUD*/
export async function createNameSpace(dto: NamespaceRequestDto): Promise<NamespaceResponseDto> {
    try {
        const responseData = await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(dto)
            }
        );
        return responseData;
    } catch (error) {
        throw new Error("Failed to create Namespace");
    }
}

export async function getNamespaceById(id: number): Promise<NamespaceResponseDto> {
    try {
        const responseData = await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}/${id}`,
            {
                method: "GET",getNamespaceById
            }
        );
        return responseData;
    } catch (error) {
        throw new Error("Failed to get Namespace by Id");
    }
}

export async function updateNamespace(id: number, dto: NamespaceRequestDto): Promise<NamespaceResponseDto> {
    try {
        const responseData = await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(dto)
            }
        );
        return responseData;
    } catch (error) {
        throw new Error("Failed to update Namespace");
    }
}

export async function getAllNamespace(): Promise<NamespaceResponseDto[]> {
    try {
        const responseData = await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}`,
            {
                method: "GET",
            }
        );
        return responseData;
    } catch (error) {
        throw new Error("Failed to get all Namespaces");
    }
}

export async function deleteNamespace(id: number): Promise<void> {
    try {
        await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}/${id}`,
            {
                method: "DELETE",
            }
        );
    } catch (error) {
        throw new Error("Failed to delete Namespace");
    }
}

/*NAMESPACE USER ASSIGNMENT*/
export async function addUserToNamespace(namespaceId: number, userAssignmentRequestDto: UserAssignmentRequestDto): Promise<NamespaceResponseDto> {
    try {
        const responseData = await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}/${namespaceId}/users`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(userAssignmentRequestDto)
            }
        );
        return responseData;
    } catch (error) {
        throw new Error("Failed to add user to Namespace");
    }
}

export async function deactivateUser(namespaceId: number, userId: string): Promise<void> {
    try {
        await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}/${namespaceId}/users/${userId}/deactivate`,
            {
                method: "DELETE",
            }
        );
    } catch (error) {
        throw new Error("Failed to deactivate user");
    }
}

export async function updateAccessRole(namespaceId: number, userId: string, newRole: string): Promise<void> {
    try {
        await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}/${namespaceId}/users/${userId}/access-role?newRole=${newRole}`,
            {
                method: "PUT",
            }
        );
    } catch (error) {
        throw new Error("Failed to update access role");
    }
}

export async function getAllUsers(): Promise<{ id: string; name: string; email: string }[]> {
    return [
        { id: "user-1", name: "Alice Johnson", email: "alice@example.com" },
        { id: "user-2", name: "Bob Smith", email: "bob@example.com" },
        { id: "user-3", name: "Charlie Brown", email: "charlie@example.com" },
        { id: "user-4", name: "David Wilson", email: "david@example.com" },
        { id: "user-5", name: "Eve Davis", email: "eve@example.com" },
    ];
}

/*NAMESPACE CREDENTIAL ASSIGNMENT*/
export async function getCredentialInNamespaceByUserIdAndCredentialId(namespaceId: number, userId: string, credentialId: string): Promise<CredentialDto> {
    try {
        const responseData = await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}/${namespaceId}/${userId}/${credentialId}`,
            {
                method: "GET",
            }
        );
        return responseData;
    } catch (error) {
        throw new Error("Failed to get credential in Namespace");
    }
}

export async function getAllCredentialInNamespace(namespaceId: number): Promise<CredentialDto[]> {
    try {
        const responseData = await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}/${namespaceId}/credentials`,
            {
                method: "GET",
            }
        );
        return responseData;
    } catch (error) {
        throw new Error("Failed to get all credentials in Namespace");
    }
}

export async function addCredentialToNamespace(namespaceId: number, userId: string, credentialAssignmentRequestDto: CredentialAssignmentRequestDto): Promise<NamespaceResponseDto> {
    try {
        const responseData = await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}/${namespaceId}/${userId}/credentials`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(credentialAssignmentRequestDto)
            }
        );
        return responseData;
    } catch (error) {
        throw new Error("Failed to add credential to Namespace");
    }
}

export async function updateCredentialInNamespace(namespaceId: number, userId: string, credentialId: string, credentialAssignmentRequestDto: CredentialAssignmentRequestDto): Promise<void> {
    try {
        await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}/${namespaceId}/${userId}/${credentialId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(credentialAssignmentRequestDto)
            }
        );
    } catch (error) {
        throw new Error("Failed to update credential in Namespace");
    }
}

export async function deactivateCredentialInNamespace(namespaceId: number, credentialId: string): Promise<void> {
    try {
        await baseApiRequest(
            `${IKON_STUDIO_CREDENTIAL_SERVICE_URL}/${namespaceId}/${credentialId}`,
            {
                method: "DELETE",
            }
        );
    } catch (error) {
        throw new Error("Failed to deactivate credential in Namespace");
    }
}
