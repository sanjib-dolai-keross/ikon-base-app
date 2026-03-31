"use client";

import { Edit, Trash2 } from "lucide-react";
import { Button } from "@/shadcn/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shadcn/ui/table";
import { ConnectorConfig } from "@/app/(protected)/settings/connectors/utils/types/reponse";

interface ConnectorConfigTableProps {
  readonly configs: ConnectorConfig[];
  readonly onEdit: (config: ConnectorConfig) => void;
  readonly onDelete: (config: ConnectorConfig) => void;
}

export default function ConnectorConfigTable({ configs, onEdit, onDelete }: ConnectorConfigTableProps) {
  return (
    <div className="rounded-md border border-border bg-background shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Source App</TableHead>
            <TableHead>Source Module</TableHead>
            <TableHead>Endpoint</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {configs.map((config) => (
            <TableRow key={config.id ?? `${config.sourceApplication}-${config.sourceModule}-${config.endpointUrl}`}>
              <TableCell>{config.sourceApplication || "—"}</TableCell>
              <TableCell>{config.sourceModule || "—"}</TableCell>
              <TableCell className="truncate max-w-[250px]">{config.endpointUrl || "—"}</TableCell>
              <TableCell>{config.httpMethod || "GET"}</TableCell>
              <TableCell>{config.updatedAt ? new Date(config.updatedAt).toLocaleString() : "—"}</TableCell>
              <TableCell className="text-right">
                <Button variant="outline" size="sm" className="mr-2" onClick={() => onEdit(config)}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </Button>
                <Button variant="destructive" size="sm" onClick={() => onDelete(config)}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
