import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RutinaDetail from "../components/RutinaDetail";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { ApiService } from "../services/apiService";

const api = new ApiService();

export default function RutinaDetailPage() {
  const { id } = useParams();
  const [exercise, setExercise] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useLocalStorage("api-fitness-routine", []);

  useEffect(() => {
    setLoading(true);
    setError("");

    api
      .getExercise(id)
      .then(setExercise)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <main className="routine-page status-message">Cargando ejercicio...</main>;
  }

  if (error) {
    return (
      <main className="routine-page status-message status-message--error">
        {error}
      </main>
    );
  }

  const exerciseId = Number(id);
  const isSaved = saved.some((item) => item.id === exerciseId);

  function toggleSaved() {
    setSaved((current) =>
      isSaved
        ? current.filter((item) => item.id !== exerciseId)
        : [...current, exercise],
    );
  }

  return (
    <RutinaDetail
      exercise={exercise}
      isSaved={isSaved}
      onToggleSaved={toggleSaved}
    />
  );
}