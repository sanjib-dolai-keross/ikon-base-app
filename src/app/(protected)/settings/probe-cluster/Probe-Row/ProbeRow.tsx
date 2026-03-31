'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/shadcn/ui/card';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import CustomAlertDialog from '../components/Custom-Dialog/CustomAlertDialog';
import EditProbeModal from '../components/Cluster-Modal/EditProbeModal';
import { Button } from '@/shadcn/ui/button';
import { toast } from 'sonner';
import { useHeartbeats } from '../components/HeartbeatContext';
import { activateProbe, deactivateProbe } from '../utils/probe';


// import { getValidAccessToken } from '@/ikon/utils/token-management';
// import useWebSocket from '../../hooks/WebSocket';

interface ProbeRowProps {
  probe: Probe;
  onUpdate: (updatedProbe: Probe) => void;
}

export default function ProbeRow({ probe, onUpdate }: ProbeRowProps) {
  const router = useRouter();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeactivateDialogOpen, setIsDeactivateDialogOpen] = useState(false);
const { heartbeats } = useHeartbeats();
const heartbeat = probe.probeId ? heartbeats[probe.probeId] : undefined;
const alive = heartbeat?.alive ?? false;


//    const [wsToken, setWsToken] = useState<string | null>(null);

// useEffect(() => {
//   getValidAccessToken()
//     .then(token => {
//       console.log("WebSocket Token:", token); 
//       setWsToken(token);
//     })
//     .catch(err => console.error(err));
// }, []);

// useEffect(() => {
//   if (!wsToken) return;

//   const url = `ws://localhost:8081/probe/ws/probeheartbeat?token=${wsToken}`;
//   const ws = new WebSocket(url);

//   ws.onmessage = (event) => {
//     try {
//       const data = JSON.parse(event.data);
//       if (data.probeId === probe.probeId) {
//         onUpdate({
//           ...probe,
//           status: data.alive ? "active" : "inactive",
//           createdAt: new Date().toISOString(),
//         });
//       }
//     } catch (err) {
//       console.error("Invalid WS message:", event.data, err);
//     }
//   };

//   ws.onopen = () => console.log("WebSocket connected");
//   ws.onclose = () => console.log("WebSocket closed");
//   ws.onerror = (err) => console.error("WebSocket error", err);

//   return () => ws.close();
// }, [wsToken, probe.probeId, onUpdate, probe]);


 
  // Call backend to deactivate
