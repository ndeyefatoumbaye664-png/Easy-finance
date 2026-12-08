import { apiClient } from "./client";
export const transactionsApi = {
  list: async () => (await apiClient.get("/transactions/")).data,
};
