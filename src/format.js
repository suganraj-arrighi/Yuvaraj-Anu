// Always India time, whatever timezone the guest is in
const fmt = (d, o) => new Date(d).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", ...o });
export const weekday = d => fmt(d, { weekday: "long" });
export const dayNumber = d => fmt(d, { day: "numeric" });
export const shortDate = d => fmt(d, { day: "numeric", month: "short" });
export const monthYear = d => `${fmt(d, { month: "long" })} ${fmt(d, { year: "numeric" })}`;
export const fullDate = d => `${weekday(d)} · ${dayNumber(d)} ${monthYear(d)}`;
const time = d => fmt(d, { hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase();
export const timeRange = (from, to) => to ? `${time(from)} – ${time(to)}` : `${time(from)} onwards`;
export const mapLink = place => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place);
