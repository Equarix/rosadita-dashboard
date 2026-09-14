import { useAuth } from "@/components/providers/AuthContext";
import { instance } from "@/libs/axios";
import {
  addToast,
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import { useMutation } from "@tanstack/react-query";
import { LuTriangleAlert } from "react-icons/lu";

interface AlertDeleteProformaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  proformaId: number | null;
  proformaCode?: string;
}

export default function AlertDeleteProformaModal({
  isOpen,
  onClose,
  onSuccess,
  proformaId,
  proformaCode,
}: AlertDeleteProformaModalProps) {
  const { token } = useAuth();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (!proformaId) throw new Error("ID de proforma inválido");
      const res = await instance.delete(`/crm/proforma/${proformaId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    },
    onSuccess: () => {
      addToast({
        title: "Proforma eliminada exitosamente",
        color: "success",
      });
      onSuccess();
      onClose();
    },
    onError: (error: Error) => {
      addToast({
        title: error.message || "Error al eliminar la proforma",
        color: "danger",
      });
    },
  });

  return (
    <Modal isOpen={isOpen} onOpenChange={onClose} size="sm">
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex items-center gap-2 text-danger font-bold">
              <LuTriangleAlert className="size-5" />
              <span>Eliminar Proforma</span>
            </ModalHeader>

            <ModalBody>
              <p className="text-sm text-default-600">
                ¿Estás seguro de que deseas eliminar la proforma{" "}
                {proformaCode && (
                  <span className="font-mono font-bold text-foreground">
                    {proformaCode}
                  </span>
                )}
                ? Esta acción no se puede deshacer.
              </p>
            </ModalBody>

            <ModalFooter>
              <Button variant="light" onPress={onClose}>
                Cancelar
              </Button>

              <Button
                color="danger"
                className="font-semibold"
                onPress={() => mutate()}
                isLoading={isPending}
              >
                Eliminar
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
