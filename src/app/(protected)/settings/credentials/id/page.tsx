"use client";

import React, { useEffect, useState } from "react";

import { Button } from "@/shadcn/ui/button";
import { Plus, Trash2, ArrowLeft } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/shadcn/ui/table";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/shadcn/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/shadcn/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shadcn/ui/tabs";
// import {
//     getNamespaceById,
//     addUserToNamespace,
//     deactivateUser,
//     updateAccessRole,
//     getAllUsers,
// } from "@/utils/api-requests/credentials";
// import {
//     NamespaceResponseDto,
//     UserRole,
// } from "@/utils/api-requests/credentials/type";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { RenderAppBreadcrumb } from "ikoncomponents";
import { addUserToNamespace, deactivateUser, getAllUsers, getNamespaceById, updateAccessRole } from "@/ikon/utils/api/request";
import { UserRole } from "@/ikon/utils/api/request/type";

export default function NamespaceDetailPage() {
    const params = useParams();
    const id = Number(params.id);
    const [namespace, setNamespace] = useState<NamespaceResponseDto | null>(null);
    const [allUsers, setAllUsers] = useState<{ id: string; name: string; email: string }[]>([]);
    const [selectedUserId, setSelectedUserId] = useState("");
    const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.VIEWER);
    const [isAddUserDialogOpen, setIsAddUserDialogOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (id) {
            fetchNamespaceDetails();
            fetchUsers();
        }
    }, [id]);

    const fetchNamespaceDetails = async () => {
        try {
            const data = await getNamespaceById(id);
            if (data && (data as any).status === "Failure") {
                toast.error((data as any).message || "Failed to fetch namespace details");
                setNamespace(null);
            } else {
                setNamespace(data);
            }
        } catch (error) {
            console.error("Failed to fetch namespace details", error);
            toast.error("Failed to fetch namespace details");
            setNamespace(null);
        }
    };

    const fetchUsers = async () => {
        try {
            const users = await getAllUsers();
            setAllUsers(users);
        } catch (error) {
            console.error("Failed to fetch users", error);
        }
    };

    const handleAddUser = async () => {
        try {
            await addUserToNamespace(id, { userIds: [selectedUserId] });
            // After adding, we might want to set the role if the API supported it initially, 
            // but here we just add. If role update is needed immediately, we'd call updateAccessRole.
            // For now, assuming default role or separate update.
            setIsAddUserDialogOpen(false);
            fetchNamespaceDetails();
            toast.success("User added to namespace");
        } catch (error) {
            console.error("Failed to add user", error);
            toast.error("Failed to add user to namespace");
        }
    };

    const handleRemoveUser = async (userId: string) => {
        if (!confirm("Are you sure you want to remove this user?")) return;
        try {
            await deactivateUser(id, userId);
            fetchNamespaceDetails();
            toast.success("User removed from namespace");
        } catch (error) {
            console.error("Failed to remove user", error);
            toast.error("Failed to remove user");
        }
    };

    const handleRoleChange = async (userId: string, newRole: UserRole) => {
        try {
            await updateAccessRole(id, userId, newRole);
            fetchNamespaceDetails();
            toast.success("User role updated");
        } catch (error) {
            console.error("Failed to update role", error);
            toast.error("Failed to update user role");
        }
    };

    if (!namespace) {
        return <div className="p-6">Loading...</div>;
    }

    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{
                    title: namespace.name,
                    href: `/credentials/${id}`,
                    level: 2,
                }}
            />
            <div className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" onClick={() => router.push("/credentials")}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold dark:text-slate-50">{namespace.name}</h1>
                        <p className="dark:text-slate-400 text-slate-800 mt-2">
                            Namespace Details
                        </p>
                    </div>
                </div>

                <Tabs defaultValue="users" className="w-full">
                    <TabsList>
                        <TabsTrigger value="users">Users</TabsTrigger>
                        <TabsTrigger value="credentials">Credentials</TabsTrigger>
                    </TabsList>
                    <TabsContent value="users" className="space-y-4">
                        <div className="flex justify-end">
                            <Dialog open={isAddUserDialogOpen} onOpenChange={setIsAddUserDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button>
                                        <Plus className="mr-2 h-4 w-4" /> Add User
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Add User to Namespace</DialogTitle>
                                        <DialogDescription>
                                            Select a user to grant access to this namespace.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <label className="text-right text-sm font-medium">User</label>
                                            <Select onValueChange={setSelectedUserId} value={selectedUserId}>
                                                <SelectTrigger className="col-span-3">
                                                    <SelectValue placeholder="Select a user" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {allUsers.map((user) => (
                                                        <SelectItem key={user.id} value={user.id}>
                                                            {user.name} ({user.email})
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button onClick={handleAddUser} disabled={!selectedUserId}>
                                            Add
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                        <div className="rounded-md border dark:border-slate-800">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>User ID</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {namespace.users?.map((user) => (
                                        <TableRow key={user.ikonUserId}>
                                            <TableCell>{user.ikonUserId}</TableCell>
                                            <TableCell>
                                                <Select
                                                    defaultValue={user.accessRole}
                                                    onValueChange={(val) => handleRoleChange(user.ikonUserId, val as UserRole)}
                                                >
                                                    <SelectTrigger className="w-[120px]">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value={UserRole.VIEWER}>Viewer</SelectItem>
                                                        <SelectItem value={UserRole.EDITOR}>Editor</SelectItem>
                                                        <SelectItem value={UserRole.OWNER}>Owner</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </TableCell>
                                            <TableCell>
                                                <span className={`px-2 py-1 rounded-full text-xs ${user.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {user.active ? 'Active' : 'Inactive'}
                                                </span>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleRemoveUser(user.ikonUserId)}
                                                >
                                                    <Trash2 className="h-4 w-4 text-red-500" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                    {(!namespace.users || namespace.users.length === 0) && (
                                        <TableRow>
                                            <TableCell colSpan={4} className="h-24 text-center">
                                                No users assigned to this namespace.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>
                    <TabsContent value="credentials">
                        <div className="rounded-md border dark:border-slate-800">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Credential Name</TableHead>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Added By</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {namespace.credentials?.map((cred) => (
                                        <TableRow key={cred.credentialID}>
                                            <TableCell className="font-medium">{cred.credentialName}</TableCell>
                                            <TableCell>{cred.credentialID}</TableCell>
                                            <TableCell>{cred.addedByUserId}</TableCell>
                                        </TableRow>
                                    ))}
                                    {(!namespace.credentials || namespace.credentials.length === 0) && (
                                        <TableRow>
                                            <TableCell colSpan={3} className="h-24 text-center">
                                                No credentials found in this namespace.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </>
    );
}
