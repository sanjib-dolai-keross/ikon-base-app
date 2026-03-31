import { AuthStrategy, TransportProtocol } from "./common";

export interface ConnectorConfigRequest {
  sourceApplication: string;
  sourceModule: string;
  endpointUrl: string;

  httpMethod?: string;
  isExternal?: boolean;
  transportProtocol?: TransportProtocol;

  dataRootPath?: string;

  paginationConfig?: PaginationConfigRequest;
  authConfig?: AuthConfigRequest;

  fieldMappings?: ConnectorFieldMappingRequest[];
}

export interface PaginationConfigRequest {
  type?: string;
  path?: string;
  limitParam?: string;
  batchSize?: number;
}

export interface AuthConfigRequest {
  strategy: AuthStrategy;

  authHeaderName?: string;
  authHeaderPrefix?: string;
  injectLocation?: "HEADER" | "QUERY_PARAM" | "BODY";

  queryParamName?: string;

  encodeBase64?: boolean;
  encryptionAlgorithm?: string;

  grantType?: string;
  tokenResponsePath?: string;
  expiryResponsePath?: string;

  signatureHeaderName?: string;
  includeTimestamp?: boolean;

  additionalHeaders?: Record<string, string>;
}

export interface ConnectorFieldMappingRequest {
  destinationField: string;
  spelExpression?: string;
}
