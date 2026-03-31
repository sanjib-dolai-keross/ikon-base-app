"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/shadcn/ui/card";
import { Button } from "@/shadcn/ui/button";
import CustomAlertDialog from "../Custom-Dialog/CustomAlertDialog";

// Import the Cluster type

import { Cluster } from "../../utils/probesData";
import EditClusterModal from "../Cluster-Modal/EditClusterModel";

import { toast } from "sonner";
import { editCluster } from "../../utils/probe";

interface ClusterRowProps {
  cluster: Cluster;
  onViewProbes: (cluster: Cluster) => void; // Pass the cluster back
  onUpdate: (updatedCluster: Cluster) => void; // Callback to update parent state
}

const ClusterRow: React.FC<ClusterRowProps> = ({
  cluster,
  onViewProbes,
  onUpdate,
}) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeactivateDialogOpen, setIsDeactivateDialogOpen] = useState(false);

  const handleUpdateCluster = async (updatedData: Cluster) => {
    try {
      // console.log("handleUpdateCluster called with: debug", updatedData);
      const updatedClusterFromBackend = await editCluster({
        clusterId: updatedData.clusterId, // ensure clusterId is included but not editable and not seen in the form
        clusterName: updatedData.clusterName,
        clusterDescription: updatedData.clusterDescription,
      });

      if ("error" in updatedClusterFromBackend) {
        toast.error(updatedClusterFromBackend.message);
        return;
      }
      toast.success("Cluster updated successfully.");
      // now when we get the updated cluster from backend, we call the onUpdate prop to update parent state
      onUpdate(updatedClusterFromBackend); // update parent state
      setIsEditModalOpen(false);
      toast.success("Cluster updated successfully");
    } catch (err) {
      console.error("Failed to update cluster", err);
      toast.error("Failed to update cluster");
    }
  };

  const handleDeactivate = () => {
    // Logic for deactivating the entire cluster would go here
    setIsDeactivateDialogOpen(false);
  };

  return (
    <>
      <Card className="bg-[var(--background)] border var(--border) rounded-lg p-2">
        <CardContent className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          {/* Cluster Name/User */}
          <div className="mb-2 md:mb-0">
            <div className="font-semibold text-lg">{cluster.clusterName}</div>
            <div className="text-sm text-gray-400">{cluster.clusterTag}</div>
            <div className="text-sm text-gray-400">{cluster.clusterId}</div>
          </div>

          {/* Buttons for the cluster row */}
            <div className="flex flex-row flex-wrap items-center gap-2 text-sm shrink-0">
            <Button
              onClick={() => setIsEditModalOpen(true)}
              variant="outline"
              className="border border-gray-500"
              size="sm"
            >
              Edit
            </Button>
            <Button
              onClick={() => onViewProbes(cluster)}
              variant="outline"
              className="border border-gray-500"
              size="sm"
            >
              View Probes
            </Button>
          <Button
             onClick={() => toast.info("We are currently working on this feature.")}
             variant="outline"
             className="border border-gray-500"
             size="sm"
           >
              Download Probe
          </Button>

            {/* <Button onClick={() => setIsDeactivateDialogOpen(true)} variant="outline" className="border border-red-600 text-red-500 hover:bg-neutral-900" size="sm">
                            Deactivate
                        </Button> */}
            {/* Other buttons remain the same */}
            {/* <Button variant="outline" className="border border-blue-600 text-blue-500 hover:bg-neutral-900" size="sm">
                            Live Instructions
                        </Button> */}
            {/* <Button variant="outline" className="border border-green-600 text-green-500 hover:bg-neutral-900" size="sm">
                            Instruction History
                        </Button> */}
          </div>
        </CardContent>
      </Card>
      {isEditModalOpen && (
        <EditClusterModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleUpdateCluster}
          clusterData={cluster}
        />
      )}

      {isDeactivateDialogOpen && (
        <CustomAlertDialog
          title="Deactivate Cluster?"
          description={`Are you sure you want to deactivate cluster "${cluster.clusterName}"? This action cannot be undone.`}
          onConfirm={handleDeactivate}
          onCancel={() => setIsDeactivateDialogOpen(false)}
          isOpen={false}
        />
      )}
    </>
  );
};

export default ClusterRow;
