// Datos de contacto y SEO de Yevo. Un solo lugar para cambiarlos.
// Los valores marcados con TODO son PLACEHOLDERS: reemplazar antes de publicar.

export const site = {
  name: "Yevo",
  // TODO: dominio final, con https, sin barra al final
  url: "https://www.ejemplo.com",
  title: "Yevo | Próximamente en Ciudad Acuña",
  description:
    "Yevo es la app para pedir a los negocios locales de Ciudad Acuña. Próximamente. Tu antojo, ya va.",
  // TODO: número de WhatsApp con 52 y sin espacios, por ejemplo 5216861234567
  whatsapp: "5200000000000",
  whatsappMessages: {
    contact: "Hola, quiero saber más sobre Yevo.",
    waitlist: "Hola, quiero que me avisen cuando Yevo abra en Ciudad Acuña.",
    business: "Hola, quiero sumar mi negocio a Yevo.",
  },
  // TODO: URLs completas de tus redes
  instagram: "https://www.instagram.com/PLACEHOLDER",
  facebook: "https://www.facebook.com/PLACEHOLDER",
  // TODO: correo de contacto
  email: "correo@ejemplo.com",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
