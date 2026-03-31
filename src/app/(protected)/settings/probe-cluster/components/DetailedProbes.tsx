'use client';
import React, { useState } from 'react';
import { ArrowLeft } from "lucide-react";
import ProbeRow from '../Probe-Row/ProbeRow';
import AddProbeModal from './Cluster-Modal/AddProbeModel';
import { RenderAppBreadcrumb } from '@/ikon/components/app-breadcrumb';

// --- Reusable Components (replaces shadcn) ---
const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={`bg-gray-950 border border-gray-800 rounded-lg p-2 ${className}`}>
    {children}
  </div>
);
const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={`p-2 ${className}`}>
    {children}
  </div>
);

interface ButtonProps {
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  variant?: 'outline' | 'ghost' | string;
  className?: string;
  size?: 'sm' | string;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, variant, className, size }) => {
  let baseClasses = "rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  let variantClasses = "";
  let sizeClasses = "h-9 px-4 py-2";

  if (size === 'sm') {
    sizeClasses = "h-8 px-3 text-xs";
  }

  switch (variant) {
    case 'outline':
      variantClasses = "border border-input bg-background hover:bg-accent hover:text-accent-foreground";
      break;
    case 'ghost':
      variantClasses = "hover:bg-accent hover:text-accent-foreground";
      break;
    default:
      variantClasses = "bg-primary text-primary-foreground hover:bg-primary/90";
      break;
  }

  return (
    <button onClick={onClick} className={`${baseClasses} ${variantClasses} ${sizeClasses} ${className}`}>
      {children}
    </button>
  );
};

type Probe = {
  name: string;
  user: string;
  status: 'active' | 'inactive';
  timestamp?: string;
};

interface DetailedProbesViewProps {
  cluster: {
    name: string;
    probes: Probe[];
  };
  onBack: () => void;
  onAddProbe: (newProbe: Probe) => void;
  onUpdateProbe: (updatedProbe: Probe) => void;
}

const DetailedProbesView: React.FC<DetailedProbesViewProps> = ({ cluster, onBack, onAddProbe, onUpdateProbe }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <>
            

      <div className="flex items-center justify-between mb-2">
        <Button onClick={onBack} variant="ghost" className="text-gray-300 hover:bg-neutral-900">
          <ArrowLeft className="mr-2" /> Back to Clusters
        </Button>
        <h2 className="text-xl font-semibold">{cluster.name} Probes</h2>
        <Button onClick={() => setIsAddModalOpen(true)} className="border border-blue-600 text-blue-500 hover:bg-neutral-900" variant="outline">
          + Add Probe
        </Button>
      </div>
      <div className="flex-1 w-full pr-2 h-full overflow-y-auto">
        <div className="space-y-4">
          {cluster.probes.map((probe, idx) => (
            <ProbeRow key={idx} probe={probe} onUpdate={onUpdateProbe} />
          ))}
        </div>
      </div>
      <AddProbeModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onSave={onAddProbe} />
    </>
  );
};

export default DetailedProbesView;