const handleDeactivate = async () => {
  console.log("Deactivating probe:", probe.probeId);
  if (!probe.probeId) return;

  const response = await deactivateProbe(probe.probeId);
  if ("error" in response) {
    toast.error(`Error deactivating probe: ${response.message}`);
    return;
  }
toast.success(`${probe.probeName} Deactivated successfully.`);
  // this onupdate will trigger a refresh in parent component
  onUpdate({
    ...probe,
    status: "inactive", //  force inactive
    createdAt: new Date().toISOString(),
  });

  setIsDeactivateDialogOpen(false);
};

  // Call backend to activate
  const handleActivate = async () => {
  console.log("Activating probe:", probe.probeId);
  if (!probe.probeId) return;

  const response = await activateProbe(probe.probeId);

  if ("error" in response) {
    console.error(response.message);
    toast.error(`Error activating probe: ${response.message}`);
    return;
  }
toast.success(`${probe.probeName} Activated successfully.`);
  // this onupdate will trigger a refresh in parent component
  onUpdate({
    ...probe,
    status: response.active ? "active" : "inactive",
    createdAt: new Date().toISOString(),
  });

  console.log(`${probe.probeName} activated successfully.`, response.message);
};


  const handleNavigate = (path: string) => {
    const url = `/settings/probe-cluster/${path}/${probe.probeId}?name=${encodeURIComponent(
      probe.probeName
    )}`;
    if (path === 'probeLog') {
       const fullUrl = `/ikon-portal/${url}`;
      window.open(fullUrl, '_blank');
      return;
    }
    router.push(url);
  };

  return (
    <>
   
    
      <Card className="bg-var(--background) border var(--border) rounded-lg p-2">
        <CardContent className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          {/* Name/User */}
          <div className="mb-2 md:mb-0">
            <div className="font-semibold text-lg">{probe.probeName}</div>
            <div className="text-sm text-gray-400">{probe.probeId}</div>
          </div>

          {/* Status & Actions */}
          <div className="flex flex-col md:flex-row md:items-center md:space-x-2 space-y-2 md:space-y-0 text-sm">
           
{probe.status === 'active' && heartbeat?.heartbeatTime ? (
  <div className="flex flex-col md:flex-row md:items-center md:space-x-4 text-sm">
    
    {/* Heartbeat time */}
    <div className="text-green-500 flex items-center whitespace-nowrap">
      <ThumbsUp size={16} className="mr-1" />
      {new Date(heartbeat.heartbeatTime).toLocaleString()}
    </div>

    {/* Heap usage */}
    {heartbeat?.heapUse !== undefined && (
      <div
        className={`font-semibold flex items-center ${
          heartbeat.heapUse > 70
            ? "text-red-500"
            : heartbeat.heapUse > 40
            ? "text-yellow-500"
            : "text-green-500"
        }`}
      >
        <span className="ml-1">Heap: {heartbeat.heapUse.toFixed(1)}%</span>
      </div>
    )}
  </div>
) : (
  <div className="text-red-500 flex items-center whitespace-nowrap">
    <ThumbsDown size={16} className="mr-1" />
    {probe.status === 'active' ? "No recent heartbeat" : "Inactive"}
  </div>
)}
            {/* Edit Button */}
            <Button
              onClick={() => setIsEditModalOpen(true)}
              variant="outline"
              className="border border-gray-500 text-gray-300 "
              size="sm"
            >
              Edit
            </Button>

            {/* Deactivate/Activate Buttons and Actions */}
            {probe.status === 'active' ? (
              <>
                <Button
                  onClick={() => setIsDeactivateDialogOpen(true)}
                  variant="outline"
                  className="border border-red-600 text-red-500 "
                  size="sm"
                >
                  Deactivate
                </Button>
                <Button
                  onClick={() => handleNavigate('liveInstruction')}
                  variant="outline"
                  className="border border-blue-600 text-blue-500 "
                  size="sm"
                >
                  Live Instructions
                </Button>
                <Button
                  onClick={() => handleNavigate('instructionHistory')}
                  variant="outline"
                  className="border border-green-600 text-green-500 "
                  size="sm"
                >
                  Instruction History
                </Button>
                <Button
                  onClick={() => handleNavigate('probeLog')}
                  variant="outline"
                  className="border border-blue-600 text-blue-500 "
                  size="sm"
                >
                  Live Logs
                </Button>
                <Button
                  onClick={() => handleNavigate('logHistory')}
                  variant="outline"
                  className="border border-green-600 text-green-500 mb-2"
                  size="sm"
                >
                  Log History
                </Button>
              </>
            ) : (
              <Button
                onClick={handleActivate}
                variant="outline"
                className="border border-green-600 text-green-500 "
                size="sm"
              >
                Activate
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Edit Modal */}
      {isEditModalOpen && (
        <EditProbeModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={onUpdate}
          probeData={probe}
        />
      )}

      {/* Deactivate Dialog */}
     {isDeactivateDialogOpen && (
  <CustomAlertDialog
    isOpen={isDeactivateDialogOpen} //  pass this
    title="Deactivate Probe?"
    description={`Are you sure you want to deactivate probe "${probe.probeName}"?`}
    onConfirm={handleDeactivate}
    onCancel={() => setIsDeactivateDialogOpen(false)}
  />
)}

    </>
  );
}
