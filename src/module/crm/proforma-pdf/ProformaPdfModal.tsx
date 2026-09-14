import { useState, useEffect } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Chip,
} from "@heroui/react";
import { pdf, PDFViewer } from "@react-pdf/renderer";
import { LuFileText, LuDownload, LuExternalLink } from "react-icons/lu";
import type { ProformaResponse } from "@/interface/response.interface";
import ProformaPdfDocument from "./ProformaPdfDocument";

interface ProformaPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  proforma: ProformaResponse | null;
}

export default function ProformaPdfModal({
  isOpen,
  onClose,
  proforma,
}: ProformaPdfModalProps) {
  const [downloading, setDownloading] = useState<boolean>(false);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);

  useEffect(() => {
    if (proforma && isOpen) {
      let isMounted = true;
      pdf(<ProformaPdfDocument proforma={proforma} />)
        .toBlob()
        .then((blob) => {
          if (isMounted) {
            const url = URL.createObjectURL(blob);
            setBlobUrl(url);
          }
        })
        .catch((err) => console.error("Error generating PDF blob:", err));

      return () => {
        isMounted = false;
        if (blobUrl) {
          URL.revokeObjectURL(blobUrl);
        }
      };
    } else {
      setBlobUrl(null);
    }
  }, [proforma, isOpen]);

  if (!proforma) return null;

  const handleDownload = async () => {
    try {
      setDownloading(true);
      const blob = await pdf(
        <ProformaPdfDocument proforma={proforma} />,
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Proforma_${proforma.code || "cotizacion"}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error downloading PDF:", err);
    } finally {
      setDownloading(false);
    }
  };

  const handleOpenNewTab = () => {
    if (blobUrl) {
      window.open(blobUrl, "_blank");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onClose}
      size="5xl"
      scrollBehavior="inside"
      classNames={{
        base: "h-[92vh]",
        header: "border-b border-default-100 py-3 px-5",
        body: "p-0 overflow-hidden",
        footer: "border-t border-default-100 py-2.5 px-5",
      }}
    >
      <ModalContent>
        {() => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-950/40 text-primary border border-primary-200/60 shadow-xs">
                    <LuFileText className="size-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-foreground">
                        Visor de Proforma en PDF
                      </h3>
                      <Chip
                        size="sm"
                        color="primary"
                        variant="flat"
                        className="font-mono font-bold text-xs"
                      >
                        {proforma.code}
                      </Chip>
                    </div>
                    <p className="text-xs text-default-500 font-normal mt-0.5">
                      Empresa:{" "}
                      <span className="font-semibold text-foreground">
                        {proforma.enterprise?.name || "Cliente General"}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mr-6">
                  {blobUrl && (
                    <Button
                      size="sm"
                      variant="flat"
                      color="secondary"
                      onPress={handleOpenNewTab}
                      className="font-semibold flex items-center gap-1.5"
                    >
                      <LuExternalLink className="size-4" />
                      <span>Abrir en Pestaña</span>
                    </Button>
                  )}

                  <Button
                    size="sm"
                    color="primary"
                    onPress={handleDownload}
                    isLoading={downloading}
                    className="font-semibold flex items-center gap-1.5 shadow-sm"
                  >
                    <LuDownload className="size-4" />
                    <span>Descargar PDF</span>
                  </Button>
                </div>
              </div>
            </ModalHeader>

            <ModalBody className="w-full h-[75vh] bg-slate-900 flex items-center justify-center p-0">
              <PDFViewer
                className="w-full h-full border-none"
                showToolbar={true}
              >
                <ProformaPdfDocument proforma={proforma} />
              </PDFViewer>
            </ModalBody>

            <ModalFooter className="flex justify-between items-center">
              <span className="text-xs text-default-400 font-mono">
                Documento Oficial de Cotización
              </span>
              <Button
                variant="flat"
                color="default"
                onPress={onClose}
                size="sm"
                radius="lg"
                className="font-medium"
              >
                Cerrar Visor
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
