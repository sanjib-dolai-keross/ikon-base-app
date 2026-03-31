"use server";

import { Cluster } from "cluster";
import { getValidAccessToken } from "ikoncomponents";
import { Probe } from "./probesData";


 const api = process.env.IKON_API_URL;
//  const api = process.env.NEXT_PUBLIC_IKON_API_URL_LOCAL;


/**
 *  Create a account ID
 */
export async function getAccountId(): Promise<string> {
  try {
    const ticket = await getValidAccessToken(api || "");

    const accountRes = await fetch(`${api}/platform/account`, {
      method: "GET",
      headers: {
        Authorization: "Bearer " + ticket,
        "Content-Type": "application/json",
      },
    });
console.log("accountRes = ",accountRes)
    // if (!accountRes.ok) throw new Error("Failed to fetch account");
    const accountData = await accountRes.json();
    return accountData?.accountId ?? accountData;
  } catch (err) {
    console.error("Error fetching account ID:", err);
    throw err;
  }
}

/**
 *  Create a new cluster
 */
export async function createCluster(cluster: Omit<Cluster, 'clusterId'>) {
  try {
    console.log("Api called");
    const ticket = await getValidAccessToken(api || "");
    console.log("ticket", ticket);
    console.log("Request body:", cluster);

    const res = await fetch(api + "/platform/probe/cluster", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + ticket,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cluster),
    });

    const data = await res.json();
    console.log("Response data:", data);

    if (!res.ok) {
      //  Preserve backend error message instead of replacing it
      const message =
        data?.error ||
        data?.message ||
        data?.details ||
        JSON.stringify(data) ||
        "Failed to create cluster";

      return { error: true, message };
    }

    return data;
  } catch (err: any) {
    console.error("Error creating cluster:", err);
    return { error: true, message: err.message || String(err) };
  }
}

/**
 *  Get all clusters
 */
export async function getClusters(): Promise<Cluster[] | { error: true; message: string }> {
  try {
    const ticket = await getValidAccessToken(api || "");
      console.log(`${api}/platform/probe/cluster`)
    const res = await fetch(`${api}/platform/probe/cluster`, {
      method: "GET",
      headers: {
        Authorization: "Bearer " + ticket,
        "Content-Type": "application/json",
      },
    });
console.log(res)
    if (!res.ok) throw new Error("Failed to fetch clusters");
    return await res.json();
  } catch (err) {
    console.error("Error fetching clusters:", err);
    return { error: true, message: String(err) };
  }
}

/**
 *  Get probes for a specific cluster
 */
export async function getProbesForCluster(
  clusterId: string
): Promise<Probe[] | { error: true; message: string }> {
  try {
    const ticket = await getValidAccessToken(api || "");

    const res = await fetch(`${api}/platform/probe/cluster/${clusterId}/probes`, {
      method: "GET",
      headers: {
        Authorization: "Bearer " + ticket,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) throw new Error("Failed to fetch probes for cluster");

    const data = await res.json();

    //  Map backend `{ active: true }` → frontend `{ status: 'active' | 'inactive' }`
    return data.map((p: any) => ({
      probeId: p.probeId,
      probeName: p.probeName,
     probeUser: p.probeUser || "Unknown",
      status: p.active ? "active" : "inactive",
      createdAt: new Date().toISOString(),
    }));
  } catch (err) {
    console.error("Error fetching probes for cluster:", err);
    return { error: true, message: String(err) };
  }
}


/**
 *  Create a new probe
 */

export async function createProbe(
  probe: Omit<Probe, "probeId" | "createdAt" | "updatedAt">
): Promise<Probe | { error: true; message: string }> {
  try {
    const ticket = await getValidAccessToken(api || "");
const cleanPayload = {
  probeName: probe.probeName,
  clusterId: probe.clusterId,
};
    const res = await fetch(`${api}/platform/probe`, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + ticket,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cleanPayload),
    });
    const data = await res.json();
console.log("Create probe response:", data);
    if (!res.ok) throw new Error("Failed to create probe");
    return data;
  } catch (err) {
    console.error("Error creating probe:", err);
    return { error: true, message: String(err) };
  }
}

/**
 *  Update an existing probe
 */
