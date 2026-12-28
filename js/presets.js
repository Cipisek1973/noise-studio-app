// Built-in presets synced with updated NoiseStudio WPF PresetService.cs + localStorage persistence
window.NoiseStudioPresets = (() => {
  const STORAGE_KEY = "noise_studio_custom_presets_v2";

  const BUILT_IN_PRESETS = [
    {
      name: "Hills",
      isBuiltIn: true,
      parameters: {
        algorithm: "Perlin",
        seed: 130,
        scale: 3.8,
        octaves: 5,
        persistence: 0.45,
        lacunarity: 2.0,
        waterLevel: 0.24,
        sandLevel: 0.28,
        grassLevel: 0.81,
        rockLevel: 0.90
      }
    },
    {
      name: "Alpine Peaks",
      isBuiltIn: true,
      parameters: {
        algorithm: "Simplex",
        seed: 4096,
        scale: 4.0,
        octaves: 7,
        persistence: 0.50,
        lacunarity: 2.2,
        waterLevel: 0.16,
        sandLevel: 0.21,
        grassLevel: 0.42,
        rockLevel: 0.68
      }
    },
    {
      name: "Desert Dunes",
      isBuiltIn: true,
      parameters: {
        algorithm: "Value",
        seed: 7721,
        scale: 6.0,
        octaves: 4,
        persistence: 0.50,
        lacunarity: 2.0,
        waterLevel: 0.0,
        sandLevel: 0.80,
        grassLevel: 0.89,
        rockLevel: 0.98
      }
    },
    {
      name: "Small Islands",
      isBuiltIn: true,
      parameters: {
        algorithm: "Worley",
        seed: 9001,
        scale: 6.5,
        octaves: 3,
        persistence: 0.45,
        lacunarity: 2.0,
        waterLevel: 0.55,
        sandLevel: 0.59,
        grassLevel: 0.76,
        rockLevel: 0.86
      }
    }
  ];

  function loadAll() {
    const list = BUILT_IN_PRESETS.map((p) => ({
      name: p.name,
      isBuiltIn: true,
      parameters: { ...p.parameters }
    }));

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          for (const p of parsed) {
            if (p && typeof p.name === "string" && p.parameters) {
              list.push({
                name: p.name,
                isBuiltIn: false,
                parameters: { ...p.parameters }
              });
            }
          }
        }
      }
    } catch {
      // Ignore malformed storage and keep built-in presets intact
    }

    return list;
  }

  function saveCustom(allPresets) {
    try {
      const customOnly = allPresets
        .filter((p) => !p.isBuiltIn)
        .map((p) => ({ name: p.name, parameters: { ...p.parameters } }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customOnly));
    } catch {
      // Ignore storage quota errors
    }
  }

  return { loadAll, saveCustom };
})();
