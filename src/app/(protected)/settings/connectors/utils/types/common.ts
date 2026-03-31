export type SoftwareVisibility = "PRIVATE" | "PUBLIC" | "DEFAULT";

export interface Software {
  softwareId: string;
  softwareName: string;
  softwareVersion: string;
  softwareRepoName: string;
  softwareDescription: string;
  accountId: string;
  purchaseDate: string; // ISO date string
  softwareOwnerId: string;
  expiresOn: string | null;
  active: boolean;
  requestStatus: string | null;
  softwareVisibility: SoftwareVisibility;
}

export enum TransportProtocol {
  REST = "REST",
}

export enum AuthStrategy {
  NONE = "NONE",
  API_KEY = "API_KEY",
  BASIC = "BASIC",
  BEARER = "BEARER",
  OAUTH2 = "OAUTH2",
  HMAC = "HMAC",
}
