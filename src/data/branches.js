export const BRANCHES = [
  {
    id: "tel-aviv",
    name: "ARTA תל אביב",
    area: "שדרות רוטשילד",
    address: "רוטשילד 42, תל אביב-יפו",
    hours: "א׳–ה׳ 10:00–19:00 · ו׳ 09:00–14:00",
    accessibility: "כניסה נגישה ללא מדרגות, מעלית לחנות, שירותים נגישים וחניית נכים ברחוב",
    phoneLabel: "03-555-0142",
    phone: "+97235550142",
    whatsapp: "972535550142",
    lat: 32.0629,
    lng: 34.7706,
  },
  {
    id: "rishon",
    name: "ARTA ראשון לציון",
    area: "מרכז העיר",
    address: "הרצל 88, ראשון לציון",
    hours: "א׳–ה׳ 09:30–19:30 · ו׳ 09:00–13:30",
    accessibility: "כניסה נגישה מהחניון, ריצוף מוביל עד הדלת, שירותים נגישים וחניית נכים צמודה",
    phoneLabel: "03-555-0188",
    phone: "+97235550188",
    whatsapp: "972535550188",
    lat: 31.9642,
    lng: 34.8041,
  },
];

export function mapsUrl(branch) {
  return `https://www.google.com/maps/search/?api=1&query=${branch.lat},${branch.lng}`;
}

export function wazeUrl(branch) {
  return `https://waze.com/ul?ll=${branch.lat},${branch.lng}&navigate=yes&zoom=17`;
}

export function whatsappUrl(branch, text) {
  return `https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(text)}`;
}