import { useEffect, useState } from "react";

import { useLocation } from "@/modules/location";
import { nearbyService } from "../services";

export default function useNearby(type) {
  const location = useLocation();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadNearby = async () => {
      if (!type) return;

      try {
        setLoading(true);

        const result = await nearbyService.getNearby({
          type,
          city: location.city,
        });

        setData(result);
      } catch (error) {
        console.error("Nearby load error:", error);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    loadNearby();
  }, [type, location.city]);

  return {
    data,
    loading,
    city: location.city,
  };
}
