// Define a single source of truth for the Probe type
// src/types/probe.ts
export type Probe = {
  probeId?: string;              // optional when creating locally
  probeName: string;             // required
  probeUser?: string;
  softwareId?: string | null;    // accept both null and string
  softwareName?: string;
  softwareVersion?: string;
  isPlatformProbe?: boolean;
  status?: 'active' | 'inactive';
  createdAt?: string;
  updatedAt?: string;
  clusterId?: string;
  heartbeatTime?: string;

};

// shape the modal will return when creating a new probe
export type NewProbe = Omit<Probe, 'probeId' | 'createdAt' | 'updatedAt'>;

// Define a single source of truth for the Cluster type
export type Cluster = {
  clusterId: string;           //  match backend
  userId: string;
  clusterName: string;
  user?: string;
  clusterDescription?: string;
  type?: string;
  softwareId?: string;
  probeClusterType?: string;
  clusterTag?: string;
  createdAt?: string;
  updatedAt?: string;
  associatedSoftware?: string;
};

  // Add other properties if needed


// Define a type for a new probe to be created


// Define a type for a new cluster to be created
