import { useState, useEffect } from "react";
import { Input, Select, SelectItem, Textarea } from "@heroui/react";
import { useFormContext } from "react-hook-form";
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

export function AppleComponentFields({ index, type }: AppleComponentFieldsProps) {
  const { register, watch, setValue } = useFormContext();
  const propKey = TYPE_TO_PROP[type];
  const basePath = `components.${index}.${propKey}`;
  const currentData = watch(basePath) || {};

  const [jsonText, setJsonText] = useState("");
  const [jsonError, setJsonError] = useState<string | null>(null);

  const listFieldName =
    type === "APPLE_PRICING" ? "tiers" : "items";

  useEffect(() => {
    const val = currentData?.[listFieldName] ?? [];
    setJsonText(JSON.stringify(val, null, 2));
  }, [index, type]);

  const handleJsonChange = (raw: string) => {
    setJsonText(raw);
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        setJsonError(`El campo "${listFieldName}" debe ser un arreglo JSON.`);
        return;
      }
      setJsonError(null);
      setValue(`${basePath}.${listFieldName}`, parsed, { shouldDirty: true });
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
          <Input
            label="Título principal"
            {...register(`${basePath}.title`)}
          />
          <Input
            label="Texto destacado (gradiente)"
            {...register(`${basePath}.highlight`)}
          />
        </div>
        <Textarea
          label="Subtítulo"
          {...register(`${basePath}.subtitle`)}
        />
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

  return (
    <div className="flex flex-col gap-4">
      <Input
        label="Eyebrow (Etiqueta superior)"
        {...register(`${basePath}.eyebrow`)}
      />
      <Input
        label="Título de sección"
        {...register(`${basePath}.title`)}
      />
      <Textarea
        label="Subtítulo"
        {...register(`${basePath}.subtitle`)}
      />
      <Select
        label="Variante"
        selectedKeys={[
          currentData.variant ||
            (type === "APPLE_BENTO_GRID"
              ? "bento"
              : type === "APPLE_SHOWCASE_DOCK"
                ? "light"
                : "cloud_local"),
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
        ) : type === "APPLE_SHOWCASE_DOCK" ? (
          <>
            <SelectItem key="light">Light Glass</SelectItem>
            <SelectItem key="dark">Dark Glass</SelectItem>
          </>
        ) : (
          <>
            <SelectItem key="cloud_local">Cloud / Local Toggle</SelectItem>
            <SelectItem key="simple">Simple</SelectItem>
          </>
        )}
      </Select>

      <Textarea
        label={`Configuración JSON de "${listFieldName}"`}
        description="Edita los módulos, pantallas o planes en formato JSON."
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
