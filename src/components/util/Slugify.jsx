export const generateSlug = (title) => {
  return title
    .normalize("NFD")                    // transforme les caractères accentués (é => e + ´)
    .replace(/[\u0300-\u036f]/g, "")     // supprime les marques diacritiques
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
};
