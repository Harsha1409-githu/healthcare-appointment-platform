import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import toast from "react-hot-toast";

export const LocationContext = createContext(null);

const DEFAULT_LOCATION = {
  city: "Chennai",
  area: "",
  latitude: null,
  longitude: null,
  permission: "unknown",
};

export default function LocationProvider({ children }) {
  const savedLocation = JSON.parse(
    localStorage.getItem("trydocLocation") || "null"
  );

  const [location, setLocation] = useState(savedLocation || DEFAULT_LOCATION);
  const [loading, setLoading] = useState(false);

  const saveLocation = useCallback((nextLocation) => {
    const updated = {
      ...DEFAULT_LOCATION,
      ...nextLocation,
    };

    setLocation(updated);
    localStorage.setItem("trydocLocation", JSON.stringify(updated));
    localStorage.setItem("selectedCity", updated.city || "Chennai");
  }, []);

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      toast.error("Location is not supported on this device");
      saveLocation({ ...location, permission: "unsupported" });
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        let city = location.city || "Chennai";
        let area = "";

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );

          const data = await res.json();

          area =
            data.address?.suburb ||
            data.address?.neighbourhood ||
            data.address?.road ||
            data.address?.quarter ||
            "";

          city =
            data.address?.city ||
            data.address?.town ||
            data.address?.village ||
            data.address?.county ||
            city;
        } catch (error) {
          console.error("Reverse geocode failed:", error);
        }

        saveLocation({
          ...location,
          city,
          area,
          latitude,
          longitude,
          permission: "granted",
        });

        toast.success("Location detected");
        setLoading(false);
      },
      () => {
        saveLocation({ ...location, permission: "denied" });
        toast.error("Location permission denied");
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }, [location, saveLocation]);

  const setCity = useCallback(
    (city) => {
      saveLocation({ ...location, city, area: "" });
    },
    [location, saveLocation]
  );

  useEffect(() => {
    const city = localStorage.getItem("selectedCity");

    if (city && city !== location.city) {
      saveLocation({ ...location, city });
    }
  }, []);

  const value = useMemo(
    () => ({
      ...location,
      loading,
      setCity,
      saveLocation,
      detectLocation,
      hasCoordinates: Boolean(location.latitude && location.longitude),
    }),
    [location, loading, setCity, saveLocation, detectLocation]
  );

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
}