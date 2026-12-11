import z from "zod";
import { ComponentTypeEnum } from "@/schemas/blog/blog.schema";
import HeroImage from "@/assets/images/hero_component.png";
import ImageComponent from "@/assets/images/image_component.png";
import CodeComponent from "@/assets/images/code_component.png";
import NextArticleComponent from "@/assets/images/next_article_component.png";
import TimeLineComponent from "@/assets/images/time_line_component.png";
import DetailsComponent from "@/assets/images/details_component.png";
import QuoteComponent from "@/assets/images/quote_component.png";
import HeaderComponent from "@/assets/images/header-component.png";
import ImageCaptionComponent from "@/assets/images/image-caption-component.png";
import StatComponent from "@/assets/images/stats-component.png";
import QuestionComponent from "@/assets/images/questions-component.png";
import TestimonialComponent from "@/assets/images/testimonial-component.png";
import CarrouselComponent from "@/assets/images/carrousel-component.png";

export type ComponentCategory = "Layout" | "Media" | "Content" | "Navigation";

export interface ComponentDefinition {
  type: z.infer<typeof ComponentTypeEnum>;
  label: string;
  description: string;
  category: ComponentCategory;
  image: string; // URL or local path
  defaultValues: unknown;
}

export const COMPONENT_DEFINITIONS: ComponentDefinition[] = [
  {
    type: "HERO",
    label: "Hero Section",
    description: "Sección principal con título, imagen y botones de acción.",
    category: "Layout",
    image: HeroImage,
    defaultValues: {
      heroComponent: {
        title: "",
        span: { text: "", color: "blue" },
        image: "",
        description: "",
      },
    },
  },
  {
    type: "IMAGE",
    label: "Imagen",
    description:
      "Imagen con opciones de borde redondeado, circular o cuadrado.",
    category: "Media",
    image: ImageComponent,
    defaultValues: {
      imageComponent: {
        url: "",
        imageType: "ROUNDED",
      },
    },
  },
  {
    type: "CODE",
    label: "Bloque de Código",
    description: "Muestra código con resaltado de sintaxis.",
    category: "Content",
    image: CodeComponent,
    defaultValues: {
      codeComponent: {
        code: "",
        type: "TYPESCRIPT",
      },
    },
  },
  {
    type: "NEXT_ARTICLE",
    label: "Siguiente Artículo",
    description: "Tarjeta para navegar al siguiente artículo relacionado.",
    category: "Navigation",
    image: NextArticleComponent,
    defaultValues: {
      nextArticleComponent: {
        title: "",
        header: "",
        buttonText: "",
        articleUrl: "",
      },
    },
  },
  {
    type: "TIME_LINE",
    label: "Línea de Tiempo",
    description: "Lista de eventos o pasos en orden cronológico.",
    category: "Content",
    image: TimeLineComponent,
    defaultValues: {
      timeLineComponent: [
        {
          title: "Paso 1",
          icon: "LuCircle",
          description: "Descripción...",
          color: "BLUE",
          position: "RIGHT",
        },
      ],
    },
  },
  {
    type: "DETAILS",
    label: "Detalles",
    description: "Lista de detalles clave (Cliente, Industria, etc.).",
    category: "Content",
    image: DetailsComponent,
    defaultValues: {
      detailsComponent: [{ header: "Header", content: "Content" }],
    },
  },
  {
    type: "QUOTE",
    label: "Cita",
    description: "Bloque para resaltar testimonios o citas importantes.",
    category: "Content",
    image: QuoteComponent,
    defaultValues: {
      quoteComponent: {
        quoteText: "",
        userName: "",
        userPosition: "",
        userImage: "",
      },
    },
  },
  {
    type: "TEXT",
    label: "Texto Rico",
    description: "Editor de texto enriquecido (negrita, listas, etc.).",
    category: "Content",
    image: "https://placehold.co/600x400/png?text=Rich+Text", // Placeholder for now or use a generic text icon
    defaultValues: {
      textComponent: {
        content: {}, // JSON content for Tiptap
      },
    },
  },
  {
    type: "QUESTIONS",
    label: "Preguntas Frecuentes",
    description: "Bloque de preguntas y respuestas.",
    category: "Content",
    image: QuestionComponent,
    defaultValues: {
      questionsComponent: {
        subHeading: "",
        header: "",
        questions: [{ question: "", answer: "" }],
      },
    },
  },
  {
    type: "STATS",
    label: "Estadísticas",
    description: "Bloque de estadísticas o métricas clave.",
    category: "Content",
    image: StatComponent,
    defaultValues: {
      statsComponent: [
        {
          text: "",
          description: "",
          color: "blue",
          positionIcon: "LEFT",
        },
      ],
    },
  },
  {
    type: "IMAGE_CAPTION",
    label: "Galería de Imágenes",
    description: "Imágenes con títulos y descripciones cortas.",
    category: "Media",
    image: ImageCaptionComponent,
    defaultValues: {
      imageCaptionComponent: {
        header: "",
        description: "",
        subheading: "",
        images: [{ url: "", caption: "", icon: "" }],
      },
    },
  },
  {
    type: "HEADER",
    label: "Encabezado (Header)",
    description: "Barra de navegación principal con logo, botones y enlaces.",
    category: "Layout",
    image: HeaderComponent,
    defaultValues: {
      headerComponent: {
        proyectName: "",
        proyectIcon: "",
        isFixed: true,
        type: "type_one",
        buttons: [{ name: "", link: "", key: "", isExternal: false }],
        items: [{ name: "", key: "" }],
      },
    },
  },
  {
    type: "TESTIMONIALS",
    label: "Testimonios",
    description: "Sección de testimonios de usuarios o clientes.",
    category: "Content",
    image: TestimonialComponent,
    defaultValues: {
      testimonialsComponent: {
        title: "",
        subtitle: "",
        testimonials: [
          {
            starts: 5,
            description: "",
            name: "",
            position: "",
          },
        ],
      },
    },
  },
  {
    type: "CARROUSEL",
    label: "Carrusel",
    description: "Carrusel de imágenes o logos de clientes.",
    category: "Media",
    image: CarrouselComponent,
    defaultValues: {
      carrouselComponent: {
        title: "",
        subtitle: "",
        description: "",
        urls: [""],
      },
    },
  },
  {
    type: "TABLE",
    label: "Tabla de Datos",
    description: "Tabla personalizable con columnas, filas y configuraciones de formato.",
    category: "Content",
    image: "https://placehold.co/600x400/png?text=Table+Component",
    defaultValues: {
      tableComponent: {
        name: "",
        slug: "",
        columns: [
          {
            id: "col_1",
            label: "Columna 1",
            type: "text",
            visible: true,
          },
        ],
        rows: [
          {
            values: {
              col_1: "Dato de ejemplo",
            },
          },
        ],
        settings: {
          bordered: true,
          striped: true,
          hoverable: true,
          pagination: true,
          pageSize: 10,
        },
      },
    },
  },
  {
    type: "APPLE_HERO",
    label: "Apple Hero (Glass)",
    description:
      "Hero estilo Apple Design con superficie translúcida, tipografía óptica y ventana de producto.",
    category: "Layout",
    image: HeroImage,
    defaultValues: {
      appleHeroComponent: {
        badge: "v1.0 • Apple Design",
        title: "Título principal",
        highlight: "destacado",
        subtitle: "Descripción breve y directa del producto o solución.",
        variant: "glass",
        previewImage: "",
        primaryCta: { label: "Solicitar Demo", href: "/contacto", isExternal: false },
        secondaryCta: { label: "Ver Planes", href: "#planes", isExternal: false },
        metrics: [],
      },
    },
  },
  {
    type: "APPLE_BENTO_GRID",
    label: "Apple Bento Grid",
    description:
      "Cuadrícula Bento interactiva con tarjetas translúcidas y modal de detalle.",
    category: "Content",
    image: StatComponent,
    defaultValues: {
      appleBentoGridComponent: {
        eyebrow: "Módulos",
        title: "Arquitectura Modular",
        subtitle: "Haz clic en cualquier tarjeta para ver su detalle.",
        variant: "bento",
        items: [
          {
            id: "item-1",
            badge: "Core",
            title: "Módulo Principal",
            description: "Descripción del módulo.",
            icon: "pos",
            span: 2,
            tone: "glass",
            highlights: ["Tiempo real", "Impresión silenciosa"],
          },
        ],
      },
    },
  },
  {
    type: "APPLE_SHOWCASE_DOCK",
    label: "Apple Showcase Dock",
    description:
      "Galería de pantallas con selector Dock translúcido animado con springs.",
    category: "Media",
    image: CarrouselComponent,
    defaultValues: {
      appleShowcaseDockComponent: {
        eyebrow: "Interfaz",
        title: "Explora cada pantalla",
        subtitle: "Navega por las vistas desde el dock interactivo.",
        variant: "light",
        items: [
          {
            id: "screen-1",
            label: "Dashboard",
            badge: "Tiempo Real",
            title: "Panel Principal",
            description: "Métricas clave en tiempo real.",
            imageUrl: "",
          },
        ],
      },
    },
  },
  {
    type: "APPLE_PRICING",
    label: "Apple Pricing (Tiers)",
    description:
      "Tarjetas de planes con selector Cloud / Local y banner de add-ons.",
    category: "Content",
    image: DetailsComponent,
    defaultValues: {
      applePricingComponent: {
        eyebrow: "Planes y Tiers",
        title: "Elige cómo desplegar",
        subtitle: "Modo Cloud mensual o Local On-Premise.",
        variant: "cloud_local",
        tiers: [
          {
            id: "basic",
            name: "Básico",
            tagline: "Para negocios de un solo local.",
            monthlyPrice: "89",
            localPrice: "990",
            currency: "S/",
            periodLabel: "/ mes",
            localPeriodLabel: "/ año",
            limits: ["1 empresa", "1 sucursal"],
            features: ["POS rápido", "Facturación SUNAT"],
            ctaLabel: "Empezar",
            ctaHref: "/contacto",
          },
        ],
      },
    },
  },
];
