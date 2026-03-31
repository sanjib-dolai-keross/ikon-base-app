'use client';
import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/shadcn/ui/dialog';
import { Input } from '@/shadcn/ui/input';
import { Button } from '@/shadcn/ui/button';
import { Label } from '@/shadcn/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadcn/ui/select';

import { toast } from 'sonner';
import { editProbe } from '../../utils/probe';

// Mocked types and data for a complete example


interface ProbeUser {
  id: string;
  name: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  probeData: Probe; // This is now a required prop
  onSave: (probe: Probe) => void;
}

const EditProbeModal: React.FC<Props> = ({ isOpen, onClose, probeData, onSave }) => {
  const [name, setName] = useState(probeData.probeName);
  const [description, setDescription] = useState('');
  const [clusterType, setClusterType] = useState('');
  const [software, setSoftware] = useState('');
  const [tag, setTag] = useState('');
  const [user, setUser] = useState(probeData.probeUser);
  const [probeUsers, setProbeUsers] = useState<ProbeUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  
  // Re-sync state with props if the probe data changes
  useEffect(() => {
    setName(probeData.probeName);
    setUser(probeData.probeUser);
    // You would also set other fields here if they were part of the Probe type
  }, [probeData]);



const handleSave = async () => {
  const newErrors: { [key: string]: string } = {};

  if (!name) newErrors.name = 'You must fill this (Probe Name)';

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  try {
    //  Only send what's needed by backend
    const payload = {
      probeId: probeData.probeId!,   // non-null since editing existing probe
      probeName: name,
    };

    const result = await editProbe(payload);
toast.success("Probe edited successfully.");
    //  Update parent state once
    onSave({ ...probeData, probeName: name });
    onClose();
  } catch (err) {
    toast.error("Failed to edit probe.");
    console.error("Failed to edit probe:", err);
  }
};


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-black text-white max-w-md border border-gray-800">
        <DialogHeader className="flex justify-between items-center">
          <DialogTitle className="text-xl font-semibold mt-2">Edit Probe</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2 m-4">
          {/* Probe Name */}
          <div>
            <Label className="mb-1 block text-sm">Probe Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-transparent border-slate-700 text-white"
              placeholder="Enter name"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Associated Probe User */}
          {/* <div>
            <Label className="mb-1 block text-sm">Associated Probe User</Label>
            <Select value={user} onValueChange={setUser}>
              <SelectTrigger className="bg-transparent border-slate-700 text-white">
                <SelectValue placeholder="Select..." />
              </SelectTrigger>
              <SelectContent className="bg-[#0F172A] border-slate-800">
                {loadingUsers ? (
                  <SelectItem value="loading">Loading...</SelectItem>
                ) : (
                  probeUsers.map((u) => (
                    <SelectItem key={u.id} value={u.name}>
                      {u.name}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
            {errors.user && (
              <p className="text-red-500 text-sm mt-1">{errors.user}</p>
            )}
          </div> */}
        </div>

        <DialogFooter className="mt-4">
          <Button
            onClick={handleSave}
            className="bg-transparent border border-slate-700 text-white hover:bg-slate-800 mb-2 mr-2"
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditProbeModal;
