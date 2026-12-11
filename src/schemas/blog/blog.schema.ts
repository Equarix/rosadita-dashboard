import z from "zod";

// Enums
export const ColorTypeEnum = z.enum([
  "red",
  "blue",
  "green",
  "yellow",
  "purple",
]);
export const ImageTypeEnum = z.enum(["ROUNDED", "CIRCLE", "SQUARE"]);
export const ComponentTypeEnum = z.enum([
  "HERO",
  "IMAGE",
  "CODE",
  "NEXT_ARTICLE",
  "TIME_LINE",
  "DETAILS",
  "QUOTE",
  "TEXT",
  "IMAGE_CAPTION",
  "QUESTIONS",
  "STATS",
  "HEADER",
  "TESTIMONIALS",
  "CARROUSEL",
  "TABLE",
  "APPLE_HERO",
  "APPLE_BENTO_GRID",
  "APPLE_SHOWCASE_DOCK",
  "APPLE_PRICING",
  "UNKNOWN",
]);

export const ColumnTypeEnum = z.enum([
  "text",
  "number",
  "currency",
  "date",
  "boolean",
  "image",
  "link",
]);

export const TableColumnSchema = z.object({
  id: z.string().min(1, "El ID es requerido"),
  label: z.string().min(1, "La etiqueta es requerida"),
  type: ColumnTypeEnum,
  visible: z.boolean().optional(),
  autoWidth: z.boolean().default(true).optional(),
});

export const TableRowSchema = z.object({
  values: z.record(z.string(), z.unknown()),
});

export const TableSettingsSchema = z.object({
  bordered: z.boolean().optional(),
  striped: z.boolean().optional(),
  hoverable: z.boolean().optional(),
  pagination: z.boolean().optional(),
  pageSize: z.number().optional(),
});

export const TableComponentSchema = z.object({
  name: z.string().min(1, "Nombre requerido"),
  description: z.string().optional(),
  columns: z.array(TableColumnSchema),
  rows: z.array(TableRowSchema),
  settings: TableSettingsSchema.optional(),
});
export const LanguageTypeEnum = z.enum([
  "TYPESCRIPT",
  "PYTHON",
  "JAVA",
  "CSHARP",
  "REACT",
  "HTML",
  "SQL",
]);

export const TypeHeaderEnum = z.enum(["type_one", "type_two", "apple_glass"]);

// Sub-component Schemas
const SpanSchema = z.object({
  text: z.string().min(1, "Texto requerido"),
  color: ColorTypeEnum,
});

const HeroComponentSchema = z.object({
  title: z.string().min(1, "Título requerido"),
  span: SpanSchema,
  image: z.string().url("URL de imagen inválida"),
  buttonLive: z.string().optional().or(z.literal("")),
  buttonDemo: z.string().optional().or(z.literal("")),
  description: z.string().min(1, "Descripción requerida"),
});

const ImageComponentSchema = z.object({
  url: z.string().url("URL de imagen inválida"),
  imageType: ImageTypeEnum,
});

const CodeComponentSchema = z.object({
  code: z.string().min(1, "Código requerido"),
  type: LanguageTypeEnum,
});

const NextArticleComponentSchema = z.object({
  title: z.string().min(1, "Título requerido"),
  header: z.string().min(1, "Encabezado requerido"),
  buttonText: z.string().min(1, "Texto del botón requerido"),
  articleUrl: z.string().min(1, "URL del artículo requerida"),
});

const TimeLineItemSchema = z.object({
  icon: z.string().min(1, "Icono requerido"),
  color: z.enum(["RED", "BLUE", "GREEN", "PURPLE", "YELLOW"]).or(z.string()), // Ajustado para flexibilidad o usar ColorTypeEnum si coincide
  title: z.string().min(1, "Título requerido"),
  description: z.string().min(1, "Descripción requerida"),
  position: z.enum(["LEFT", "RIGHT"]),
});

const DetailsItemSchema = z.object({
  header: z.string().min(1, "Encabezado requerido"),
  content: z.string().min(1, "Contenido requerido"),
});

const QuoteComponentSchema = z.object({
  quoteText: z.string().min(1, "Cita requerida"),
  userImage: z.string().url("URL de imagen inválida"),
  userName: z.string().min(1, "Nombre requerido"),
  userPosition: z.string().min(1, "Cargo requerido"),
});

const TextComponentSchema = z.object({
  content: z.record(z.string(), z.any()).or(z.string()), // Acepta JSON (Tiptap output)
});

const ImageCaption = z.object({
  url: z.string().url("URL de imagen inválida"),
  caption: z.string().min(1, "Caption requerido"),
  icon: z.string().min(1, "Icono requerido"),
});

const ImageCaptionComponent = z.object({
  header: z.string().min(1, "Header requerido"),
  description: z.string().min(1, "Descripción requerida"),
  subheading: z.string().min(1, "Subheader requerido"),
  images: z.array(ImageCaption).min(1, "Se requiere al menos una imagen"),
});

const QuestionComponentSchema = z.object({
  question: z.string().min(1, "Pregunta requerida"),
  answer: z.string().min(1, "Respuesta requerida"),
});

const QuestionsComponentSchema = z.object({
  subHeading: z.string().optional(),
  header: z.string().optional(),
  questions: z
    .array(QuestionComponentSchema)
    .min(1, "Al menos una pregunta es requerida"),
});

