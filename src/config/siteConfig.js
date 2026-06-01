// src/config/siteConfig.js
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ConstructionIcon from '@mui/icons-material/Construction';

export const siteConfig = {
  brand: {
    name: "Ferretería Bamba",
    shortName: "FerreBamba",
    highlightName: "Ferretería",
    logo: "/LogoFerreBamba.jpg",
    colors: {
      primary: "#11007A",    
      primaryHover: "#1C0D99",
      secondary: "#E3000F",  
      background: "#FFFFFF", 
    }
  },

  contact: {
    phone: "5493515146748",
    phoneDisplay: "+54 9 351 514-6748",
    address: "Río Bamba 124 | B° Quebrada De Las Rosas, Córdoba",
    mapUrl: "https://maps.app.goo.gl/KVqfLe1i335vFTTc8",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4359.143259339456!2d-64.25779322341536!3d-31.394303895185992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94329f1a10ecd5c7%3A0xaa8d7713be496c77!2sFERRETERIA%20BAMBA!5e1!3m2!1ses-419!2sar!4v1780318008478!5m2!1ses-419!2sar",
    social: {
      instagram: "https://www.instagram.com/ferrebamba/"
    }
  },

  navLinks: [
    { text: 'Inicio', href: '#' },
    { text: 'Categorías', href: '#servicios' },
    { text: 'Beneficios', href: '#beneficios' },
    { text: 'Presupuestos', href: '#turnos' },
  ],

  hero: {
    backgroundImage: "/HeroBackground.jpg", 
    title: "Todo para tu obra \ny tu hogar",
    subtitle: "Materiales de corralón, ferretería general y el mejor asesoramiento.",
    description: "Presupuestos rápidos, venta fraccionada y envíos directos a tu obra con vehículos propios. No des más vueltas.",
    bullets: [
      "✔️ Presupuestos sin cargo",
      "✔️ Envíos propios a obra",
      "✔️ Venta fraccionada"
    ],
    ctaText: "Pedir Presupuesto",
    ctaLink: "/#turnos"
  },

  // Sección súper corta para enganchar rápido
  // 5. SECCIÓN DE PROBLEMA (Estructura restaurada para evitar el error)
  problemSection: {
    title: "Agilizamos tu trabajo",
    subtitle: "¿Cansado de dar vueltas?",
    quotes: [
      "El flete tarda una eternidad.",
      "Comprás de más porque no fraccionan.",
      "No encontrás buen asesoramiento."
    ],
    solution: {
      headline: "Tenemos otra forma de trabajar.",
      highlight: "Te damos soluciones, no problemas.",
      description: "Sabemos que en la obra el tiempo vale oro. Por eso te armamos el pedido rápido, fraccionamos lo que necesites para que no gastes de más y te lo llevamos a la puerta.",
      buttonText: "Pedir presupuesto",
      videoUrl: "https://www.instagram.com/p/DRDbx45EqCM/embed" // Si está vacío, el componente debería ocultar el video
    }
  },

  whyChooseUs: {
    title: "Soluciones rápidas,",
    titleHighlight: "cero complicaciones",
    items: [
      {
        title: 'Envíos a obra',
        description: 'Vehículos propios para llegar a tiempo.',
        icon: LocalShippingIcon,
        usePrimaryColor: true 
      },
      {
        title: 'Venta fraccionada',
        description: 'Llevate justo lo que usás. Ni más, ni menos.',
        icon: ConstructionIcon,
        usePrimaryColor: false
      },
      {
        title: 'Asesoramiento',
        description: 'Te explicamos cómo usar cada producto.',
        icon: SupportAgentIcon,
        usePrimaryColor: true
      },
      {
        title: 'Stock permanente',
        description: 'Trabajamos con las mejores marcas.',
        icon: CheckCircleIcon,
        usePrimaryColor: false
      }
    ]
  },

  // Se eliminó 'philosophy' y 'staff' por ser irrelevantes para conversión rápida.

  services: {
    title: "Nuestras",
    titleHighlight: "Categorías",
    description: "Todo lo que buscás, organizado para que lo encuentres fácil.",
    items: [
      {
        title: 'Ferretería General',
        description: 'Tornillería, fijaciones, cerraduras y herramientas de mano.',
        image: '/Cards/Ferreteria.jpg'
      },
      {
        title: 'Corralón',
        description: 'Cemento, arena, hierro y ladrillos. Venta fraccionada y por mayor.',
        image: '/Cards/Corralon.jpg'
      },
      {
        title: 'Electricidad',
        description: 'Cables, térmicas, caños y accesorios normalizados.',
        image: '/Cards/Electricidad.jpg'
      },
      {
        title: 'Plomería y Gas',
        description: 'Termofusión, desagües y repuestos sanitarios.',
        image: '/Cards/Plomeria.jpg'
      },
      {
        title: 'Pinturería',
        description: 'Látex, sintéticos, impermeabilizantes y accesorios.',
        image: '/Cards/Pintureria.jpg'
      },
      {
        title: 'Máquinas Eléctricas',
        description: 'Taladros, amoladoras y herramientas para uso profesional.',
        image: '/Cards/Herramientas.jpg'
      }
    ]
  },

  appointment: {
    tagline: "Cotizá rápido",
    title: "Pasamos tu presupuesto",
    description: "Dejanos tu lista de materiales y te respondemos por WhatsApp con los precios y disponibilidad.",
    formFields: {
      name: "Tu Nombre o Empresa",
      phone: "Teléfono / WhatsApp",
      service: "Categoría principal",
      message: "Detallá los materiales que necesitás",
      submitText: "Enviar lista por WhatsApp"
    },
    mapButtonText: "Cómo llegar al local"
  },

  footer: {
    description: "Tu ferretería de confianza en B° Quebrada De Las Rosas.\n Todo para el hogar y la obra.",
    sections: {
      navigationTitle: "Navegación",
      treatmentsTitle: "Categorías",
      contactTitle: "Contacto"
    },
    treatments: [ 
      "Materiales de Corralón",
      "Electricidad",
      "Plomería y Gas",
      "Herramientas"
    ],
    copy: `© ${new Date().getFullYear()} Ferretería Bamba - Todos los derechos reservados.`,
    links: [
      { text: "Política de Privacidad", href: "#" },
      { text: "Términos de Uso", href: "#" }
    ]

  },

  serviceOptions: [
    'Presupuesto General de Obra',
    'Ferretería',
    'Corralón',
    'Electricidad',
    'Plomería',
    'Pinturería',
    'Otro'
  ],

  getWhatsAppMessage: (name, phone, service, message) => {
    return encodeURIComponent(
      `Hola FerreBamba. Quería pedirles un presupuesto.\n\n` +
      `👤 Nombre: ${name}\n` +
      `🛠️ Rubro: ${service}\n\n` +
      `*Lista de materiales:*\n${message}`
    );
  }
};