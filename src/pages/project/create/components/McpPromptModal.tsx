import { useState } from "react";
import {
  addToast,
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Textarea,
} from "@heroui/react";
import { LuSparkles } from "react-icons/lu";
import { instance } from "@/libs/axios";

interface McpPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  description: string;
  projectSlug?: string;
  onGenerated: (components: any[]) => void;
}

export function McpPromptModal({
  isOpen,
  onClose,
  projectName,
  description,
  projectSlug,
  onGenerated,
}: McpPromptModalProps) {
  const [prompt, setPrompt] = useState("");
  const [previewImage, setPreviewImage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      addToast({
        title: "Escribe un prompt",
        description: "Describe la landing o módulos que deseas generar.",
        color: "warning",
      });
      return;
    }

    const slug =
      projectSlug ||
      (projectName || "nuevo-proyecto")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    setIsLoading(true);
    try {
      await instance.post("/mcp", {
        jsonrpc: "2.0",
        id: Date.now(),
        method: "tools/call",
        params: {
          name: "create_page_from_prompt",
          arguments: {
            projectSlug: slug,
            projectName: projectName || "Nuevo Proyecto",
            description: description || prompt,
            prompt,
            previewImage: previewImage || undefined,
          },
        },
      });

      const pageRes = await instance.post("/mcp", {
        jsonrpc: "2.0",
        id: Date.now() + 1,
        method: "tools/call",
        params: {
          name: "get_project_page",
          arguments: { projectSlug: slug },
        },
      });

      const rawText = pageRes.data?.result?.content?.[0]?.text;
      const parsed = rawText ? JSON.parse(rawText) : null;
      const generatedComponents = parsed?.components || [];

      if (generatedComponents.length > 0) {
        onGenerated(generatedComponents);
        addToast({
          title: "Página generada con MCP",
          description: `Se cargaron ${generatedComponents.length} bloques Apple Design.`,
          color: "success",
        });
        onClose();
      } else {
        addToast({
          title: "Sin componentes generados",
          color: "warning",
        });
      }
    } catch {
      addToast({
        title: "Error al conectar con MCP",
        description: "Verifica que el backend /api/mcp esté activo.",
        color: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onClose} size="lg">
      <ModalContent>
        {(closeModal) => (
          <>
            <ModalHeader className="flex items-center gap-2">
              <LuSparkles className="text-primary" />
              <span>Generar Página Apple Design (MCP)</span>
            </ModalHeader>
            <ModalBody className="flex flex-col gap-4">
              <Textarea
                label="Prompt de la página"
                placeholder="Ej: Landing para ERP con POS, SUNAT V2, almacén multi-sucursal y planes mensual/local..."
                minRows={4}
                value={prompt}
                onValueChange={setPrompt}
              />
              <Input
                label="URL de imagen principal (Opcional)"
                placeholder="https://res.cloudinary.com/..."
                value={previewImage}
                onValueChange={setPreviewImage}
              />
            </ModalBody>
            <ModalFooter>
              <Button variant="flat" onPress={closeModal}>
                Cancelar
              </Button>
              <Button
                color="primary"
                isLoading={isLoading}
                startContent={!isLoading && <LuSparkles />}
                onPress={handleGenerate}
              >
                Generar con MCP
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
