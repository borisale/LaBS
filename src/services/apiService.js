const WGER_BASE_URL = "https://wger.de/api/v2";

function normalizeExercise(exercise, language) {
  const languageId = language === "en" ? 2 : Number(language);
  const translations = Array.isArray(exercise.translations)
    ? exercise.translations
    : [];
  const translation =
    translations.find((item) => item.language === languageId) ||
    translations.find((item) => item.name || item.description);

  return {
    ...exercise,
    name: exercise.name || translation?.name || "",
    description: exercise.description || translation?.description || "",
  };
}

export class ApiService {
  constructor(baseUrl = WGER_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  async getExercises({ language, limit = 20, offset = 0 } = {}) {
    const params = new URLSearchParams({
      format: "json",
      limit: String(limit),
      offset: String(offset),
    });

    if (language !== undefined && language !== null) {
      params.set("language", String(language));
    }

    const url = `${this.baseUrl}/exerciseinfo/?${params.toString()}`;

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} al consultar ${url}`);
      }

      const data = await response.json();
      return {
        ...data,
        results: data.results.map((exercise) => normalizeExercise(exercise, language)),
      };
    } catch (error) {
      console.error("Error en ApiService.getExercises:", error);
      throw error;
    }
  }

  async getExercise(id) {
      if (!id) {
        throw new Error("Se necesita un id de ejercicio");
      }

      const url = `${this.baseUrl}/exerciseinfo/${id}/?format=json`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} al consultar ${url}`);
      }

      const exercise = await response.json();
      return normalizeExercise(exercise, "en");
  }
}