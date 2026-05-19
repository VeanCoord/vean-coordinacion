import { site } from "./site";

export const preguntas = [
  { name: "nombre", label: "Nombre completo", type: "text", required: true },
  { name: "empresa", label: "Empresa", type: "text", required: true },
  { name: "telefono", label: "Teléfono / WhatsApp", type: "tel", required: true },
  { name: "email", label: "Correo electrónico", type: "email", required: true },

  {
    name: "servicio",
    label: "¿Qué tipo de servicio necesitas?",
    type: "select",
    required: true,
    opciones: [
      { opcion: "Selecciona una opción", valor: "" },
      { opcion: "Hotelería", valor: "Hotelería" },
      { opcion: "Centros Comerciales", valor: "Centros Comerciales" },
      { opcion: "Plantas Industriales", valor: "Plantas Industriales" },
      { opcion: "Gobierno", valor: "Gobierno" },
      { opcion: "Desarrollos Verticales", valor: "Desarrollos Verticales" },
      { opcion: "Tiendas de Autoservicio", valor: "Tiendas de Autoservicio" },
      { opcion: "Aeropuertos", valor: "Aeropuertos" },
      { opcion: "Fraccionamientos", valor: "Fraccionamientos" },
      { opcion: "Hospitales", valor: "Hospitales" },
      { opcion: "Usos Mixtos", valor: "Usos Mixtos" },
      { opcion: "BIM-REVIT", valor: "BIM-REVIT" },
      { opcion: "Mantenimiento Correctivo", valor: "Mantenimiento Correctivo" },
      { opcion: "Mantenimiento Preventivo", valor: "Mantenimiento Preventivo" },
      { opcion: "Mantenimiento Oficinas", valor: "Mantenimiento Oficinas" },
      { opcion: "Mantenimiento Locales", valor: "Mantenimiento Locales" },
    ]
  },

  {
    name: "instalaciones",
    label: "¿Qué tipo de instalaciones requiere tu proyecto?",
    type: "textarea",
    required: true
  },

  {
    name: "terminos",
    label: "Acepto los términos y condiciones",
    type: "checkbox",
    urlPoliticas: site.politicaTerminos,
    textoPolitica: "Ver términos y condiciones",
    required: true
  }
];

export const boton = [
  {
    paginaGracias: "/gracias",
    cta: "Solicitar asesoría para mi proyecto"
  }
];