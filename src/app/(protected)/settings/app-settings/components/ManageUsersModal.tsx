"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  Button,
  LoadingSpinner,
  Input,
  Switch,
} from "ikoncomponents";

import {
  getAllUsersServer,
  getRoleMembershipServer,
  saveRoleMembershipServer,
} from "@/ikon/utils/api/roleMembershipClient";
import { toast } from "sonner";

/* ================= TYPES ================= */

type UserRow = {
  userId: string;
  userName: string;
  userEmail: string;
  userLogin: string;
  active: boolean;
};

type ManageUsersModalProps = {
  open: boolean;
  setOpen: (v: boolean) => void;
  role: {
    roleId: string;
    roleName: string;
    softwareId: string;
    accountId: string;
    repoName: string;
    softwareVersion: string;
  } | null;
};

export default function ManageUsersModal({
  open,
  setOpen,
  role,
  repoName,
  softwareVersion,
}: ManageUsersModalProps) {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<Record<string, boolean>>(
    {}
  );
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
console.log("repoNmae and softwareVersion in ManageUsersModal:", repoName, softwareVersion);
  /* ================= LOAD USERS + MEMBERSHIP ================= */

  useEffect(() => {
    if (!open || !role?.roleId) return;

    async function loadData() {
      setLoading(true);
      try {
        /** USERS → RAW ARRAY */
        const usersResult = await getAllUsersServer();
        const allUsers: UserRow[] = Array.isArray(usersResult)
          ? usersResult
          : [];

        /** MEMBERSHIP → WRAPPED */
        const membershipResult = await getRoleMembershipServer(role.roleId, role.repoName, role.softwareVersion);
console.log("membershipResult for role loaded:", membershipResult);

// membershipResult is already an array
const memberIds = Array.isArray(membershipResult)
  ? membershipResult.map((m) => m.userId)
  : [];


            console.log("memberIds for role loaded:", memberIds);
        const toggleMap: Record<string, boolean> = {};
        allUsers.forEach((u) => {
          toggleMap[u.userId] = memberIds.includes(u.userId);
        });
          console.log("user for role loaded:", allUsers, toggleMap);
        setUsers(allUsers);
        setSelectedUsers(toggleMap);
      } catch (err) {
        console.error("Failed to load users or membership", err);
        setUsers([]);
        setSelectedUsers({});
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [open, role]);

  /* ================= TOGGLE ================= */

  const toggleUser = (userId: string) => {
    setSelectedUsers((prev) => ({
      ...prev,
      [userId]: !prev[userId],
    }));
  };

  /* ================= SAVE ================= */

 const onSave = async () => {
  if (!role) return;

  const userIds = Object.entries(selectedUsers)
    .filter(([_, active]) => active)
    .map(([userId]) => userId);

  setSaving(true);

  try {
    const res = await saveRoleMembershipServer(role.roleId, role.repoName, role.softwareVersion, {
      accountId: role.accountId,
      softwareId: role.softwareId,
      userIds,
      
    });
console.log("saveRoleMembershipServer response:............................... ", res);
    //  SUCCESS

      toast.success(
        `Users updated successfully for role "${role.roleName}"`
      );
      setOpen(false);
      return;
    

    //  BACKEND FAILURE (but no throw)
    const errorMsg =
      Array.isArray(res?.message)
        ? res.message.join(", ")
        : res?.message || "Failed to update users";

    toast.error(errorMsg);
  } catch (err: any) {
    //  NETWORK / SERVER ERROR
    const backendMessage =
      err?.response?.data?.message ||
      err?.message ||
      "Something went wrong while saving role users";

    toast.error(
      Array.isArray(backendMessage)
        ? backendMessage.join(", ")
        : backendMessage
    );
  } finally {
    setSaving(false);
    setOpen(false);
  }
};


  /* ================= SEARCH ================= */

  const filteredUsers = useMemo(() => {
    if (!search) return users;
    const q = search.toLowerCase();
    return users.filter(
      (u) =>
        u.userName.toLowerCase().includes(q) ||
        u.userEmail.toLowerCase().includes(q) ||
        u.userLogin.toLowerCase().includes(q)
    );
  }, [users, search]);

  /* ================= UI ================= */

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        style={{ width: "95vw", maxWidth: "95vw" }}
        className="max-h-[90vh] flex flex-col p-0"
      >
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle>
            Manage Users – {role?.roleName}
          </DialogTitle>
        </DialogHeader>

        <div className="px-6 py-3 border-b">
          <Input
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-sm"
          />
        </div>

        <div className="flex-1 overflow-auto">
          {loading ? (
            <div className="h-full flex items-center justify-center">
              <LoadingSpinner size={60} />
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-background border-b">
                <tr>
                  <th className="px-4 py-3 w-12"></th>
                  <th className="px-4 py-3 text-left">User Name</th>
                  <th className="px-4 py-3 text-left">User Email</th>
                  <th className="px-4 py-3 text-left">User Login</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user, idx) => (
                  <tr key={user.userId}>
                    <td className="px-4 py-2">
                      {/* <input
                        type="checkbox"
                        checked={!!selectedUsers[user.userId]}
                        onChange={() => toggleUser(user.userId)}
                      /> */}
                      <Switch
  checked={!!selectedUsers[user.userId]}
  onCheckedChange={(checked) =>
    setSelectedUsers((prev) => ({
      ...prev,
      [user.userId]: checked,
    }))
  }
/>

                    </td>
                    <td className="px-4 py-2">{user.userName}</td>
                    <td className="px-4 py-2">{user.userEmail}</td>
                    <td className="px-4 py-2">{user.userLogin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <DialogFooter className="px-6 py-4 border-t">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={onSave} disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
