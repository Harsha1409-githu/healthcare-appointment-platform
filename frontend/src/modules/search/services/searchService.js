import api from "@/api/axios";

export const searchService = {
  async search({ query, city }) {
    const res = await api.get("/search", {
      params: {
        q: query,
        city,
      },
    });

    return res.data;
  },
};
