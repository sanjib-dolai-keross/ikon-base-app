export enum UserRole {
    VIEWER = "VIEWER",
    EDITOR = "EDITOR",
    OWNER = "OWNER"
}

export interface CredentialDto {
    credential: string;
    credentialName: string;
}

export interface CredentialAssignmentRequestDto {
    credentials: CredentialDto[];
}

export interface CredentialAssignmentResponseDto {
    namespaceId: string;
    credential: string;
    credentialID: string;
    addedByUserId: string;
    credentialName: string;
}

export interface UserAssignmentRequestDto {
    userIds: string[];
}

export interface UserAssignmentResponseDto {
    ikonUserId: string;
    accessRole: UserRole;
    active: boolean;
}

export interface NamespaceRequestDto {
    name: string;
}

export interface NamespaceResponseDto {
    id: number;
    name: string;
    users: UserAssignmentResponseDto[];
    credentials: CredentialAssignmentResponseDto[];
}
