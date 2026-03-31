'use client';

import React, { useState, useEffect } from 'react';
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
import { Cluster } from '@/app/(protected)/probe-cluster/utils/probesData';
import { editCluster } from '@/ikon/utils/api-requests/probe/probesData';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  clusterData: Cluster;
  onSave: (updatedCluster: Cluster) => void; // callback to update parent state
}

const EditClusterModal: React.FC<Props> = ({ isOpen, onClose, clusterData, onSave }) => {
  const [name, setName] = useState(clusterData.clusterName);
  const [description, setDescription] = useState(clusterData.clusterDescription || '');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    setName(clusterData.clusterName);
    setDescription(clusterData.clusterDescription || '');
  }, [clusterData]);

 const handleSave = () => {
  if (!name.trim()) {
    return alert('Cluster name cannot be empty');
  }
  // console.log("debug");
  onSave({
    ...clusterData,
    clusterName: name,
    clusterDescription: description,
  });
};


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-black text-white max-w-md border border-gray-800">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-center mt-2">Edit Cluster</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2 mx-4">
          {/* Cluster Name */}
          <div>
            <Label className="mb-1 block text-sm">Cluster Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-transparent border-slate-700 text-white"
              placeholder="Enter cluster name"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Cluster Description */}
          <div>
            <Label className="mb-1 block text-sm">Description</Label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-transparent border-slate-700 text-white"
              placeholder="Enter description"
            />
          </div>
        </div>

        <DialogFooter className="mt-4 flex gap-2 mb-2">
          <Button
            onClick={handleSave}
            className="bg-transparent border border-slate-700 text-white hover:bg-slate-800"
          >
            Save
          </Button>
          <Button onClick={onClose} className="border border-gray-600 text-gray-400 mx-2">
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditClusterModal;
