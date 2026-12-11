const WGER_BASE_URL = "https://wger.de/api/v2";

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
      return data; // { count, next, previous, results }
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

      return response.json();
  }
}