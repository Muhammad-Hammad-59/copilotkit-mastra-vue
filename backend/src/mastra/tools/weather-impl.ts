// ADDED: the Tool Call Rendering page's weatherTool calls getWeatherImpl(location) ("the seeded
// getWeatherImpl(location) values are used") but never shows it. A deterministic stand-in seeded by the name.
export function getWeatherImpl(location: string) {
  const seed = [...location].reduce((n, c) => n + c.charCodeAt(0), 0);
  const conditions = ["Sunny", "Partly cloudy", "Cloudy", "Light rain", "Clear"][seed % 5];
  return {
    location,
    temperature: 55 + (seed % 30),
    conditions,
    humidity: 40 + (seed % 45),
    wind_speed: 3 + (seed % 15),
  };
}
