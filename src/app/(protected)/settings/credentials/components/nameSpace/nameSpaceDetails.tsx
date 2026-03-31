'use client';

 interface CredentialDto {
    credential: string;
    credentialName: string;
}

interface CredentialAssignmentRequestDto {
    credentials: CredentialDto[];
}

interface CredentialAssignmentResponseDto {
    namespaceId: string;
    credential: string;
    credentialID: string;
    addedByUserId: string;
    credentialName: string;
}

 interface UserAssignmentRequestDto {
    userIds: string[];
}

 interface UserAssignmentResponseDto {
    ikonUserId: string;
    accessRole: UserRole;
    active: boolean;
}

 interface NamespaceRequestDto {
    name: string;
}

 interface NamespaceResponseDto {
    id: number;
    name: string;
    users: UserAssignmentResponseDto[];
    credentials: CredentialAssignmentResponseDto[];
}
