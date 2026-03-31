import { AuthStrategy, TransportProtocol } from "./common";

export interface PaginationConfig {
  type?: string;
  path?: string;
  limitParam?: string;
  batchSize?: number;
}

export interface AuthConfig {
  strategy?: AuthStrategy;

  // Header Configuration
  authHeaderName?: string;
  authHeaderPrefix?: string;

  // Injection Strategy
  injectLocation?: "HEADER" | "QUERY_PARAM" | "BODY";
  queryParamName?: string;

  // Encoding & Security
  encodeBase64?: boolean;
  encryptionAlgorithm?: string;

  // OAuth2 Refresh
  grantType?: string;
  tokenResponsePath?: string;
  expiryResponsePath?: string;

  // HMAC / Signature
  signatureHeaderName?: string;
  includeTimestamp?: boolean;

  // Additional headers
  additionalHeaders?: Record<string, string>;
}

export interface ConnectorFieldMapping {
  id?: string;
  config?: ConnectorConfig;
  destinationField: string;
  spelExpression?: string;
}

export interface ConnectorConfig {
  id?: string;

  isExternal?: boolean;
  transportProtocol?: TransportProtocol;

  sourceApplication: string;
  sourceModule: string;

  endpointUrl?: string;
  httpMethod?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

  dataRootPath?: string;

  paginationConfig?: PaginationConfig;

  fieldMappings?: ConnectorFieldMapping[];

  authConfig?: AuthConfig;

  createdAt?: string;
  updatedAt?: string;

  createdBy?: string;
  updatedBy?: string;
}
