'use client';

import React, { useState, useEffect } from 'react';
import { Button } from 'ikoncomponents';
import { ScrollArea, ScrollBar } from 'ikoncomponents';
import ClusterRow from '../Cluster-Row/ClusterRow';
import ProbeRow from '../../Probe-Row/ProbeRow';
import CreateClusterModal from '../Cluster-Modal/CreateClusterModal';
import AddProbeModal from '../Cluster-Modal/AddProbeModel';
import { toast } from 'sonner';
import { createCluster, createProbe, getClusters, getProbesForCluster } from '../../utils/probe';
import { useTheme } from 'next-themes';
import { Cluster } from 'cluster';
import { Probe } from '../../utils/probesData';

const ProbesTable: React.FC = () => {
  const [clusters, setClusters] = useState<Cluster[]>([]);
  const [probes, setProbes] = useState<Probe[]>([]);
  const [selectedCluster, setSelectedCluster] = useState<Cluster | null>(null);
  const [viewState, setViewState] = useState<'clusters' | 'probes'>('clusters');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const theme = useTheme();

  // Fetch clusters
  useEffect(() => {
    const fetchClusters = async () => {
      try {
        const clustersData = await getClusters();
        if ('error' in clustersData) {
          toast.error(clustersData.message);
          return;
        }
        setClusters(
          clustersData.map((c) => ({
            ...c,
            clusterId: c.clusterId,
            clusterName: c.clusterName || 'Unnamed Cluster',
          }))
        );
      } catch {
        toast.error('Failed to fetch clusters');
      }
    };
    fetchClusters();
  }, []);

  // View probes
  const handleViewProbes = async (cluster: Cluster) => {
    try {
      const probesData = await getProbesForCluster(cluster.clusterId);
      if ('error' in probesData) {
        setProbes([]);
      } else {
        setProbes(
          probesData.map((p) => ({
            ...p,
            probeId: p.probeId || crypto.randomUUID(),
            status: p.status || 'inactive',
          }))
        );
      }
      setSelectedCluster(cluster);
      setViewState('probes');
    } catch {
      setProbes([]);
      setSelectedCluster(cluster);
      setViewState('probes');
    }
  };

  const handleBackToClusters = () => {
    setViewState('clusters');
    setSelectedCluster(null);
    setProbes([]);
  };

  const handleUpdateProbe = (updatedProbe: Probe) => {
    setProbes(
      probes.map((p) =>
        p.probeId === updatedProbe.probeId ? updatedProbe : p
      )
    );
  };

  type NewCluster = Omit<Cluster, 'clusterId'>;

  const handleCreateCluster = async (newClusterData: NewCluster) => {
    try {
      const savedCluster = await createCluster(newClusterData);
      if ('error' in savedCluster) {
        toast.error(savedCluster.message);
        return;
      }

      const clusterWithId: Cluster = {
        ...savedCluster,
        clusterId: savedCluster.clusterId,
        clusterName: savedCluster.clusterName || 'Unnamed Cluster',
        clusterDescription: savedCluster.clusterDescription || '',
      };

      setClusters([...clusters, clusterWithId]);
      setIsModalOpen(false);
    } catch {
      toast.error('Failed to create cluster');
    }
  };

  return (
    <div className="bg-[var(--background)] h-screen p-2 text-white font-sans flex flex-col">

      {/* Header with Breadcrumb */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex flex-col">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm">
            <span
              onClick={viewState === 'probes' ? handleBackToClusters : undefined}
              className={`${
                viewState === 'clusters'
                  ? 'text-gray-400 cursor-default'
                  : 'text-blue-500 cursor-pointer hover:underline'
              }`}
            >
              Clusters
            </span>

            {viewState === 'probes' && (
              <>
                <span className="text-gray-400">/</span>
                <span className="text-white font-medium">
                  {selectedCluster?.clusterName || 'Unknown Cluster'}
                </span>
              </>
            )}
          </div>

          {/* Title */}
          <h2 className="text-xl font-semibold">
            {viewState === 'clusters'
              ? 'Probe Clusters'
              : 'Probes'}
          </h2>
        </div>

        <Button
          onClick={() => setIsModalOpen(true)}
          className={`border var(--border) ${
            theme.theme === 'light' ? 'text-black' : 'text-white'
          }`}
          variant="outline"
        >
          {viewState === 'clusters' ? '+ Create Cluster' : '+ Add Probe'}
        </Button>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1 w-full pr-2 h-full">
        <div className="space-y-4 pb-12">
          {viewState === 'clusters' ? (
            clusters.length === 0 ? (
              <div className="text-center text-gray-400 py-6">
                No clusters yet. Create one to get started.
              </div>
            ) : (
              clusters.map((cluster) => (
                <ClusterRow
                  key={cluster.clusterId}
                  cluster={cluster}
                  onViewProbes={() => handleViewProbes(cluster)}
                  onUpdate={() => console.log('Cluster updated')}
                />
              ))
            )
          ) : probes.length === 0 ? (
            <div className="text-center text-gray-400 py-6">
              No probes found in this cluster.
            </div>
          ) : (
            probes.map((probe) => (
              <ProbeRow
                key={probe.probeId}
                probe={probe}
                onUpdate={handleUpdateProbe}
              />
            ))
          )}
        </div>
        <ScrollBar orientation="vertical" />
      </ScrollArea>

      {/* Modals */}
      {viewState === 'clusters' ? (
        <CreateClusterModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleCreateCluster}
        />
      ) : (
        <AddProbeModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          clusterName={selectedCluster?.clusterName || 'Unknown Cluster'}
          clusterId={selectedCluster?.clusterId || ''}
          onSave={async (newProbe) => {
            if (!selectedCluster) return;

            const probeWithDefaults: Probe = {
              ...newProbe,
              clusterId: selectedCluster.clusterId,
              probeUser: newProbe.probeUser || 'System',
              softwareId: newProbe.softwareId || 'temp',
              softwareName: newProbe.softwareName || 'Unknown Software',
              softwareVersion: newProbe.softwareVersion || '0.0.0',
              status: newProbe.status || 'inactive',
            };

            try {
              const savedProbe = await createProbe(probeWithDefaults);
              if ('error' in savedProbe) {
                toast.error(savedProbe.message);
                return;
              }

              setProbes([...probes, savedProbe]);
              toast.success('Probe created successfully');
            } catch (err) {
              toast.error('Failed to create probe');
              console.error(err);
            }

            setIsModalOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default ProbesTable;