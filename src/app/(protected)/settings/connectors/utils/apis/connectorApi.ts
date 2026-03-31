import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "./axiosInstance";
import { Software } from "../types/common";
import { ConnectorConfig } from "../types/reponse";
import { ConnectorConfigRequest } from "../types/request";

const BASE_API_URL = process.env.IKON_API_BASE_URL || "";

const getAppUrl = (repoName: string, version: string) => {
  // const encodedRepoName = encodeURIComponent(repoName);
  // const encodedVersion = encodeURIComponent(version);
  // return `${BASE_API_URL}/${encodedRepoName}/${encodedVersion}/connector`;
  return "http://localhost:8070/connector";
};

export function useGetSubscribeSoftwares() {
  return useQuery<Software[]>({
    queryKey: ["subscribeSoftwares"],
    queryFn: async () => {
      const response = await axiosInstance.get<Software[]>(
        `${BASE_API_URL}/platform/software-subscription/account`,
      );
      return response.data;
    },
  });
}

export function useGetConnectorConfigs(repoName: string, version: string) {
  const appUrl = getAppUrl(repoName, version);
  return useQuery<ConnectorConfig[]>({
    queryKey: ["connectorConfigs", repoName, version],
    queryFn: async () => {
      const response = await axiosInstance.get<ConnectorConfig[]>(
        `${appUrl}/configs`,
      );
      return response.data;
    },
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
}

export function useGetConnectorConfigById(
  id: string,
  repoName: string,
  version: string,
) {
  const appUrl = getAppUrl(repoName, version);
  return useQuery<ConnectorConfig>({
    queryKey: ["connectorConfig", repoName, version, id],
    queryFn: async () => {
      const { data } = await axiosInstance.get<ConnectorConfig>(
        `${appUrl}/configs/${id}`,
      );
      return data;
    },
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
}

export function useCreateConnectorConfig(repoName: string, version: string) {
  const appUrl = getAppUrl(repoName, version);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (request: ConnectorConfigRequest) => {
      await axiosInstance.post(`${appUrl}/configs`, request);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ["connectorConfigs", repoName, version],
      });
    },
  });
}

export function useUpdateConnectorConfig(repoName: string, version: string) {
  const appUrl = getAppUrl(repoName, version);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      request,
    }: {
      id: string;
      request: ConnectorConfigRequest;
    }) => {
      await axiosInstance.put<ConnectorConfig>(
        `${appUrl}/configs/${id}`,
        request,
      );
    },
    onSuccess: (_, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["connectorConfigs", repoName, version],
      });
      void queryClient.invalidateQueries({
        queryKey: ["connectorConfig", repoName, version, variables.id],
      });
    },
  });
}

export function useDeleteConnectorConfig(repoName: string, version: string) {
  const appUrl = getAppUrl(repoName, version);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await axiosInstance.delete(`${appUrl}/configs/${id}`);
    },
    onSuccess: (_, id) => {
      void queryClient.invalidateQueries({
        queryKey: ["connectorConfigs", repoName, version],
      });
      void queryClient.invalidateQueries({
        queryKey: ["connectorConfig", repoName, version, id],
      });
    },
  });
}
