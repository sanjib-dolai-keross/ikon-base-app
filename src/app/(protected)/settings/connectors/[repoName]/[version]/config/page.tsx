"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/shadcn/ui/button";
import { LoadingSpinner, SearchInput } from "ikoncomponents";
import {
  useCreateConnectorConfig,
  useDeleteConnectorConfig,
  useGetConnectorConfigs,
  useUpdateConnectorConfig,
} from "@/app/(protected)/settings/connectors/utils/apis/connectorApi";
import ConnectorConfigForm from "./components/ConnectorConfigForm";
import ConnectorConfigTable from "./components/ConnectorConfigTable";
import { ConnectorConfig } from "@/app/(protected)/settings/connectors/utils/types/reponse";

const filterConfigs = (configs: ConnectorConfig[], term: string) => {
  const normalizedTerm = term.trim().toLowerCase();
  if (!normalizedTerm) return configs;
  return configs.filter((config) =>
    [config.sourceApplication, config.sourceModule, config.endpointUrl, config.httpMethod]
      .filter(Boolean)
      .some((value) => value?.toLowerCase().includes(normalizedTerm)),
  );
};

export default function Page() {
  const params = useParams<{ repoName: string; version: string }>();
  const repoName = params?.repoName ?? "";
  const version = params?.version ?? "";

  const { data: connectorConfigs = [], isLoading, isFetching } = useGetConnectorConfigs(repoName, version);
  const createMutation = useCreateConnectorConfig(repoName, version);
  const updateMutation = useUpdateConnectorConfig(repoName, version);
  const deleteMutation = useDeleteConnectorConfig(repoName, version);

  const [searchTerm, setSearchTerm] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedConfig, setSelectedConfig] = useState<ConnectorConfig | null>(null);

  const filteredConfigs = useMemo(
    () => filterConfigs(connectorConfigs, searchTerm),
    [connectorConfigs, searchTerm],
  );

  const openCreateDialog = () => {
    setSelectedConfig(null);
    setIsCreateOpen(true);
  };

  const openEditDialog = (config: ConnectorConfig) => {
    setSelectedConfig(config);
    setIsEditOpen(true);
  };

  const handleCreateConfig = async (request: any) => {
    await createMutation.mutateAsync(request);
    setIsCreateOpen(false);
  };

  const handleUpdateConfig = async (request: any) => {
    if (!selectedConfig?.id) {
      throw new Error("No configuration selected for edit.");
    }
    await updateMutation.mutateAsync({ id: selectedConfig.id, request });
    setIsEditOpen(false);
    setSelectedConfig(null);
  };

  const handleDeleteConfig = async (config: ConnectorConfig) => {
    if (!config.id) return;
    if (!globalThis.confirm("Delete this connector configuration? This cannot be undone.")) {
      return;
    }
    await deleteMutation.mutateAsync(config.id);
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Connector Configuration</h1>
          <p className="text-sm text-muted-foreground">
            Manage connector mappings for {repoName} / {version}.
          </p>
        </div>
        <div className="flex items-center gap-3 flex-col sm:flex-row w-full sm:w-auto">
          <SearchInput
            value={searchTerm}
            onChange={(event: { target: { value: string } }) => setSearchTerm(event.target.value)}
            placeholder="Search configs by application, module, endpoint, or method"
            className="w-full sm:w-80"
          />
          <Button className="w-full sm:w-auto" onClick={openCreateDialog}>
            Create config
          </Button>
        </div>
      </div>

      {(isLoading || isFetching) && (
        <div className="flex justify-center py-12">
          <LoadingSpinner />
        </div>
      )}

      {!isLoading && !isFetching && filteredConfigs.length === 0 && (
        <div className="rounded-lg border border-dashed border-muted p-10 text-center text-sm text-muted-foreground">
          No connector configurations found for this repository/version.
        </div>
      )}

      {filteredConfigs.length > 0 && (
        <ConnectorConfigTable configs={filteredConfigs} onEdit={openEditDialog} onDelete={handleDeleteConfig} />
      )}

      <ConnectorConfigForm
        open={isCreateOpen}
        title="Create Connector Configuration"
        description="Add a new connector mapping for this repository/version."
        mode="create"
        isSaving={createMutation.status === "pending"}
        onOpenChange={setIsCreateOpen}
        onSubmit={handleCreateConfig}
      />

      <ConnectorConfigForm
        open={isEditOpen}
        title="Edit Connector Configuration"
        description="Update connector mappings and save changes."
        mode="edit"
        config={selectedConfig ?? undefined}
        isSaving={updateMutation.status === "pending"}
        onOpenChange={(open) => {
          if (open) {
            setIsEditOpen(true);
            return;
          }

          setIsEditOpen(false);
          setSelectedConfig(null);
        }}
        onSubmit={handleUpdateConfig}
      />
    </div>
  );
}
