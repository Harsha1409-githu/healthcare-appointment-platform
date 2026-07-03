import api from "@/api/axios";

export const nearbyService = {
  async getNearby({ type, city }) {
    const res = await api.get("/nearby", {
      params: { type, city },
    });

    return res.data || [];
  },
};
