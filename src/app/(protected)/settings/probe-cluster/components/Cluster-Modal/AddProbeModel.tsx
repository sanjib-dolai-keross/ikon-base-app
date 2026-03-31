'use client';
import React, { useEffect, useState } from 'react';
//import { Button } from '@/shadcn/ui/button';
//import { Input } from '@/shadcn/ui/input';
//import { Label } from '@/shadcn/ui/label';
//import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/shadcn/ui/select';
import { NewProbe } from '../../utils/probesData';
import { UUID } from 'crypto';
import { Button, Input, Label } from 'ikoncomponents';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (probe: NewProbe) => void;
clusterId:string;
clusterName:string;
}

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

const AddProbeModal: React.FC<Props> = ({ isOpen, onClose, onSave, clusterId,clusterName }) => {
  const [probeName, setProbeName] = useState('');
  const [probeUser, setProbeUser] = useState('');
  const [softwareId, setSoftwareId] = useState('');
  const [error, setError] = useState('');

  const [probeUsers, setProbeUsers] = useState<ProbeUser[]>([]);
  const [apps, setApps] = useState<App[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingApps, setLoadingApps] = useState(false);

  // Fetch probe users
  // useEffect(() => {
  //   if (!isOpen) return;
  //   setLoadingUsers(true);
  //   fetch('/api/users')
  //     .then((res) => res.json())
  //     .then((data) => {
  //       const remoteUsers = data
  //         .filter((u: any) => u.userType === 'Remote')
  //         .map((u: any) => ({
  //           id: u.userId ?? u.id ?? u.userLogin,
  //           name: u.userName ?? u.name,
  //         }));
  //       setProbeUsers(remoteUsers);
  //     })
  //     .catch(console.error)
  //     .finally(() => setLoadingUsers(false));
  // }, [isOpen]);

  // // Fetch software apps
  // useEffect(() => {
  //   if (!isOpen) return;
  //   setLoadingApps(true);
  //   fetch('/api/software')
  //     .then((res) => res.json())
  //     .then((data) =>
  //       setApps(
  //         data.map((app: any) => ({
  //           id: app.id ?? app._id,
  //           name: app.name ?? app.softwareName,
  //           softwareName: app.softwareName,
  //           softwareVersion: app.softwareVersion,
  //         }))
  //       )
  //     )
  //     .catch(console.error)
  //     .finally(() => setLoadingApps(false));
  // }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!probeName.trim()) {
      setError('Probe Name is required');
      return;
    }
    setError('');
    const software = apps.find((a) => a.id === softwareId);
  onSave({
  probeName,
  clusterId: clusterId, // ✅ REQUIRED
});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="bg-gray-950 p-6 rounded-lg w-full max-w-md border border-gray-800 text-white">
        <h3 className="text-xl font-semibold mb-4">Add Probe</h3>

        <div className="space-y-4">
          {/* Probe Name */}
          <div>
            <Label>Probe Name</Label>
            <Input
              value={probeName}
              onChange={(e) => setProbeName(e.target.value)}
              placeholder="Enter probe name"
              className="bg-transparent border-slate-700 text-white"
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>

          {/* Probe User */}
          {/* <div>
            <Label>Probe User</Label>
            <Select value={probeUser} onValueChange={setProbeUser}>
              <SelectTrigger className="bg-transparent border-slate-700 text-white">
                <SelectValue placeholder="Select user" />
              </SelectTrigger>
              <SelectContent className="bg-[#0F172A] border-slate-800">
                {loadingUsers ? (
                  <SelectItem value="loading">Loading...</SelectItem>
                ) : (
                  probeUsers.map((u) => (
                    <SelectItem key={u.id} value={u.id}>
                      {u.name}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div> */}

          {/* Associated Software */}
          {/* <div>
            <Label>Software</Label>
            <Select value={softwareId} onValueChange={setSoftwareId}>
              <SelectTrigger className="bg-transparent border-slate-700 text-white">
                <SelectValue placeholder="Select software" />
              </SelectTrigger>
              <SelectContent className="bg-[#0F172A] border-slate-800">
                {loadingApps ? (
                  <SelectItem value="loading">Loading...</SelectItem>
                ) : (
                  apps.map((app) => (
                    <SelectItem key={app.id} value={app.id}>
                      {app.name} ({app.softwareVersion})
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div> */}

          {/* Cluster Name */}
          <div>
            <Label>Cluster Name</Label>
            <Input value={clusterName} disabled className="bg-gray-700 text-gray-300 cursor-not-allowed" />
          </div>
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            Save
          </Button>
          <Button onClick={onClose} variant="outline">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddProbeModal;
