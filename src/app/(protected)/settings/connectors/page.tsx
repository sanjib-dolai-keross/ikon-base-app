"use client";
import { SetStateAction, useMemo, useState } from "react";
import SoftwareCard from "./components/SoftwareCard";
import { useGetSubscribeSoftwares } from "./utils/apis/connectorApi";
import { LoadingSpinner, SearchInput } from "ikoncomponents";

export default function Page() {
  const { data: softwares, isLoading } = useGetSubscribeSoftwares();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSoftwares = useMemo(
    () =>
      softwares?.filter((software) => {
        const value = searchTerm.trim().toLowerCase();
        if (!value) return true;
        return [
          software.softwareName,
          software.softwareRepoName,
          software.softwareId,
          software.softwareDescription,
        ]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(value));
      }) ?? [],
    [searchTerm, softwares],
  );

  let content = (
    <div className="text-center text-muted-foreground">
      No connectors match your search.
    </div>
  );

  if (isLoading) {
    content = <LoadingSpinner />;
  } else if (filteredSoftwares.length > 0) {
    content = (
      <div className="grid grid-cols-4 gap-4">
        {filteredSoftwares.map((software) => (
          <SoftwareCard key={software.softwareId} software={software} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Connectors</h1>
          <p className="text-sm text-muted-foreground">
            Manage your software connectors and integrations here.
          </p>
        </div>
        <SearchInput
          value={searchTerm}
          onChange={(event: { target: { value: SetStateAction<string> } }) =>
            setSearchTerm(event.target.value)
          }
          placeholder="Search software by name, repo, ID, or description"
          className="w-full sm:w-80"
        />
      </div>
      {content}
    </div>
  );
}