const StatsComponentSchema = z.object({
  text: z.string().min(1, "Texto requerido"),
  description: z.string().min(1, "Descripción requerida"),
  color: ColorTypeEnum,
  icon: z.string().min(1, "Icono requerido").optional(),
  positionIcon: z
    .enum(["LEFT", "RIGHT", "TOP", "BOTTOM"])
    .or(z.string())
    .optional(),
});

const TestimonialItemSchema = z.object({
  starts: z.coerce.number().min(1).max(5),
  description: z.string().min(1, "Descripción requerida"),
  name: z.string().min(1, "Nombre requerido"),
  position: z.string().min(1, "Cargo requerido"),
});

const TestimonialsComponentSchema = z.object({
  title: z.string().min(1, "Título requerido"),
  subtitle: z.string().min(1, "Subtítulo requerido"),
  testimonials: z
    .array(TestimonialItemSchema)
    .min(1, "Al menos un testimonio requerido"),
});

const CarrouselComponentSchema = z.object({
  title: z.string().min(1, "Título requerido"),
  subtitle: z.string().min(1, "Subtítulo requerido"),
  description: z.string().min(1, "Descripción requerida"),
  urls: z.array(z.string().url("URL de imagen inválida")).min(1, "Al menos una URL requerida"),
});

const HeaderButtonComponentSchema = z
  .object({
    name: z.string().min(1, "Nombre requerido"),
    link: z.string().optional().or(z.literal("")),
    key: z.string().optional(),
    isExternal: z.boolean(),
  })
  .superRefine((val, ctx) => {
    if (val.isExternal && val.link && val.link.trim() !== "") {
      const isUrl = z.string().url().safeParse(val.link).success;
      if (!isUrl) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "URL inválida para enlace externo",
          path: ["link"],
        });
      }
    }
  });

const HeaderItemComponentSchema = z.object({
  name: z.string().min(1, "Nombre requerido"),
  key: z.string().min(1, "Key requerida"),
});

const HeaderComponentSchema = z.object({
  proyectName: z.string().min(1, "Nombre de proyecto requerido"),
  proyectIcon: z.string().url("URL de icono inválida"),
  isFixed: z.boolean(),
  type: TypeHeaderEnum.default("type_one"),
  buttons: z.array(HeaderButtonComponentSchema).optional(),
  items: z
    .array(HeaderItemComponentSchema)
    .min(1, "Al menos un item requerido"),
});

const BaseComponentSchema = z.object({
  type: ComponentTypeEnum,
  key: z.string().optional(),
  heroComponent: HeroComponentSchema.optional(),
  imageComponent: ImageComponentSchema.optional(),
  codeComponent: CodeComponentSchema.optional(),
  nextArticleComponent: NextArticleComponentSchema.optional(),
  timeLineComponent: z.array(TimeLineItemSchema).optional(),
  detailsComponent: z.array(DetailsItemSchema).optional(),
  quoteComponent: QuoteComponentSchema.optional(),
  textComponent: TextComponentSchema.optional(),
  imageCaptionComponent: ImageCaptionComponent.optional(),
  questionsComponent: QuestionsComponentSchema.optional(),
  statsComponent: z.array(StatsComponentSchema).optional(),
  headerComponent: HeaderComponentSchema.optional(),
  testimonialsComponent: TestimonialsComponentSchema.optional(),
  carrouselComponent: CarrouselComponentSchema.optional(),
  tableComponent: TableComponentSchema.optional(),
  appleHeroComponent: z.record(z.string(), z.any()).optional(),
  appleBentoGridComponent: z.record(z.string(), z.any()).optional(),
  appleShowcaseDockComponent: z.record(z.string(), z.any()).optional(),
  applePricingComponent: z.record(z.string(), z.any()).optional(),
});

const typeToKeyMap: Record<string, string> = {
  HERO: "heroComponent",
  IMAGE: "imageComponent",
  CODE: "codeComponent",
  NEXT_ARTICLE: "nextArticleComponent",
  TIME_LINE: "timeLineComponent",
  DETAILS: "detailsComponent",
  QUOTE: "quoteComponent",
  TEXT: "textComponent",
  IMAGE_CAPTION: "imageCaptionComponent",
  QUESTIONS: "questionsComponent",
  STATS: "statsComponent",
  HEADER: "headerComponent",
  TESTIMONIALS: "testimonialsComponent",
  CARROUSEL: "carrouselComponent",
  TABLE: "tableComponent",
  APPLE_HERO: "appleHeroComponent",
  APPLE_BENTO_GRID: "appleBentoGridComponent",
  APPLE_SHOWCASE_DOCK: "appleShowcaseDockComponent",
  APPLE_PRICING: "applePricingComponent",
};

export const ComponentSchema = z.preprocess((val: any) => {
  if (!val || typeof val !== "object") return val;
  const clean: any = { type: val.type, key: val.key };
  const compKey = typeToKeyMap[val.type];
  if (compKey && val[compKey] !== undefined) {
    clean[compKey] = val[compKey];
  }
  return clean;
}, BaseComponentSchema);

export const BlogSchema = z.object({
  blogName: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  blogKey: z.string().min(1, "La clave del blog es requerida"),
  description: z
    .string()
    .min(10, "La descripción debe tener al menos 10 caracteres"),
  timeline: z.string().min(1, "El tiempo de lectura es requerido"),
  categoryId: z.coerce.number().min(1, "Selecciona una categoría"),
  imageId: z.coerce.number().min(1, "ID de imagen requerido"),
  components: z.array(ComponentSchema).optional(),
});

export type BlogInput = z.infer<typeof BlogSchema>;