export async function editProbe(
  probe: Probe
): Promise<Probe | { error: true; message: string }> {
  try {
    const ticket = await getValidAccessToken(api || "");

    const res = await fetch(`${api}/platform/probe`, {
      method: "PUT",
      headers: {
        Authorization: "Bearer " + ticket,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(probe),
    });

    if (!res.ok) throw new Error("Failed to update probe");
    return await res.json();
  } catch (err) {
    console.error("Error updating probe:", err);
    return { error: true, message: String(err) };
  }
}

/**
 *  Activate a probe
 */
export async function activateProbe(probeId: string) {
  const ticket = await getValidAccessToken(api || "");
try{
  const res = await fetch(`${api}/platform/probe/${probeId}/activate`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${ticket}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    return { error: true, message: errorText };
  }

  // backend returns a plain String like "Probe activated successfully"
  const text = await res.text();
  console.log("Activation response text:", text);
  return { active: true, message: text };
} catch (err: any) {
  return { error: true, message: err.message };
}
}

/**  Edit an existing cluster
 */ 
export async function editCluster(
  cluster: Pick<Cluster, "clusterId" | "clusterName" | "clusterDescription">
): Promise<Cluster | { error: true; message: string }> {
  try {
    const ticket = await getValidAccessToken(api || "");

    const res = await fetch(`${api}/platform/probe/cluster`, {
      method: "PUT",
      headers: {
        Authorization: "Bearer " + ticket,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cluster),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Cluster update failed:", res.status, data);
      return { error: true, message: data?.message || "Failed to update cluster" };
    }

    return data; // return updated cluster
  } catch (err) {
    console.error("Error updating cluster:", err);
    return { error: true, message: String(err) };
  }
}

/**
 *  Deactivate a probe
 */


export async function deactivateProbe(probeId: string) {
  try {
    console.log("Deactivating probe:", probeId);
    const ticket = await getValidAccessToken(api || "");

    const res = await fetch(`${api}/platform/probe/${probeId}/deactivate`, {
      method: "PATCH",
      headers: {
        Authorization: "Bearer " + ticket,
      },
    });

    const text = await res.text();
    console.log("Deactivate response:", text);

    if (!res.ok) throw new Error(text);

    // force inactive (since backend only returns text)
    return { active: false };
  } catch (err) {
    console.error("Error deactivating probe:", err);
    return { error: true, message: String(err) };
  }
}


// Live instruction data
export async function liveInsData(probeId: string) {
  try {
    const ticket = await getValidAccessToken(api || "");
    const res = await fetch(`${api}/platform/probe/live-instruction?probeId=${probeId}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${ticket}`, "Content-Type": "application/json" },
    });

    if (!res.ok) throw new Error("Failed to fetch live instruction data");

    return await res.json();
  } catch (err: any) {
    console.error("Error fetching live instruction data:", err);
    return { error: true, message: err.message };
  }
}

// Cancellation instruction
export interface CancellationInstructionDTO {
  executionInstructionId: string;
  probeId: string;
  cancellationReason: string;
}

export async function postCancellationInstruction(dto: CancellationInstructionDTO) {
  try {
    const ticket = await getValidAccessToken(api || "");
    const res = await fetch(`${api}/platform/probe/cancellation-instruction`, {
      method: "POST",
      headers: { Authorization: `Bearer ${ticket}`, "Content-Type": "application/json" },
      body: JSON.stringify(dto),
    });
console.log(res);
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Failed to cancel instruction: ${errText}`);
    }

    return await res.text();
  } catch (err: any) {
    console.error("Error posting cancellation instruction:", err);
    return { error: true, message: err.message };
  }
}

// Live instruction run
export async function getLiveInstructionRun(probeId: string, instructionId: string) {
  try {
    const ticket = await getValidAccessToken(api || "");
    const params = new URLSearchParams({ probeId, instructionId }).toString();

    const res = await fetch(`${api}/platform/probe/management/live-instruction-run?${params}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${ticket}`, "Content-Type": "application/json" },
    });

    if (!res.ok) throw new Error("Failed to fetch live instruction run");

    return await res.json();
  } catch (err: any) {
    console.error("Error fetching live instruction run:", err);
    return { error: true, message: err.message };
  }
}

// Instruction history
export async function instructionHistoryData(

  probeId: string,
  fromDate: string,
  toDate: string,
  // platformProbe?: string | null
) {
  try {
    let url = "";
    
    const query = new URLSearchParams({ probeId, fromDate, toDate }).toString();
      url = `/platform/probe/instruction-history?${query}`;
    console.log("try ")

    const ticket = await getValidAccessToken(api || "");
    console.log(`${api}${url}`)
    const res = await fetch(`${api}${url}`, {
      headers: { Authorization: `Bearer ${ticket}`, "Content-Type": "application/json" },
    });
console.log(res);
    if (!res.ok) throw new Error("Failed to fetch instruction history");

    return await res.json();
  } catch (err: any) {
    console.error("Error fetching instruction history:", err);
    return { error: true, message: err.message };
  }
}

// Service parameters
export async function getParametersData(probeId: string, instructionId: string) {
  try {
    const ticket = await getValidAccessToken(api || "");
    const res = await fetch(`${api}/platform/probe/service-parameters?probeId=${probeId}&instructionId=${instructionId}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${ticket}`, "Content-Type": "application/json" },
    });
console.log("success",res);
    if (!res.ok) throw new Error("Failed to fetch service parameters");

    return await res.json();
  } catch (err: any) {
    console.error("Error fetching service parameters:", err);
    return { error: true, message: err.message };
  }
}

// Instruction run data
export async function getInstructionRunData(probeId: string, instructionId: string, instructionRunId: string) {
  try {
    const ticket = await getValidAccessToken(api || "");
    const res = await fetch(`${api}/platform/probe/instruction-run-data?probeId=${probeId}&instructionId=${instructionId}&instructionRunId=${instructionRunId}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${ticket}`, "Content-Type": "application/json" },
    });

    if (!res.ok) throw new Error("Failed to fetch instruction run data");

    return await res.json();
  } catch (err: any) {
    console.error("Error fetching instruction run data:", err);
    return { error: true, message: err.message };
  }
}



export async function getIkonProbeLogHistory(
  probeId: string,
  startTimestamp: Date,
  endTimestamp: Date,
  nextCursorTimestamp?: Date,
  limit: number = 15
) {
  try {
    const ticket = await getValidAccessToken(api || "");

    // Convert Dates to ISO strings
    const queryParams: Record<string, string> = {
      probeId,
      startTimestamp: new Date(startTimestamp).toISOString(),
      endTimestamp: new Date(endTimestamp).toISOString(),
      limit: String(limit),
    };

    if (nextCursorTimestamp) {
      queryParams.nextCursorTimestamp = nextCursorTimestamp.toISOString();
    }

    const query = new URLSearchParams(queryParams).toString();

    const response = await fetch(
      `${process.env.IKON_API_URL}/probe/log?${query}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ticket}`,
        },
      }
    );

    if (!response.ok) {
      console.error(`Failed to fetch logs: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching Ikon Probe Log:", error);
    throw error;
  }
}


