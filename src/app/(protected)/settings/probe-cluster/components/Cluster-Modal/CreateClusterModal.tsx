'use client';
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  getValidAccessToken,
} from "ikoncomponents";
import { Input } from "ikoncomponents";
import { Button } from "ikoncomponents";
import { Label } from "ikoncomponents";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "ikoncomponents";

import { toast } from "sonner";
import { createCluster, getAccountId } from "../../utils/probe";
import { get } from "http";


interface ProbeUser {
  id: string;
  name: string;
}

interface App {
  id: string;
  name: string;
  softwareName: string;
  softwareVersion: string;
}

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (cluster: Cluster) => void; // <-- parent just updates state
};

const CreateClusterModal: React.FC<Props> = ({ isOpen, onClose, onSave }) => {
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [clusterType, setClusterType] = useState("");
  const [software, setSoftware] = useState("");
  const [tag, setTag] = useState("");
  const [user, setUser] = useState("");
  const [probeUsers, setProbeUsers] = useState<ProbeUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [apps, setApps] = useState<App[]>([]);
  const [loadingApps, setLoadingApps] = useState(false);
  const [accountId, setAccountId] = useState<string>("");
const userUrl = "https://holocron.keross.com/api";

  // Fetch account ID
  useEffect(() => {

    const fetchAccountId = async () => {
      const id = await getAccountId();
      setAccountId(id);
    };
    fetchAccountId();
  }, []);
  // Fetch probe users
 useEffect(() => {
  if (!isOpen || !accountId) return;

const fetchUsers = async () => {
  try {
    setLoadingUsers(true);

    const token = await getValidAccessToken(userUrl); //  FIX

    console.log("TOKEN:", token);

    const res = await fetch(
      `${userUrl}/platform/user?accountId=${accountId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Fetch probe users response:", res);

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
console.log("Probe users data:", data);
    const remoteUsers = Array.isArray(data)
      ? data
          .filter((u: any) => u.userType === "Remote")
          .map((u: any) => ({
            id: u.userId,
            name: u.userName,
          }))
      : [];

    setProbeUsers(remoteUsers);
  } catch (err) {
    console.error("Fetch Users Error:", err);
  } finally {
    setLoadingUsers(false);
  }
};

  fetchUsers();
}, [isOpen, accountId]); // ✅ add accountId

  // Fetch software apps
  useEffect(() => {
    if (!isOpen) return;

    const fetchApps = async () => {
      try {
        setLoadingApps(true);
            const res = await fetch(`${process.env.NEXT_PUBLIC_DEV_TOOLS_API_URI}/software`);
        const data = await res.json();
        setApps(
          data.map((app: any) => ({
            id: app.id ?? app._id,
            name: app.name ?? app.softwareName,
            softwareName: app.softwareName,
            softwareVersion: app.softwareVersion,
          }))
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingApps(false);
      }
    };
    fetchApps();
  }, [isOpen]);

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);

    const newErrors: { [key: string]: string } = {};
    if (!name) newErrors.name = "Cluster Name is required";
    if (!description) newErrors.description = "Description is required";
    if (!clusterType) newErrors.clusterType = "Cluster Type is required";
    if (clusterType === "SOFTWARE" && !software)
      newErrors.software = "Please select a software";
    if (!tag) newErrors.tag = "Cluster Tag is required";
    if (!user) newErrors.user = "Please select a probe user";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSaving(false);
      return;
    }

    setErrors({});

    const payload: Partial<Cluster> = {
      clusterName: name,
      clusterDescription: description,
      probeClusterType: clusterType,
      clusterTag: tag,
      userId: user,
      ...(clusterType === "SOFTWARE" ? { softwareId: software } : {}),
    };

    try {
      const result = await createCluster(payload as Omit<Cluster, "clusterId">);
    if ("error" in result) {
    let userMessage = result.message;
    const fieldErrors: { [key: string]: string } = {};

    // 🔹 Map backend errors to specific fields
    if (result.message?.includes("Duplicate entry") && result.message?.includes("cluster_tag")) {
      userMessage = "Cluster tag already exists.";
      fieldErrors.tag = userMessage;
    } else if (result.message?.includes("Duplicate entry") && result.message?.includes("cluster_name")) {
      userMessage = "Cluster name already exists.";
      fieldErrors.name = userMessage;
    } else if (result.message?.includes("Platform cluster already exists")) {
      userMessage = "Platform cluster already exists.";
      fieldErrors.clusterType = userMessage;
    }

    // Apply field errors (shows below the right input)
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
    }

    toast.error(userMessage);
    return;
  } else {
        onSave(result as Cluster); // <-- ONLY here we notify parent
        toast.success("Cluster created successfully");
        setName("");
        setDescription("");
        setClusterType("PLATFORM");
        setTag("");
        setUser("");
        setSoftware("");
        onClose();
      }
    } catch (err: any) {
      console.error(err.message);
    } finally {
      setSaving(false);
    }
  };

 return (
  <Dialog  open={isOpen} onOpenChange={onClose}>
    <DialogContent  className="max-w-3xl w-full max-h-[85vh] flex flex-col rounded-xl p-6 space-y-4 bg-background">
      <DialogHeader className="text-center pt-3">
        <DialogTitle className="text-center">Create Cluster</DialogTitle>
      </DialogHeader>

      <div className="space-y-4 mt-2 mx-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <Label>Cluster Name *</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-10 w-full"
          />
          {errors.name && <p className="text-red-500">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <Label>Cluster Type *</Label>
          <Select value={clusterType} onValueChange={(val) => setClusterType(val)}>
            <SelectTrigger className="h-10 w-full">
              <SelectValue placeholder="Select..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PLATFORM">PLATFORM</SelectItem>
              <SelectItem value="SOFTWARE">SOFTWARE</SelectItem>
              <SelectItem value="ACCOUNT">ACCOUNT</SelectItem>
            </SelectContent>
          </Select>
          {errors.clusterType && <p className="text-red-500">{errors.clusterType}</p>}
        </div>

        {clusterType === "SOFTWARE" && (
          <div>
            <Label>Associated Software</Label>
            <Select value={software} onValueChange={setSoftware}>
              <SelectTrigger className="h-10 w-full">
                <SelectValue placeholder="Select software..." />
              </SelectTrigger>
              <SelectContent>
                {loadingApps ? (
                  <SelectItem value="loading">Loading...</SelectItem>
                ) : apps.length === 0 ? (
                  <SelectItem value="none" disabled>No apps available</SelectItem>
                ) : (
                  Array.from(new Map(apps.map((a) => [a.id, a])).values()).map((a) => (
                    <SelectItem key={a.id} value={a.id}>
                      {a.name}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
            {errors.software && <p className="text-red-500">{errors.software}</p>}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <Label>Cluster Tag *</Label>
          <Input
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="h-10 w-full"
          />
          {errors.tag && <p className="text-red-500">{errors.tag}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <Label>Probe User *</Label>
          <Select value={user} onValueChange={setUser}>
            <SelectTrigger className="h-10 w-full">
              <SelectValue placeholder="Select user..." />
            </SelectTrigger>
            <SelectContent>
              {loadingUsers ? (
                <SelectItem value="loading">Loading...</SelectItem>
              ) : (
                Array.from(new Map(probeUsers.map((u) => [u.id, u])).values()).map((u) => (
                  <SelectItem key={u.id} value={u.id}>
                    {u.name}
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
          {errors.user && <p className="text-red-500">{errors.user}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <Label>Description *</Label>
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="h-10 w-full"
          />
          {errors.description && <p className="text-red-500">{errors.description}</p>}
        </div>
      </div>

      <DialogFooter className="flex justify-end pt-4 px-2 border-t border-border">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>

);
}


export default CreateClusterModal;
