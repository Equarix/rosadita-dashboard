import { useState, useMemo } from "react";
import { useAuth } from "@/components/providers/AuthContext";
import Load from "@/components/shared/load/Load";
import { instance } from "@/libs/axios";
import {
  addToast,
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Select,
  SelectItem,
  Textarea,
  Chip,
} from "@heroui/react";
import { useMutation } from "@tanstack/react-query";
import {
  LuFileText,
  LuPlus,
  LuTrash2,
  LuBuilding2,
  LuCalendar,
  LuPhone,
  LuMapPin,
  LuCheck,
} from "react-icons/lu";

import type { ProformaResponse } from "@/interface/response.interface";

interface EnterpriseInfo {
  enterpriseId: number;
  name?: string;
  address?: string;
  phone?: string;
}

interface CreateProformaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newProforma?: ProformaResponse) => void;
  enterprise: EnterpriseInfo | null;
}

interface ItemRow {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

const PROFORMA_STATUSES = [
  { key: "PENDING", label: "Pendiente" },
  { key: "ISSUED", label: "Emitida" },
  { key: "ACCEPTED", label: "Aceptada" },
  { key: "REJECTED", label: "Rechazada" },
  { key: "CANCELLED", label: "Cancelada" },
];

export default function CreateProformaModal({
  isOpen,
  onClose,
  onSuccess,
  enterprise,
}: CreateProformaModalProps) {
  const { token } = useAuth();

  const getTodayString = () => new Date().toISOString().split("T")[0];
  const getExpirationDefault = () => {
    const d = new Date();
    d.setDate(d.getDate() + 15);
    return d.toISOString().split("T")[0];
  };

  const generateDefaultCode = () =>
    `PROF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  const [code, setCode] = useState<string>(() => generateDefaultCode());
  const [status, setStatus] = useState<string>("PENDING");
  const [issueDate, setIssueDate] = useState<string>(getTodayString());
  const [expirationDate, setExpirationDate] = useState<string>(
    getExpirationDefault(),
  );
  // const [_, setApplyIgv] = useState<boolean>(true);
  const [notes, setNotes] = useState<string>("");

  const [items, setItems] = useState<ItemRow[]>([
    {
      id: "1",
      description: "",
      quantity: 1,
      unitPrice: 0,
    },
  ]);

  const resetForm = () => {
    setCode(generateDefaultCode());
    setStatus("PENDING");
    setIssueDate(getTodayString());
    setExpirationDate(getExpirationDefault());
    // setApplyIgv(true);
    setNotes("");
    setItems([
      {
        id: "1",
        description: "",
        quantity: 1,
        unitPrice: 0,
      },
    ]);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const addItemRow = () => {
    setItems((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        description: "",
        quantity: 1,
        unitPrice: 0,
      },
    ]);
  };

  const removeItemRow = (id: string) => {
    if (items.length === 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateItemRow = (
    id: string,
    field: keyof ItemRow,
    value: string | number,
  ) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return { ...item, [field]: value };
        }
        return item;
      }),
    );
  };

  // Calculations (Precios incluyen IGV 18%)
  const total = useMemo(() => {
    return items.reduce((acc, item) => {
      const q = Number(item.quantity) || 0;
      const p = Number(item.unitPrice) || 0;
      return acc + q * p;
    }, 0);
  }, [items]);

  const subtotal = useMemo(() => {
    return Number((total / 1.18).toFixed(2));
  }, [total]);

  const igv = useMemo(() => {
    return Number((total - subtotal).toFixed(2));
  }, [total, subtotal]);

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (!enterprise || !enterprise.enterpriseId) {
        throw new Error("No hay una empresa seleccionada");
      }
      if (!code.trim()) {
        throw new Error("El código de la proforma es requerido");
      }

      const validItems = items.filter((i) => i.description.trim() !== "");

      if (validItems.length === 0) {
        throw new Error("Debes incluir al menos un ítem con descripción");
      }

      const formattedItems = validItems.map((item) => {
        const q = Number(item.quantity) || 0;
        const p = Number(item.unitPrice) || 0;
        return {
          description: item.description.trim(),
          quantity: q,
          unitPrice: p,
          total: Number((q * p).toFixed(2)),
        };
      });

      const payload = {
        code: code.trim(),
        status,
        enterprise: {
          enterpriseId: enterprise.enterpriseId,
          name: enterprise.name || "",
          address: enterprise.address || "",
          phone: enterprise.phone || "",
        },
        items: formattedItems,
        subtotal: Number(subtotal.toFixed(2)),
        igv: Number(igv.toFixed(2)),
        total: Number(total.toFixed(2)),
        issueDate: issueDate ? new Date(issueDate).toISOString() : undefined,
        expirationDate: expirationDate
          ? new Date(expirationDate).toISOString()
          : undefined,
        notes: notes.trim() || undefined,
      };

      const res = await instance.post("/crm/proforma", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    },
    onSuccess: (data) => {
      addToast({
        title: "Proforma creada exitosamente",
        color: "success",
      });
      const createdObj: ProformaResponse = data?.body || {
        code: code.trim(),
        status,
        enterprise: {
          enterpriseId: enterprise?.enterpriseId || 0,
          name: enterprise?.name || "",
          address: enterprise?.address || "",
          phone: enterprise?.phone || "",
        },
        items: items.map((i) => ({
          description: i.description,
          quantity: Number(i.quantity) || 0,
          unitPrice: Number(i.unitPrice) || 0,
          total: (Number(i.quantity) || 0) * (Number(i.unitPrice) || 0),
        })),
        subtotal,
        igv,
        total,
        issueDate,
        expirationDate,
        notes,
      };
      handleClose();
      onSuccess(createdObj);
    },
    onError: (error: Error) => {
      addToast({
        title: error.message || "Error al crear proforma",
        color: "danger",
      });
    },
  });

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={handleClose}
      size="3xl"
      scrollBehavior="inside"
      classNames={{
        header: "border-b border-default-100 pb-3",
        footer: "border-t border-default-100 pt-3",
      }}
    >
      <Load loading={isPending} />
      <ModalContent>
        {() => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <div className="flex items-center gap-2.5 text-primary font-bold text-xl">
                <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-950/40 text-primary border border-primary-200/60">
                  <LuFileText className="size-5" />
                </div>
                <span>Crear Nueva Proforma / Cotización</span>
              </div>
              {enterprise?.name && (
                <p className="text-xs text-default-500 font-normal ml-11">
                  Emitiendo comprobante cotizado para{" "}
                  <span className="font-semibold text-foreground">
                    {enterprise.name}
                  </span>
                </p>
              )}
            </ModalHeader>

            <ModalBody className="flex flex-col gap-5 py-4">
              {/* Client Summary Banner */}
              {enterprise && (
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-primary-500/10 via-primary-500/5 to-transparent border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                  <div className="flex items-center gap-2.5">
                    <LuBuilding2 className="size-4 text-primary shrink-0" />
                    <span className="font-bold text-sm text-foreground">
                      {enterprise.name || "Empresa"}
                    </span>
                    <Chip
                      size="sm"
                      color="primary"
                      variant="flat"
                      className="font-mono text-[11px] h-5"
                    >
                      ID: {enterprise.enterpriseId}
                    </Chip>
                  </div>
                  <div className="flex items-center gap-4 text-default-600 text-xs">
                    {enterprise.phone && (
                      <span className="flex items-center gap-1 font-medium">
                        <LuPhone className="size-3.5 text-primary" />
                        {enterprise.phone}
                      </span>
                    )}
                    {enterprise.address && (
                      <span className="flex items-center gap-1 font-medium truncate max-w-xs">
                        <LuMapPin className="size-3.5 text-primary shrink-0" />
                        <span className="truncate">{enterprise.address}</span>
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Form Metadata Fields Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <Input
                  label="Código Proforma"
                  placeholder="Ej: PROF-2026-001"
                  value={code}
                  onValueChange={setCode}
                  isRequired
                  size="sm"
                  variant="bordered"
                  radius="lg"
                  classNames={{ label: "font-semibold text-xs" }}
                />

                <Select
                  label="Estado"
                  placeholder="Estado"
                  selectedKeys={[status]}
                  onChange={(e) => setStatus(e.target.value)}
                  size="sm"
                  variant="bordered"
                  radius="lg"
                  classNames={{ label: "font-semibold text-xs" }}
                >
                  {PROFORMA_STATUSES.map((st) => (
                    <SelectItem key={st.key} textValue={st.label}>
                      {st.label}
                    </SelectItem>
                  ))}
                </Select>

                <Input
                  type="date"
                  label="Fecha Emisión"
                  value={issueDate}
                  onValueChange={setIssueDate}
                  startContent={
                    <LuCalendar className="size-4 text-default-400" />
                  }
                  size="sm"
                  variant="bordered"
                  radius="lg"
                  classNames={{ label: "font-semibold text-xs" }}
                />

                <Input
                  type="date"
                  label="Fecha Vencimiento"
                  value={expirationDate}
                  onValueChange={setExpirationDate}
                  startContent={
                    <LuCalendar className="size-4 text-default-400" />
                  }
                  size="sm"
                  variant="bordered"
                  radius="lg"
                  classNames={{ label: "font-semibold text-xs" }}
                />
              </div>

              {/* Dynamic Items Table */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-foreground uppercase tracking-wider">
                      Detalle de Productos / Servicios
                    </span>
                    <Chip
                      size="sm"
                      color="default"
                      variant="flat"
                      className="text-[10px] h-5"
                    >
                      {items.length} {items.length === 1 ? "ítem" : "ítems"}
                    </Chip>
                  </div>

                  <div className="flex items-center gap-3">
                    <Chip
                      size="sm"
                      color="primary"
                      variant="flat"
                      className="font-medium text-xs h-6"
                    >
                      Precios incluyen IGV (18%)
                    </Chip>

                    <Button
                      size="sm"
                      color="primary"
                      variant="solid"
                      onPress={addItemRow}
                      className="font-semibold flex items-center gap-1.5 text-xs shadow-xs"
                    >
                      <LuPlus className="size-4" />
                      <span>Agregar Ítem</span>
                    </Button>
                  </div>
                </div>

                {/* Table Column Headers */}
                <div className="hidden sm:grid grid-cols-12 gap-2 px-3 py-1.5 bg-default-100/80 dark:bg-default-50/50 rounded-lg text-[11px] font-bold text-default-500 uppercase tracking-wider">
                  <div className="col-span-5">Descripción</div>
                  <div className="col-span-2 text-center">Cantidad</div>
                  <div className="col-span-2 text-center">
                    P. Unit. (Inc. IGV)
                  </div>
                  <div className="col-span-2 text-right pr-2">Total (S/)</div>
                  <div className="col-span-1 text-center">Acción</div>
                </div>

                {/* Table Rows */}
                <div className="flex flex-col gap-2">
                  {items.map((item, index) => {
                    const rowTotal =
                      (Number(item.quantity) || 0) *
                      (Number(item.unitPrice) || 0);

                    return (
                      <div
                        key={item.id}
                        className="grid grid-cols-12 gap-2 items-center bg-background p-2 sm:p-2.5 rounded-xl border border-default-200/80 hover:border-primary/40 transition-all shadow-2xs"
                      >
                        <div className="col-span-12 sm:col-span-5">
                          <Input
                            placeholder={`Ej: Servicio / Producto #${index + 1}`}
                            value={item.description}
                            onValueChange={(val) =>
                              updateItemRow(item.id, "description", val)
                            }
                            size="sm"
                            variant="flat"
                            radius="lg"
                          />
                        </div>

                        <div className="col-span-4 sm:col-span-2">
                          <Input
                            type="number"
                            min="1"
                            placeholder="Cant."
                            value={item.quantity.toString()}
                            onValueChange={(val) =>
                              updateItemRow(
                                item.id,
                                "quantity",
                                val === "" ? 0 : Number(val),
                              )
                            }
                            size="sm"
                            variant="flat"
                            radius="lg"
                            classNames={{ input: "text-center font-medium" }}
                          />
                        </div>

                        <div className="col-span-4 sm:col-span-2">
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="0.00"
                            value={item.unitPrice.toString()}
                            onValueChange={(val) =>
                              updateItemRow(
                                item.id,
                                "unitPrice",
                                val === "" ? 0 : Number(val),
                              )
                            }
                            startContent={
                              <span className="text-xs font-bold text-default-400 font-mono">
                                S/
                              </span>
                            }
                            size="sm"
                            variant="flat"
                            radius="lg"
                            classNames={{ input: "font-mono" }}
                          />
                        </div>

                        <div className="col-span-3 sm:col-span-2 text-right pr-2">
                          <span className="text-xs font-bold text-foreground font-mono">
                            S/ {rowTotal.toFixed(2)}
                          </span>
                        </div>

                        <div className="col-span-1 flex justify-center">
                          <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                            color="danger"
                            isDisabled={items.length === 1}
                            onPress={() => removeItemRow(item.id)}
                            className="h-8 w-8 min-w-0 rounded-lg"
                          >
                            <LuTrash2 className="size-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Totals & Notes Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-2xl bg-default-50/80 dark:bg-default-100/30 border border-default-200/80">
                <div>
                  <Textarea
                    label="Notas u Observaciones"
                    placeholder="Escribe aquí las condiciones de pago, tiempo de entrega, validez de la proforma, etc..."
                    value={notes}
                    onValueChange={setNotes}
                    minRows={3}
                    maxRows={4}
                    size="sm"
                    variant="bordered"
                    radius="lg"
                    classNames={{ label: "font-semibold text-xs" }}
                  />
                </div>

                <div className="flex flex-col justify-between gap-3 text-xs">
                  <div className="flex flex-col gap-1.5 p-3 rounded-xl bg-background border border-default-100">
                    <div className="flex justify-between items-center text-default-600">
                      <span className="font-medium">
                        Subtotal (Base Imponible):
                      </span>
                      <span className="font-mono font-bold">
                        S/ {subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-default-600">
                      <span className="font-medium">IGV (18% Incluido):</span>
                      <span className="font-mono font-bold">
                        S/ {igv.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center p-3.5 rounded-xl bg-primary text-white shadow-sm">
                    <span className="font-bold text-sm uppercase tracking-wider">
                      TOTAL PROFORMA:
                    </span>
                    <span className="font-mono font-bold text-xl">
                      S/ {total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </ModalBody>

            <ModalFooter>
              <Button
                variant="flat"
                color="default"
                onPress={handleClose}
                radius="lg"
                className="font-medium"
              >
                Cancelar
              </Button>
              <Button
                color="primary"
                onPress={() => mutate()}
                isLoading={isPending}
                radius="lg"
                className="font-semibold shadow-sm px-6"
                startContent={!isPending && <LuCheck className="size-4" />}
              >
                Crear Proforma
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
