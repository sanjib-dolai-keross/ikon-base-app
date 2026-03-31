"use client";

import React, { useEffect, useState } from "react";
//import { RenderAppBreadcrumb } from "@/components/app-breadcrumb";
//import { Button } from "@/shadcn/ui/button";
import { Plus, Trash2 } from "lucide-react";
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
import { Input } from "@/shadcn/ui/input";
import { Label } from "@/shadcn/ui/label";
//import { getAllNamespace, createNameSpace, deleteNamespace } from "@/utils/api-requests/credentials";
//import { NamespaceResponseDto } from "@/utils/api-requests/credentials/type";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createNameSpace, deleteNamespace, getAllNamespace } from "@/ikon/utils/api/request";
import { Button, RenderAppBreadcrumb } from "ikoncomponents";
import { useTheme } from "next-themes";

export default function CredentialsPage() {
    const [namespaces, setNamespaces] = useState<NamespaceResponseDto[]>([]);
    const [newNamespaceName, setNewNamespaceName] = useState("");
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const router = useRouter();
    const theme=useTheme();

    useEffect(() => {
        fetchNamespaces();
    }, []);

    const fetchNamespaces = async () => {
        try {
            const data = await getAllNamespace();
            if (Array.isArray(data)) {
                setNamespaces(data);
            } else {
                console.error("Invalid data format received", data);
                setNamespaces([]);
                // Check if it's the known error object from baseApiRequest
                if ((data as any)?.status === "Failure") {
                    toast.error((data as any).message || "Failed to fetch namespaces");
                }
            }
        } catch (error) {
            console.error("Failed to fetch namespaces", error);
            toast.error("Failed to fetch namespaces");
            setNamespaces([]);
        }
    };

    const handleCreateNamespace = async () => {
        try {
            await createNameSpace({ name: newNamespaceName });
            setNewNamespaceName("");
            setIsCreateDialogOpen(false);
            fetchNamespaces();
            toast.success("Namespace created successfully");
        } catch (error) {
            console.error("Failed to create namespace", error);
            toast.error("Failed to create namespace");
        }
    };

    const handleDeleteNamespace = async (id: number, e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent row click
        if (!confirm("Are you sure you want to delete this namespace?")) return;
        try {
            await deleteNamespace(id);
            fetchNamespaces();
            toast.success("Namespace deleted successfully");
        } catch (error) {
            console.error("Failed to delete namespace", error);
            toast.error("Failed to delete namespace");
        }
    };

    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{
                    title: "Credentials",
                    href: "/credentials",
                    level: 1,
                }}
            />
            <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold dark:text-slate-50">Credentials</h1>
                        <p className="dark:text-slate-400 text-slate-800 mt-2">
                            Manage namespaces and credentials
                        </p>
                    </div>
                    <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" /> Create Namespace
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <div className="mx-4">
                            <DialogHeader>
                                <DialogTitle className="text-center">Create Namespace</DialogTitle>
                                <DialogDescription>
                                    Enter a unique name for the new namespace.
                                </DialogDescription>
                            </DialogHeader>
                            <div>
                                <div>
                                    <Label htmlFor="name">
                                        Name
                                    </Label>
                                    <Input
                                        id="name"
                                        value={newNamespaceName}
                                        onChange={(e) => setNewNamespaceName(e.target.value)}
                                        className="col-span-2"
                                    />
                                </div>
                            </div>
                            <DialogFooter className="mt-2 mb-2">
                                <Button onClick={handleCreateNamespace}>Create</Button>
                            </DialogFooter>
                            </div>
                        </DialogContent>
                    </Dialog>
                </div>

                <div className="rounded-md border dark:border-slate-800">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className={`${theme.theme === "light" ? "text-black" : "text-white"}`}>ID</TableHead>
                                <TableHead className={`${theme.theme === "light" ? "text-black" : "text-white"}`}>Name</TableHead>
                                <TableHead className={`${theme.theme === "light" ? "text-black" : "text-white"}`}>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {namespaces.map((ns) => (
                                <TableRow
                                    key={ns.id}
                                    className="cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                                    onClick={() => router.push(`/credentials/${ns.id}`)}
                                >
                                    <TableCell>{ns.id}</TableCell>
                                    <TableCell className="font-medium">{ns.name}</TableCell>
                                    <TableCell className="text-right">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={(e) => handleDeleteNamespace(ns.id, e)}
                                        >
                                            <Trash2 className="h-4 w-4 text-red-500" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {namespaces.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={3} className="h-24 text-center">
                                        No namespaces found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </>
    );
}
