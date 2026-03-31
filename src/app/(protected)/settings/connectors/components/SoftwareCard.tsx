"use client";

import {
  Badge,
  Button,
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
} from "ikoncomponents";
import { GitBranch } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isUserInGroups } from "@/ikon/utils/actions/common/accessControl";
import { Software } from "../utils/types/common";

export default function SoftwareCard({
  software,
}: Readonly<{ software: Software }>) {
  const router = useRouter();
  const [isDeveloper, setIsDeveloper] = useState(false);
  const [isClientAdmin, setIsClientAdmin] = useState(false);

  useEffect(() => {
    const loadRole = async () => {
      const isDeveloper = await isUserInGroups(["DEVELOPER"]);
      const isClientAdmin = await isUserInGroups(["CLIENTADMIN"]);

      setIsDeveloper(isDeveloper);
      setIsClientAdmin(isClientAdmin);
    };

    loadRole();
  }, []);

  const handleActionClick = (
    software: Software,
    action: "config" | "connections",
  ) => {
    if (action === "config") {
      router.push(
        `/settings/connectors/${software.softwareRepoName}/v${software.softwareVersion}/config`,
      );
    } else if (action === "connections") {
      router.push(
        `/settings/connectors/${software.softwareRepoName}/v${software.softwareVersion}/connections`,
      );
    }
  };

  return (
    <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="text-lg font-semibold">{software.softwareName}</span>
          <Badge variant="secondary">V{software.softwareVersion}</Badge>
        </CardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <GitBranch className="h-4 w-4" />
          <span>{software.softwareRepoName}</span>
        </div>
      </CardHeader>

      <CardFooter className="flex justify-between">
        {isDeveloper && (
          <Button
            size="sm"
            onClick={() => handleActionClick(software, "config")}
          >
            Config
          </Button>
        )}
        {isClientAdmin && (
          <Button
            size="sm"
            onClick={() => handleActionClick(software, "connections")}
          >
            Connections
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
