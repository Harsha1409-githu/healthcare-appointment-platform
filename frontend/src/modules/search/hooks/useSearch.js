import { useEffect, useState } from "react";

import { useLocation } from "@/modules/location";
import { searchService } from "../services/searchService";

export default function useSearch(query) {
  const location = useLocation();

  const [results, setResults] = useState({
    doctors: [],
    hospitals: [],
    labs: [],
    medicines: [],
    symptoms: [],
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!query.trim()) {
        setResults({
          doctors: [],
          hospitals: [],
          labs: [],
          medicines: [],
          symptoms: [],
        });
        return;
      }

      try {
        setLoading(true);
        const data = await searchService.search({
          query,
          city: location.city,
        });

        setResults(data);
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [query, location.city]);

  return { results, loading };
}
