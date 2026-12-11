import {
  Button,
  Card,
  CardBody,
  Input,
  Select,
  SelectItem,
  Switch,
  Textarea,
} from "@heroui/react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { LuPlus, LuTrash } from "react-icons/lu";
import InputImage from "@/components/shared/input/InputImage";

interface AppleComponentFieldsProps {
  index: number;
  type:
    | "APPLE_HERO"
    | "APPLE_BENTO_GRID"
    | "APPLE_SHOWCASE_DOCK"
    | "APPLE_PRICING";
}

const TYPE_TO_PROP: Record<AppleComponentFieldsProps["type"], string> = {
  APPLE_HERO: "appleHeroComponent",
  APPLE_BENTO_GRID: "appleBentoGridComponent",
  APPLE_SHOWCASE_DOCK: "appleShowcaseDockComponent",
  APPLE_PRICING: "applePricingComponent",
};

function AppleHeroFields({ basePath }: { basePath: string }) {
  const { register, watch, setValue, control } = useFormContext();
  const currentData = watch(basePath) || {};

  const {
    fields: metricFields,
    append: appendMetric,
    remove: removeMetric,
  } = useFieldArray({
    control,
    name: `${basePath}.metrics`,
  });

  return (
    <div className="flex flex-col gap-4">
      <Input
        label="Badge superior (Opcional)"
        placeholder="v1.0 • SUNAT V2 • Desktop + Cloud"
        {...register(`${basePath}.badge`)}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Input label="Título principal" {...register(`${basePath}.title`)} />
        <Input
          label="Texto destacado (gradiente)"
          {...register(`${basePath}.highlight`)}
        />
      </div>
      <Textarea label="Subtítulo" {...register(`${basePath}.subtitle`)} />
      <Select
        label="Variante Apple Design"
        selectedKeys={[currentData.variant || "glass"]}
        onSelectionChange={(keys) => {
          const val = Array.from(keys)[0] as string;
          if (val) setValue(`${basePath}.variant`, val);
        }}
      >
        <SelectItem key="glass">Glass (Translúcido)</SelectItem>
        <SelectItem key="minimal">Minimal</SelectItem>
        <SelectItem key="dark">Dark (Oscuro)</SelectItem>
      </Select>
      <InputImage
        label="Imagen de vista previa"
        value={currentData.previewImage || ""}
        onChange={(val) => setValue(`${basePath}.previewImage`, val)}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Input
          label="CTA Principal (Texto)"
          {...register(`${basePath}.primaryCta.label`)}
        />
        <Input
          label="CTA Principal (Link)"
          {...register(`${basePath}.primaryCta.href`)}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Input
          label="CTA Secundario (Texto)"
          {...register(`${basePath}.secondaryCta.label`)}
        />
        <Input
          label="CTA Secundario (Link)"
          {...register(`${basePath}.secondaryCta.href`)}
        />
      </div>

      <div className="flex items-center justify-between pt-2">
        <span className="text-sm font-semibold">
          Métricas destacadas ({metricFields.length})
        </span>
        <Button
          size="sm"
          color="primary"
          variant="flat"
          startContent={<LuPlus />}
          onPress={() => appendMetric({ label: "Métrica", value: "100%" })}
        >
          Agregar Métrica
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        {metricFields.map((field, mIdx) => (
          <div
            key={field.id}
            className="flex items-center gap-2 border border-default-200 rounded-xl p-3"
          >
            <Input
              size="sm"
              label="Etiqueta"
              placeholder="Facturación SUNAT"
              {...register(`${basePath}.metrics.${mIdx}.label`)}
            />
            <Input
              size="sm"
              label="Valor"
              placeholder="V2 Directa"
              {...register(`${basePath}.metrics.${mIdx}.value`)}
            />
            <Button
              isIconOnly
              size="sm"
              color="danger"
              variant="light"
              onPress={() => removeMetric(mIdx)}
            >
              <LuTrash size={15} />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AppleBentoGridFields({ basePath }: { basePath: string }) {
  const { register, watch, setValue, control } = useFormContext();
  const currentData = watch(basePath) || {};

  const {
    fields: itemFields,
    append: appendItem,
    remove: removeItem,
  } = useFieldArray({
    control,
    name: `${basePath}.items`,
  });

  const handleAddItem = () => {
    appendItem({
      id: `bento-${Date.now()}`,
      badge: "Módulo",
      title: "Nuevo Módulo",
      description: "",
      icon: "pos",
      span: 1,
      tone: "glass",
      previewImage: "",
      highlights: [],
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <Input
        label="Eyebrow (Etiqueta superior)"
        {...register(`${basePath}.eyebrow`)}
      />
      <Input label="Título de sección" {...register(`${basePath}.title`)} />
      <Textarea label="Subtítulo" {...register(`${basePath}.subtitle`)} />
      <Select
        label="Variante"
        selectedKeys={[currentData.variant || "bento"]}
        onSelectionChange={(keys) => {
          const val = Array.from(keys)[0] as string;
          if (val) setValue(`${basePath}.variant`, val);
        }}
      >
        <SelectItem key="bento">Bento Grid</SelectItem>
        <SelectItem key="compact">Compacto</SelectItem>
      </Select>

      <div className="flex items-center justify-between pt-2">
        <span className="text-sm font-semibold">
          Tarjetas Bento ({itemFields.length})
        </span>
        <Button
          size="sm"
          color="primary"
          variant="flat"
          startContent={<LuPlus />}
          onPress={handleAddItem}
        >
          Agregar Tarjeta
        </Button>
      </div>

      <div className="flex flex-col gap-3">
        {itemFields.map((field, iIdx) => {
          const itemPath = `${basePath}.items.${iIdx}`;
          const itemVal = watch(itemPath) || {};
          const highlightsStr = Array.isArray(itemVal.highlights)
            ? itemVal.highlights.join(", ")
            : "";

          return (
            <Card key={field.id} className="border border-default-200 shadow-none">
              <CardBody className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-default-500">
                    Tarjeta #{iIdx + 1} — {itemVal.title || "Sin título"}
                  </span>
                  <Button
                    isIconOnly
                    size="sm"
                    color="danger"
                    variant="light"
                    onPress={() => removeItem(iIdx)}
                  >
                    <LuTrash size={15} />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input label="Badge" {...register(`${itemPath}.badge`)} />
                  <Input label="Título" {...register(`${itemPath}.title`)} />
                </div>

                <Textarea
                  label="Descripción"
                  minRows={2}
                  {...register(`${itemPath}.description`)}
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Select
                    label="Ícono"
                    selectedKeys={[itemVal.icon || "pos"]}
                    onSelectionChange={(keys) => {
                      const val = Array.from(keys)[0] as string;
                      if (val) setValue(`${itemPath}.icon`, val);
                    }}
                  >
                    <SelectItem key="pos">POS / Ventas</SelectItem>
                    <SelectItem key="sunat">SUNAT / Facturación</SelectItem>
                    <SelectItem key="almacen">Almacén / Stock</SelectItem>
                    <SelectItem key="compras">Compras</SelectItem>
                    <SelectItem key="reportes">Reportes / Dashboard</SelectItem>
                    <SelectItem key="desktop">Desktop / Tauri</SelectItem>
                    <SelectItem key="seguridad">Seguridad / RBAC</SelectItem>
                  </Select>

                  <Select
                    label="Ancho (Columnas)"
                    selectedKeys={[String(itemVal.span || 1)]}
                    onSelectionChange={(keys) => {
                      const val = Array.from(keys)[0] as string;
                      if (val) setValue(`${itemPath}.span`, Number(val));
                    }}
                  >
                    <SelectItem key="1">1 Columna</SelectItem>
                    <SelectItem key="2">2 Columnas (Destacada)</SelectItem>
                  </Select>

                  <Select
                    label="Tono visual"
                    selectedKeys={[itemVal.tone || "glass"]}
                    onSelectionChange={(keys) => {
                      const val = Array.from(keys)[0] as string;
                      if (val) setValue(`${itemPath}.tone`, val);
                    }}
                  >
                    <SelectItem key="glass">Glass (Claro)</SelectItem>
                    <SelectItem key="blue">Azul (Acento)</SelectItem>
                    <SelectItem key="dark">Dark (Oscuro)</SelectItem>
                  </Select>
                </div>

                <InputImage
                  label="Imagen de detalle (Opcional)"
                  value={itemVal.previewImage || ""}
                  onChange={(val) => setValue(`${itemPath}.previewImage`, val)}
                />

                <Input
                  label="Puntos clave (separados por coma)"
                  placeholder="Impresión silenciosa, Arqueo diario"
                  value={highlightsStr}
                  onValueChange={(val) =>
                    setValue(
                      `${itemPath}.highlights`,
                      val
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                      { shouldDirty: true },
                    )
                  }
                />
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function AppleShowcaseDockFields({ basePath }: { basePath: string }) {
  const { register, watch, setValue, control } = useFormContext();
  const currentData = watch(basePath) || {};

  const {
    fields: screenFields,
    append: appendScreen,
    remove: removeScreen,
  } = useFieldArray({
    control,
    name: `${basePath}.items`,
  });

  const handleAddScreen = () => {
    appendScreen({
      id: `screen-${Date.now()}`,
      label: "Nueva Vista",
      badge: "Módulo",
      title: "Título de la pantalla",
      description: "",
      imageUrl: "",
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <Input
        label="Eyebrow (Etiqueta superior)"
        {...register(`${basePath}.eyebrow`)}
      />
      <Input label="Título de sección" {...register(`${basePath}.title`)} />
      <Textarea label="Subtítulo" {...register(`${basePath}.subtitle`)} />
      <Select
        label="Variante"
        selectedKeys={[currentData.variant || "light"]}
        onSelectionChange={(keys) => {
          const val = Array.from(keys)[0] as string;
          if (val) setValue(`${basePath}.variant`, val);
        }}
      >
        <SelectItem key="light">Light Glass</SelectItem>
        <SelectItem key="dark">Dark Glass</SelectItem>
      </Select>

      <div className="flex items-center justify-between pt-2">
        <span className="text-sm font-semibold">
          Pantallas del Dock ({screenFields.length})
        </span>
        <Button
          size="sm"
          color="primary"
          variant="flat"
          startContent={<LuPlus />}
          onPress={handleAddScreen}
        >
          Agregar Pantalla
        </Button>
      </div>

      <div className="flex flex-col gap-3">
        {screenFields.map((field, sIdx) => {
          const itemPath = `${basePath}.items.${sIdx}`;
          const itemVal = watch(itemPath) || {};

          return (
            <Card key={field.id} className="border border-default-200 shadow-none">
              <CardBody className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-default-500">
                    Pantalla #{sIdx + 1} — {itemVal.label || "Sin nombre"}
                  </span>
                  <Button
                    isIconOnly
                    size="sm"
                    color="danger"
                    variant="light"
                    onPress={() => removeScreen(sIdx)}
                  >
                    <LuTrash size={15} />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input
                    label="Nombre en el Dock"
                    placeholder="Dashboard"
                    {...register(`${itemPath}.label`)}
                  />
                  <Input
                    label="Badge"
                    placeholder="Tiempo Real"
                    {...register(`${itemPath}.badge`)}
                  />
                </div>

                <Input label="Título" {...register(`${itemPath}.title`)} />

                <Textarea
                  label="Descripción"
                  minRows={2}
                  {...register(`${itemPath}.description`)}
                />

                <InputImage
                  label="Captura de pantalla"
                  value={itemVal.imageUrl || ""}
                  onChange={(val) => setValue(`${itemPath}.imageUrl`, val)}
                />
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function ApplePricingFields({ basePath }: { basePath: string }) {
  const { register, watch, setValue, control } = useFormContext();
  const currentData = watch(basePath) || {};

  const {
    fields: tierFields,
    append: appendTier,
    remove: removeTier,
  } = useFieldArray({
    control,
    name: `${basePath}.tiers`,
  });

  const handleAddTier = () => {
    appendTier({
      id: `tier-${Date.now()}`,
      name: "Nuevo Plan",
      badge: "",
      tagline: "",
      monthlyPrice: "99",
      localPrice: "990",
      currency: "S/",
      periodLabel: "/ mes",
      localPeriodLabel: "/ año",
      highlighted: false,
      limits: ["1 empresa", "1 sucursal"],
      features: ["Característica 1"],
      ctaLabel: "Solicitar Demo",
      ctaHref: "/contacto",
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <Input
        label="Eyebrow (Etiqueta superior)"
        {...register(`${basePath}.eyebrow`)}
      />
      <Input label="Título de sección" {...register(`${basePath}.title`)} />
      <Textarea label="Subtítulo" {...register(`${basePath}.subtitle`)} />

      <Select
        label="Variante"
        selectedKeys={[currentData.variant || "cloud_local"]}
        onSelectionChange={(keys) => {
          const val = Array.from(keys)[0] as string;
          if (val) setValue(`${basePath}.variant`, val);
        }}
      >
        <SelectItem key="cloud_local">Cloud / Local Toggle</SelectItem>
        <SelectItem key="simple">Simple</SelectItem>
      </Select>

      <div className="flex items-center justify-between pt-2">
        <span className="text-sm font-semibold">
          Tiers / Planes ({tierFields.length})
        </span>
        <Button
          size="sm"
          color="primary"
          variant="flat"
          startContent={<LuPlus />}
          onPress={handleAddTier}
        >
          Agregar Tier
        </Button>
      </div>

      <div className="flex flex-col gap-3">
        {tierFields.map((field, tIdx) => {
          const tierPath = `${basePath}.tiers.${tIdx}`;
          const tierVal = watch(tierPath) || {};
          const limitsStr = Array.isArray(tierVal.limits)
            ? tierVal.limits.join(", ")
            : "";
          const featuresStr = Array.isArray(tierVal.features)
            ? tierVal.features.join("\n")
            : "";

          return (
            <Card key={field.id} className="border border-default-200 shadow-none">
              <CardBody className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-default-500">
                    Tier #{tIdx + 1} — {tierVal.name || "Sin nombre"}
                  </span>
                  <Button
                    isIconOnly
                    size="sm"
                    color="danger"
                    variant="light"
                    onPress={() => removeTier(tIdx)}
                  >
                    <LuTrash size={15} />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input
                    label="Nombre del Plan"
                    {...register(`${tierPath}.name`)}
                  />
                  <Input
                    label="Badge (Opcional)"
                    placeholder="Más Popular"
                    {...register(`${tierPath}.badge`)}
                  />
                </div>

                <Input
                  label="Descripción corta (Tagline)"
                  {...register(`${tierPath}.tagline`)}
                />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <Input
                    label="Moneda"
                    placeholder="S/"
                    {...register(`${tierPath}.currency`)}
                  />
                  <Input
                    label="Precio Cloud"
                    placeholder="189"
                    {...register(`${tierPath}.monthlyPrice`)}
                  />
                  <Input
                    label="Precio Local"
                    placeholder="1,490"
                    {...register(`${tierPath}.localPrice`)}
                  />
                  <div className="flex items-center px-2">
                    <Switch
                      size="sm"
                      isSelected={Boolean(tierVal.highlighted)}
                      onValueChange={(val) =>
                        setValue(`${tierPath}.highlighted`, val)
                      }
                    >
                      Destacado
                    </Switch>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input
                    label="Periodo Cloud"
                    placeholder="/ mes"
                    {...register(`${tierPath}.periodLabel`)}
                  />
                  <Input
                    label="Periodo Local"
                    placeholder="/ año"
                    {...register(`${tierPath}.localPeriodLabel`)}
                  />
                </div>

                <Input
                  label="Límites (separados por coma)"
                  placeholder="1 empresa, 3 sucursales, 5 cajas POS"
                  value={limitsStr}
                  onValueChange={(val) =>
                    setValue(
                      `${tierPath}.limits`,
                      val
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                      { shouldDirty: true },
                    )
                  }
                />

                <Textarea
                  label="Características (una por línea)"
                  minRows={3}
                  value={featuresStr}
                  onValueChange={(val) =>
                    setValue(
                      `${tierPath}.features`,
                      val
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                      { shouldDirty: true },
                    )
                  }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input
                    label="Texto del Botón"
                    {...register(`${tierPath}.ctaLabel`)}
                  />
                  <Input
                    label="URL del Botón"
                    {...register(`${tierPath}.ctaHref`)}
                  />
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>

      <Card className="border border-default-200 shadow-none mt-2">
        <CardBody className="flex flex-col gap-3">
          <span className="text-xs font-bold uppercase text-default-500">
            Banner Add-on (ej. RRHH v1.5)
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Input
              label="Badge Add-on"
              placeholder="Próximamente • v1.5"
              {...register(`${basePath}.addonBanner.badge`)}
            />
            <Input
              label="Precio Add-on"
              placeholder="+ S/ 69 / mes"
              {...register(`${basePath}.addonBanner.price`)}
            />
          </div>
          <Input
            label="Título Add-on"
            {...register(`${basePath}.addonBanner.title`)}
          />
          <Textarea
            label="Descripción Add-on"
            minRows={2}
            {...register(`${basePath}.addonBanner.description`)}
          />
        </CardBody>
      </Card>
    </div>
  );
}

export function AppleComponentFields({ index, type }: AppleComponentFieldsProps) {
  const propKey = TYPE_TO_PROP[type];
  const basePath = `components.${index}.${propKey}`;

  if (type === "APPLE_HERO") {
    return <AppleHeroFields basePath={basePath} />;
  }
  if (type === "APPLE_BENTO_GRID") {
    return <AppleBentoGridFields basePath={basePath} />;
  }
  if (type === "APPLE_SHOWCASE_DOCK") {
    return <AppleShowcaseDockFields basePath={basePath} />;
  }
  return <ApplePricingFields basePath={basePath} />;
}
