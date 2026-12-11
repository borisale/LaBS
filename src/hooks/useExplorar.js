import { useEffect, useState } from "react";
import { ApiService } from "../services/apiService";

const api = new ApiService();

export function useExplorar({ language = "en", limit = 24, search = "" } = {}) {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    api
      .getExercises({ language, limit })
      .then((data) => {
        if (controller.signal.aborted) return;
        const term = search.trim().toLowerCase();
        const filtered = term
          ? data.results.filter((exercise) =>
              `${exercise.name} ${exercise.description} ${exercise.category?.name}`
                .toLowerCase()
                .includes(term),
            )
          : data.results;
        setExercises(filtered);
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setError(requestError.message || "No se pudo cargar la API");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [language, limit, search]);

  return { exercises, loading, error };
}