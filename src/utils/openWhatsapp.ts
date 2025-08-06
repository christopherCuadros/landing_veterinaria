/**
 * Función para contactarse por whatsapp
 * @param message Mensaje
 */
export const openWhatsApp = (message: string) => {
    const phoneNumber = import.meta.env.VITE_PHONE_CONTACT || ""
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(url, "_blank");
};
