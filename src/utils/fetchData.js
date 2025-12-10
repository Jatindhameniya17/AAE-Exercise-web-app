const HOST = "exercisedb-api-v1-dataset1.p.rapidapi.com";
const BASE = `https://${HOST}/api/v1`;
const KEY = process.env.REACT_APP_RAPIDAPI_KEY;

const headers = {
  "x-rapidapi-host": HOST,
  "x-rapidapi-key": KEY,
};

// Strong in-memory cache
const CACHE = new Map();

// Retry delay function
const wait = (ms) => new Promise((res) => setTimeout(res, ms));

// Universal request with caching + retry
const request = async (path, params = {}) => {
  const url = new URL(BASE + path);

  Object.entries(params).forEach(([k, v]) => {
    if (v) url.searchParams.append(k, v);
  });

  const finalUrl = url.toString();

  // Return cached response
  if (CACHE.has(finalUrl)) {
    return CACHE.get(finalUrl);
  }

  let attempts = 0;
  const maxAttempts = 5;

  while (attempts < maxAttempts) {
    try {
      const res = await fetch(finalUrl, { headers });

      if (res.status === 429) {
        attempts++;
        console.warn(`Rate limit hit → retrying in ${attempts} sec...`);
        await wait(attempts * 1000);
        continue;
      }

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${await res.text()}`);
      }

      const json = await res.json();
      CACHE.set(finalUrl, json);
      return json;

    } catch (err) {
      attempts++;
      console.warn("Retry", attempts, "→", err.message);
      await wait(attempts * 500);
    }
  }

  throw new Error("API failed after retries");
};

// Normalize for UI convenience
const normalize = (raw) => ({
  id: raw.exerciseId,
  name: raw.name,
  bodyPart: raw.bodyParts?.[0] || "",
  equipment: raw.equipments?.[0] || "",
  target: raw.targetMuscles?.[0] || "",
  gifUrl: raw.imageUrl,
  videoUrl: raw.videoUrl,
  overview: raw.overview || "",
  instructions: raw.instructions || [],
  variations: raw.variations || [],
  exerciseTips: raw.exerciseTips || [],
  relatedExerciseIds: raw.relatedExerciseIds || [],
  raw,
});

// API exports

export const getAllExercises = async () => {
  const res = await request("/exercises");
  return Array.isArray(res.data) ? res.data.map(normalize) : [];
};

export const searchExercises = async (query) => {
  if (!query) return [];
  const res = await request("/exercises", { name: query });
  return Array.isArray(res.data) ? res.data.map(normalize) : [];
};

export const filterByBodyPart = async (bp) => {
  const res = await request("/exercises/bodyparts", { bodyParts: bp });
  return Array.isArray(res.data) ? res.data.map(normalize) : [];
};

export const getExerciseDetail = async (id) => {
  const res = await request(`/exercises/${id}`);
  return normalize(res.data);
};

export const getBodyParts = async () => {
  const res = await request("/bodyparts");
  return Array.isArray(res.data) ? res.data : [];
};

export const getRelatedExercises = async (ids) => {
  if (!Array.isArray(ids)) return [];

  const list = await Promise.all(
    ids.map(async (id) => {
      try {
        const detail = await getExerciseDetail(id);
        return detail;
      } catch {
        return null;
      }
    })
  );

  return list.filter(Boolean);
};
