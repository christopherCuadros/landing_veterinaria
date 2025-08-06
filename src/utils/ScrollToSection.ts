/**
 * Funcion 
 * @param sectionId Nombre del id de la seccion
 * @returns ubicacion de la sección
 */
export const scrollToSectionWithHeaderOffset = (sectionId: string) => {
  const target = document.getElementById(sectionId);
  const header = document.querySelector("header");

  if (!target || !header) return;

  const headerHeight = header.offsetHeight;
  const targetPosition = target.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = targetPosition - headerHeight;

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth",
  });
};