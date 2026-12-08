import { apiClient } from "./client";
export const accountsApi = {
  list: async () => (await apiClient.get("/accounts/")).data,
};
