import { useState, useEffect } from "react";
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
      <Input label="Eyebrow (Etiqueta superior)" {...register(`${basePath}.eyebrow`)} />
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
        <span className="text-sm font-semibold">Tiers / Planes ({tierFields.length})</span>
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
                  <Input label="Nombre del Plan" {...register(`${tierPath}.name`)} />
                  <Input
                    label="Badge (Opcional)"
                    placeholder="Más Popular"
                    {...register(`${tierPath}.badge`)}
                  />
                </div>

                <Input label="Descripción corta (Tagline)" {...register(`${tierPath}.tagline`)} />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <Input label="Moneda" placeholder="S/" {...register(`${tierPath}.currency`)} />
                  <Input label="Precio Cloud" placeholder="189" {...register(`${tierPath}.monthlyPrice`)} />
                  <Input label="Precio Local" placeholder="1,490" {...register(`${tierPath}.localPrice`)} />
                  <div className="flex items-center px-2">
                    <Switch
                      size="sm"
                      isSelected={Boolean(tierVal.highlighted)}
                      onValueChange={(val) => setValue(`${tierPath}.highlighted`, val)}
                    >
                      Destacado
                    </Switch>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input label="Periodo Cloud" placeholder="/ mes" {...register(`${tierPath}.periodLabel`)} />
                  <Input label="Periodo Local" placeholder="/ año" {...register(`${tierPath}.localPeriodLabel`)} />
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
                  <Input label="Texto del Botón" {...register(`${tierPath}.ctaLabel`)} />
                  <Input label="URL del Botón" {...register(`${tierPath}.ctaHref`)} />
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
  const { register, watch, setValue } = useFormContext();
  const propKey = TYPE_TO_PROP[type];
  const basePath = `components.${index}.${propKey}`;
  const currentData = watch(basePath) || {};

  const [jsonText, setJsonText] = useState("");
  const [jsonError, setJsonError] = useState<string | null>(null);

  useEffect(() => {
    if (type === "APPLE_BENTO_GRID" || type === "APPLE_SHOWCASE_DOCK") {
      const val = currentData?.items ?? [];
      setJsonText(JSON.stringify(val, null, 2));
    }
  }, [index, type]);

  const handleJsonChange = (raw: string) => {
    setJsonText(raw);
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        setJsonError('El campo "items" debe ser un arreglo JSON.');
        return;
      }
      setJsonError(null);
      setValue(`${basePath}.items`, parsed, { shouldDirty: true });
    } catch {
      setJsonError("JSON inválido. Revisa comas o llaves.");
    }
  };

  if (type === "APPLE_HERO") {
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
      </div>
    );
  }

  if (type === "APPLE_PRICING") {
    return <ApplePricingFields basePath={basePath} />;
  }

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
        selectedKeys={[
          currentData.variant ||
            (type === "APPLE_BENTO_GRID" ? "bento" : "light"),
        ]}
        onSelectionChange={(keys) => {
          const val = Array.from(keys)[0] as string;
          if (val) setValue(`${basePath}.variant`, val);
        }}
      >
        {type === "APPLE_BENTO_GRID" ? (
          <>
            <SelectItem key="bento">Bento Grid</SelectItem>
            <SelectItem key="compact">Compacto</SelectItem>
          </>
        ) : (
          <>
            <SelectItem key="light">Light Glass</SelectItem>
            <SelectItem key="dark">Dark Glass</SelectItem>
          </>
        )}
      </Select>

      <Textarea
        label='Configuración JSON de "items"'
        description="Edita los módulos o pantallas en formato JSON."
        minRows={8}
        maxRows={18}
        value={jsonText}
        onValueChange={handleJsonChange}
        isInvalid={!!jsonError}
        errorMessage={jsonError}
        classNames={{ input: "font-mono text-xs" }}
      />
    </div>
  );
}
