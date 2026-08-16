

export const slugify = (title) => {
  let res = title.toLowerCase();
  res = res.replace(/['''`]/g, " ");
  // NFD pour décomposer les accents puis on les supprime
  res = res.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  res = res.replace(/[^a-z0-9\s]/g, "");
  res = res.trim().replace(/\s+/g, "-");
  return res;
};

export const truncate = (str, max) => {
  if (str.length <= max) return str;
  let coupe = str.slice(0, max);
  const idx = coupe.lastIndexOf(" ");
  if (idx > 0) coupe = coupe.slice(0, idx);
  return coupe + "...";
};

export const countWords = (str) => {
  return str.trim().split(/\s+/).filter((m) => m.length > 0).length;
};

// NB : remplacer & en premier sinon on échappe nos propres entités
export const escapeHTML = (str) => {
  let s = str;
  s = s.replace(/&/g, "&amp;");
  s = s.replace(/</g, "&lt;");
  s = s.replace(/>/g, "&gt;");
  s = s.replace(/"/g, "&quot;");
  s = s.replace(/'/g, "&#39;");
  return s;
};