export async function RunHistoryData(
  probeId: string,
  instructionId: string,
  fromDate: Date,
  toDate: Date
) {
  try {
    const ticket = await getValidAccessToken(api || "");

    const queryParams = new URLSearchParams({
      probeId,
      instructionId,
      from: fromDate.toISOString(),
      to: toDate.toISOString(),
    });

    const response = await fetch(
      `${process.env.IKON_API_URL}/platform/probe/management/instruction-run-history?${queryParams.toString()}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${ticket}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      console.error("Failed to fetch instruction run history", response);
      return [];
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching instruction run history:", error);
    return [];
  }
}


export async function instructionlogHistoryData(
  probeId: string,
  instructionId: string,
  fromDate: Date,
  toDate: Date,
  nextCursorTimestamp: boolean,
  limit?: number
) {
  try {
    const queryParams: Record<string, string> = {
      probeId,
      instructionId,
      startTimestamp: new Date(fromDate).toISOString(),
      endTimestamp: new Date(toDate).toISOString(),
      nextCursorTimestamp: String(nextCursorTimestamp),
    };

    if (limit !== undefined) {
      queryParams.limit = limit.toString();
    }

    const query = new URLSearchParams(queryParams).toString();
    const url = `${process.env.IKON_API_URL}/platform/probe/instruction/log?${query}`;
    console.log("Fetching from:", url); // helpful debug
    const ticket = await getValidAccessToken(api || "")
    const response = await fetch(url, {
              method: "Get",
              headers: {
                Authorization: "Bearer "+ticket,
                "Content-Type": "application/json",
              },
        });

    if (response.ok) {
      const data = await response.json();
      return data.data;
    } else {
      console.log("Failed to fetch probes live data", response.status);
      return { error: true, status: response.status }; // ✅ Safe return
    }
  } catch (err) {
    console.error("Error in fetching instruction log data", err);
    return { error: true, message: err instanceof Error ? err.message : "Unknown error" };
  }
}


export async function getInstructionRunLog({
  probeId,
  instructionId,
  instructionRunId,
  startTimestamp,
  endTimestamp,
  nextCursorTimestamp,
  limit = 15,
}: {
  probeId: string;
  instructionId: string;
  instructionRunId: string;
  startTimestamp: Date;
  endTimestamp: Date;
  nextCursorTimestamp?: Date;
  limit?: number;
}) {
  const queryParams = new URLSearchParams({
    probeId,
    instructionId,
    instructionRunId,
    startTimestamp: startTimestamp.toISOString(),
    endTimestamp: endTimestamp.toISOString(),
    limit: limit.toString(),
  });

  if (nextCursorTimestamp) {
    queryParams.append('nextCursorTimestamp', nextCursorTimestamp.toISOString());
  }

  try {
    const ticket = await getValidAccessToken(api || "");

    const response = await fetch(
      `${process.env.IKON_API_URL}/probe/instruction/run/log?${queryParams.toString()}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ticket}`, // Optional if required
        },
      }
    );

    if (!response.ok) {
      console.error(`Error ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error('Error fetching instruction run log:', error);
    throw error;
  }
}

export async function getPrametersDate(probeId:string , instructionId : string) {
  try{
    const ticket = await getValidAccessToken(api || "")
    const response = await fetch(`${process.env.IKON_API_URL}/platform/probe/management/service-parameters?probeId=${probeId}&instructionId=${instructionId}`, {
              method: "Get",
              headers: {
                Authorization: "Bearer "+ticket,
                "Content-Type": "application/json",
              },
        })
    if(response.ok){
      const data = await response.json()
      return data;
    }
  }
  catch(err){
    console.error("Error in fetching parameters Data", err)
    return { error: true, message: err instanceof Error ? err.message : "Unknown error" };
  }
  
}
