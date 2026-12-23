import { linkHasProducts } from "@/data/taxonomy";

// מסנן מהתפריט קישורים שאין מאחוריהם מוצרים, כדי שלא ייחשפו דפים ריקים.

export function availableGroup(group, products) {
  const columns = group.columns
    .map((column) => ({ ...column, links: column.links.filter((link) => linkHasProducts(link, products)) }))
    .filter((column) => column.links.length);

  if (columns.length) return { ...group, columns };
  return { ...group, columns: [{ title: group.label, links: [{ label: `כל ${group.label}`, search: group.search }] }] };
}

export function availableSections(sections, products) {
  return sections
    .map((section) => ({ ...section, links: section.links.filter((link) => linkHasProducts(link, products)) }))
    .filter((section) => section.links.length);
}