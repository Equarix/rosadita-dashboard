import { useState, useMemo } from "react";
import { useAuth } from "@/components/providers/AuthContext";
import type {
  ApiResponse,
  CrmCategoryResponse,
  EnterpriseResponse,
  EnterpriseTracking,
  PaginatedApiResponse,
  ProformaResponse,
} from "@/interface/response.interface";
import { instance } from "@/libs/axios";
import { RenderLuIcon } from "@/utils/iconHelper";
import UploadEnterprisesModal from "@/module/crm/upload-enterprises/UploadEnterprisesModal";
import CreateTrackingModal from "@/module/crm/create-tracking/CreateTrackingModal";
import UpdateTrackingModal from "@/module/crm/update-tracking/UpdateTrackingModal";
import AlertDeleteTrackingModal from "@/module/crm/alert-delete-tracking/AlertDeleteTrackingModal";
import UpdateEnterpriseModal from "@/module/crm/update-enterprise/UpdateEnterpriseModal";
import AlertDeleteEnterpriseModal from "@/module/crm/alert-delete-enterprise/AlertDeleteEnterpriseModal";
import SelectWhatsappTemplateModal from "@/module/crm/select-whatsapp-template/SelectWhatsappTemplateModal";
import CreateProformaModal from "@/module/crm/create-proforma/CreateProformaModal";
import ProformaPdfModal from "@/module/crm/proforma-pdf/ProformaPdfModal";
import AlertDeleteProformaModal from "@/module/crm/alert-delete-proforma/AlertDeleteProformaModal";
import {
  Avatar,
  Button,
  Card,
  CardBody,
  CardHeader,
  Chip,
  Input,
  Pagination,
  Select,
  SelectItem,
  Spinner,
  Tab,
  Tabs,
  Tooltip,
  useDisclosure,
} from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { FaWhatsapp } from "react-icons/fa";
import {
  LuActivity,
  LuBuilding2,
  LuClock,
  LuExternalLink,
  LuMapPin,
  LuMessageSquare,
  LuPhone,
  LuPlus,
  LuSearch,
  LuStar,
  LuCloudUpload,
  LuPencil,
  LuTrash2,
  LuFileText,
  LuMail,
  LuUsers,
  LuCalendar,
} from "react-icons/lu";

export default function CrmListPage() {
  const { token } = useAuth();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedTrackingStatus, setSelectedTrackingStatus] =
    useState<string>("");
  const [selectedEnterprise, setSelectedEnterprise] =
    useState<EnterpriseResponse | null>(null);

  const {
    isOpen: isUploadOpen,
    onOpen: onOpenUpload,
    onOpenChange: onOpenChangeUpload,
  } = useDisclosure();

  const {
    isOpen: isTrackingOpen,
    onOpen: onOpenTracking,
    onOpenChange: onOpenChangeTracking,
  } = useDisclosure();

  const [selectedTrackingToEdit, setSelectedTrackingToEdit] =
    useState<EnterpriseTracking | null>(null);
  const [selectedTrackingToDelete, setSelectedTrackingToDelete] = useState<
    number | null
  >(null);

  const {
    isOpen: isUpdateTrackingOpen,
    onOpen: onOpenUpdateTracking,
    onOpenChange: onOpenChangeUpdateTracking,
  } = useDisclosure();

  const {
    isOpen: isDeleteTrackingOpen,
    onOpen: onOpenDeleteTracking,
    onOpenChange: onOpenChangeDeleteTracking,
  } = useDisclosure();

  const {
    isOpen: isUpdateEnterpriseOpen,
    onOpen: onOpenUpdateEnterprise,
    onOpenChange: onOpenChangeUpdateEnterprise,
  } = useDisclosure();

  const [selectedEnterpriseToDelete, setSelectedEnterpriseToDelete] =
    useState<EnterpriseResponse | null>(null);

  const {
    isOpen: isDeleteEnterpriseOpen,
    onOpen: onOpenDeleteEnterprise,
    onOpenChange: onOpenChangeDeleteEnterprise,
  } = useDisclosure();

  const {
    isOpen: isWhatsappOpen,
    onOpen: onOpenWhatsapp,
    onOpenChange: onOpenChangeWhatsapp,
  } = useDisclosure();

  const {
    isOpen: isProformaOpen,
    onOpen: onOpenProforma,
    onOpenChange: onOpenChangeProforma,
  } = useDisclosure();

  const [selectedProformaForPdf, setSelectedProformaForPdf] =
    useState<ProformaResponse | null>(null);

  const {
    isOpen: isPdfOpen,
    onOpen: onOpenPdf,
    onOpenChange: onOpenChangePdf,
  } = useDisclosure();

  const [selectedProformaToDelete, setSelectedProformaToDelete] =
    useState<ProformaResponse | null>(null);

  const {
    isOpen: isDeleteProformaOpen,
    onOpen: onOpenDeleteProforma,
    onOpenChange: onOpenChangeDeleteProforma,
  } = useDisclosure();

  const getTrackingStatusBadge = (status: string) => {
    switch (status?.toUpperCase()) {
      case "PENDING":
        return { label: "Pendiente", color: "warning" as const };
      case "IN_PROGRESS":
        return { label: "En Progreso", color: "primary" as const };
      case "ANSWERED":
        return { label: "Respondido", color: "secondary" as const };
      case "COMPLETED":
        return { label: "Completado", color: "success" as const };
      case "CANCELLED":
        return { label: "Cancelado", color: "danger" as const };
      default:
        return { label: status || "Pendiente", color: "default" as const };
    }
  };

  const getChannelIcon = (channel: string) => {
    switch (channel?.toLowerCase()) {
      case "whatsapp":
        return (
          <FaWhatsapp className="size-4 text-green-600 dark:text-green-400" />
        );
      case "llamada":
      case "telefono":
      case "phone":
        return (
          <LuPhone className="size-4 text-purple-600 dark:text-purple-400" />
        );
      case "email":
      case "correo":
        return <LuMail className="size-4 text-blue-600 dark:text-blue-400" />;
      case "reunión":
      case "reunion":
        return (
          <LuUsers className="size-4 text-amber-600 dark:text-amber-400" />
        );
      default:
        return <LuActivity className="size-4 text-primary" />;
    }
  };

  const getProformaStatusBadge = (status: string) => {
    switch (status?.toUpperCase()) {
      case "ACCEPTED":
        return { label: "Aceptada", color: "success" as const };
      case "ISSUED":
        return { label: "Emitida", color: "primary" as const };
      case "REJECTED":
        return { label: "Rechazada", color: "danger" as const };
      case "CANCELLED":
        return { label: "Cancelada", color: "danger" as const };
      default:
        return { label: "Pendiente", color: "warning" as const };
    }
  };

  // Fetch Categories for filter dropdown
  const { data: categoriesData } = useQuery<ApiResponse<CrmCategoryResponse[]>>(
    {
      queryKey: ["crm-categories"],
      queryFn: async () => {
        const res = await instance.get("/crm-categories", {
          headers: { Authorization: `Bearer ${token}` },
        });
        return res.data;
      },
    },
  );

  // Fetch Enterprises
  const {
    data: enterprisesData,
    isLoading,
    refetch,
  } = useQuery<PaginatedApiResponse<EnterpriseResponse[]>>({
    queryKey: [
      "crm-enterprises",
      page,
      search,
      selectedCategory,
      selectedTrackingStatus,
    ],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "10",
      });
      if (search) params.append("search", search);
      if (selectedCategory) params.append("categoryId", selectedCategory);
      if (selectedTrackingStatus)
        params.append("trackingStatus", selectedTrackingStatus);

      const res = await instance.get(`/crm?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    },
  });

  const enterprises = enterprisesData?.body || [];
  const metadata = enterprisesData?.metadata;
  const categories = categoriesData?.body || [];

  // Automatically select the first enterprise if current selection is not in list
  const activeEnterprise = useMemo(() => {
    if (selectedEnterprise) {
      const found = enterprises.find(
        (e) => e.enterpriseId === selectedEnterprise.enterpriseId,
      );
      if (found) return found;
    }
    return enterprises[0] || null;
  }, [enterprises, selectedEnterprise]);

  // Helper to get initials
  const getInitials = (name: string) => {
    if (!name) return "EP";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 w-full h-[calc(100vh-2rem)] p-0 overflow-hidden">
      <UploadEnterprisesModal
        isOpen={isUploadOpen}
        onClose={onOpenChangeUpload}
        onSuccess={() => refetch()}
      />

      {activeEnterprise && (
        <CreateTrackingModal
          isOpen={isTrackingOpen}
          onClose={onOpenChangeTracking}
          onSuccess={() => refetch()}
          enterpriseId={activeEnterprise.enterpriseId}
          enterpriseName={activeEnterprise.name}
        />
      )}

      <UpdateTrackingModal
        isOpen={isUpdateTrackingOpen}
        onClose={onOpenChangeUpdateTracking}
        onSuccess={() => refetch()}
        tracking={selectedTrackingToEdit}
        enterpriseName={activeEnterprise?.name}
      />

      <AlertDeleteTrackingModal
        isOpen={isDeleteTrackingOpen}
        onClose={onOpenChangeDeleteTracking}
        onSuccess={() => refetch()}
        trackingId={selectedTrackingToDelete}
      />

      <UpdateEnterpriseModal
        isOpen={isUpdateEnterpriseOpen}
        onClose={onOpenChangeUpdateEnterprise}
        onSuccess={() => refetch()}
        enterprise={activeEnterprise}
      />

      <AlertDeleteEnterpriseModal
        isOpen={isDeleteEnterpriseOpen}
        onClose={() => {
          onOpenChangeDeleteEnterprise();
          setSelectedEnterpriseToDelete(null);
        }}
        onSuccess={() => {
          if (
            selectedEnterprise?.enterpriseId ===
            selectedEnterpriseToDelete?.enterpriseId
          ) {
            setSelectedEnterprise(null);
          }
          setSelectedEnterpriseToDelete(null);
          refetch();
        }}
        enterpriseId={
          selectedEnterpriseToDelete?.enterpriseId ||
          activeEnterprise?.enterpriseId ||
          null
        }
        enterpriseName={
          selectedEnterpriseToDelete?.name || activeEnterprise?.name
        }
      />

      {activeEnterprise && (
        <SelectWhatsappTemplateModal
          isOpen={isWhatsappOpen}
          onClose={onOpenChangeWhatsapp}
          phone={activeEnterprise.phone || ""}
          enterpriseName={activeEnterprise.name}
          speaches={activeEnterprise.category?.speaches || []}
        />
      )}

      <CreateProformaModal
        isOpen={isProformaOpen}
        onClose={onOpenChangeProforma}
        onSuccess={(newProforma) => {
          refetch();
          if (newProforma) {
            setSelectedProformaForPdf(newProforma);
            onOpenPdf();
          }
        }}
        enterprise={activeEnterprise}
      />

      <ProformaPdfModal
        isOpen={isPdfOpen}
        onClose={onOpenChangePdf}
        proforma={selectedProformaForPdf}
      />

      <AlertDeleteProformaModal
        isOpen={isDeleteProformaOpen}
        onClose={onOpenChangeDeleteProforma}
        onSuccess={() => refetch()}
        proformaId={selectedProformaToDelete?.proformaId || null}
        proformaCode={selectedProformaToDelete?.code}
      />

      {/* LEFT PANEL: Master List */}
      <div className="w-full md:w-80 lg:w-96 flex flex-col gap-3 h-full bg-background border border-default-200/80 rounded-2xl p-3 shrink-0 shadow-sm">
        {/* Panel Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight">Empresas</h2>
            <Chip
              size="sm"
              color="primary"
              variant="flat"
              className="font-semibold"
            >
              {metadata?.totalItems || enterprises.length}
            </Chip>
          </div>

          <Tooltip content="Carga masiva desde CSV" color="primary">
            <Button
              size="sm"
              color="primary"
              variant="flat"
              onPress={onOpenUpload}
              className="font-semibold flex items-center gap-1"
            >
              <LuCloudUpload className="size-4" />
              <span>Carga Masiva</span>
            </Button>
          </Tooltip>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-2">
          <Input
            placeholder="Buscar por nombre o dirección..."
            value={search}
            onValueChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            startContent={<LuSearch className="text-default-400 size-4" />}
            isClearable
            onClear={() => setSearch("")}
            size="sm"
            radius="lg"
          />

          <div className="grid grid-cols-2 gap-2">
            <Select
              placeholder="Categoría"
              selectedKeys={selectedCategory ? [selectedCategory] : []}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setPage(1);
              }}
              size="sm"
              radius="lg"
              aria-label="Filtrar por categoría"
            >
              {categories.map((cat) => (
                <SelectItem
                  key={cat.categoryEnterpriseId.toString()}
                  textValue={cat.name}
                >
                  <div className="flex items-center gap-2">
                    <RenderLuIcon
                      name={cat.icon}
                      className="size-4 text-primary"
                    />
                    <span>{cat.name}</span>
                  </div>
                </SelectItem>
              ))}
            </Select>

            <Select
              placeholder="Seguimiento"
              selectedKeys={
                selectedTrackingStatus ? [selectedTrackingStatus] : []
              }
              onChange={(e) => {
                setSelectedTrackingStatus(e.target.value);
                setPage(1);
              }}
              size="sm"
              radius="lg"
              aria-label="Filtrar por estado de seguimiento"
            >
              <SelectItem key="PENDING" textValue="Pendiente">
                Pendiente
              </SelectItem>
              <SelectItem key="ANSWERED" textValue="Respondido">
                Respondido
              </SelectItem>
              <SelectItem key="IN_PROGRESS" textValue="En Progreso">
                En Progreso
              </SelectItem>
            </Select>
          </div>
        </div>

        {/* Enterprise List */}
        <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 gap-2">
              <Spinner size="md" color="primary" />
              <p className="text-xs text-default-400">Cargando empresas...</p>
            </div>
          ) : enterprises.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-default-400 gap-2">
              <LuBuilding2 className="size-8 text-default-300" />
              <p className="text-sm font-medium">No hay empresas encontradas</p>
            </div>
          ) : (
            enterprises.map((item) => {
              const isSelected =
                activeEnterprise?.enterpriseId === item.enterpriseId;
              return (
                <div
                  key={item.enterpriseId}
                  onClick={() => setSelectedEnterprise(item)}
                  className={`p-3 rounded-xl cursor-pointer transition-all duration-200 border text-left flex flex-col gap-1.5 ${
                    isSelected
                      ? "border-primary bg-primary-50/30 dark:bg-primary-950/20 shadow-sm"
                      : "border-default-100 hover:border-default-300 hover:bg-default-50/80"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold text-primary">
                      ID: {item.enterpriseId}
                    </span>
                    <div className="flex items-center gap-1">
                      {item.category && (
                        <Chip
                          size="sm"
                          variant="flat"
                          color="primary"
                          className="text-[10px] h-5 px-1.5"
                        >
                          <div className="flex items-center gap-1">
                            <RenderLuIcon
                              name={item.category.icon}
                              className="size-3"
                            />
                            <span>{item.category.name}</span>
                          </div>
                        </Chip>
                      )}
                      <Button
                        isIconOnly
                        size="sm"
                        variant="light"
                        color="danger"
                        className="h-7 w-7 min-w-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedEnterpriseToDelete(item);
                          onOpenDeleteEnterprise();
                        }}
                        aria-label="Eliminar empresa"
                      >
                        <LuTrash2 className="size-4 text-danger" />
                      </Button>
                    </div>
                  </div>

                  <h4 className="font-bold text-sm text-foreground line-clamp-1">
                    {item.name}
                  </h4>

                  <div className="flex items-center justify-between text-xs text-default-500">
                    <div className="flex items-center gap-1">
                      <LuStar className="size-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-medium text-foreground">
                        {item.stars || "0.0"}
                      </span>
                      <span>({item.reviewCount || 0})</span>
                    </div>

                    {item.trackings && item.trackings.length > 0 ? (
                      <Chip
                        size="sm"
                        color="success"
                        variant="dot"
                        className="text-[10px] border-none h-4"
                      >
                        Seguimiento ({item.trackings.length})
                      </Chip>
                    ) : (
                      <span className="text-[10px] text-default-400">
                        Sin seguimiento
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Pagination Controls */}
        {metadata && metadata.totalPages > 1 && (
          <div className="pt-2 border-t border-default-100 flex justify-center">
            <Pagination
              total={metadata.totalPages}
              page={page}
              onChange={setPage}
              size="sm"
              color="primary"
              variant="flat"
            />
          </div>
        )}
      </div>

      {/* RIGHT PANEL: Enterprise Details */}
      <div className="flex-1 h-full overflow-y-auto bg-background border border-default-200/80 rounded-2xl p-4 md:p-6 flex flex-col gap-5 shadow-sm">
        {activeEnterprise ? (
          <>
            {/* Header Profile Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-gradient-to-r from-primary-500/10 via-primary-500/5 to-transparent border border-primary/20">
              <div className="flex items-center gap-4">
                <Avatar
                  name={getInitials(activeEnterprise.name)}
                  className="w-14 h-14 text-lg font-bold bg-primary text-white shadow-md shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
                      {activeEnterprise.name}
                    </h2>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-default-500 mt-1">
                    <span className="font-mono font-semibold text-primary">
                      ID EMPRESA: {activeEnterprise.enterpriseId}
                    </span>
                    {activeEnterprise.category && (
                      <span className="flex items-center gap-1 font-medium bg-background px-2 py-0.5 rounded-full border border-default-200">
                        <RenderLuIcon
                          name={activeEnterprise.category.icon}
                          className="size-3 text-primary"
                        />
                        {activeEnterprise.category.name}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                {activeEnterprise.urlGoogleMaps && (
                  <Button
                    as="a"
                    href={activeEnterprise.urlGoogleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    color="primary"
                    variant="solid"
                    size="sm"
                    className="font-semibold shadow-sm flex items-center gap-1.5"
                  >
                    <LuExternalLink className="size-4" />
                    Google Maps
                  </Button>
                )}

                {activeEnterprise.phone && (
                  <>
                    <Button
                      color="success"
                      variant="solid"
                      size="sm"
                      onPress={onOpenWhatsapp}
                      className="font-semibold text-white bg-green-600 hover:bg-green-700 flex items-center gap-1.5 shadow-sm"
                    >
                      <FaWhatsapp className="size-4" />
                      WhatsApp
                    </Button>

                    <Button
                      as="a"
                      href={`tel:${activeEnterprise.phone}`}
                      color="secondary"
                      variant="flat"
                      size="sm"
                      className="font-semibold flex items-center gap-1.5"
                    >
                      <LuPhone className="size-4" />
                      Llamar
                    </Button>
                  </>
                )}

                <Button
                  color="warning"
                  variant="flat"
                  size="sm"
                  onPress={onOpenProforma}
                  className="font-semibold flex items-center gap-1.5"
                >
                  <LuFileText className="size-4" />
                  Cotizar
                </Button>

                <Button
                  isIconOnly
                  size="sm"
                  variant="flat"
                  color="primary"
                  onPress={onOpenUpdateEnterprise}
                  aria-label="Editar empresa"
                >
                  <LuPencil className="size-4" />
                </Button>

                <Button
                  isIconOnly
                  size="sm"
                  variant="flat"
                  color="danger"
                  onPress={() => {
                    setSelectedEnterpriseToDelete(activeEnterprise);
                    onOpenDeleteEnterprise();
                  }}
                  aria-label="Eliminar empresa"
                >
                  <LuTrash2 className="size-4" />
                </Button>
              </div>
            </div>

            {/* Content Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card 1: Información General */}
              <Card shadow="sm" className="border border-default-200/80">
                <CardHeader className="flex items-center gap-2 text-primary font-bold pb-2">
                  <LuBuilding2 className="size-5" />
                  <span>Información General</span>
                </CardHeader>
                <CardBody className="flex flex-col gap-3 text-sm pt-0">
                  <div>
                    <span className="text-xs uppercase text-default-400 font-semibold block">
                      Dirección
                    </span>
                    <div className="flex items-start gap-1.5 text-foreground font-medium mt-0.5">
                      <LuMapPin className="size-4 text-primary shrink-0 mt-0.5" />
                      <span>{activeEnterprise.address || "No registrada"}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1 border-t border-default-100">
                    <div>
                      <span className="text-xs uppercase text-default-400 font-semibold block">
                        Teléfono
                      </span>
                      <span className="font-medium text-foreground">
                        {activeEnterprise.phone || "No registrado"}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs uppercase text-default-400 font-semibold block">
                        Calificación
                      </span>
                      <div className="flex items-center gap-1 font-bold text-amber-500">
                        <LuStar className="size-4 fill-amber-400" />
                        <span>{activeEnterprise.stars || "0.0"}</span>
                        <span className="text-xs text-default-400 font-normal">
                          ({activeEnterprise.reviewCount || 0} reseñas)
                        </span>
                      </div>
                    </div>
                  </div>

                  {activeEnterprise.website && (
                    <div className="pt-1 border-t border-default-100">
                      <span className="text-xs uppercase text-default-400 font-semibold block">
                        Sitio Web
                      </span>
                      <a
                        href={activeEnterprise.website}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:underline font-medium text-xs truncate block"
                      >
                        {activeEnterprise.website}
                      </a>
                    </div>
                  )}
                </CardBody>
              </Card>

              {/* Card 2: Horarios de Atención */}
              <Card shadow="sm" className="border border-default-200/80">
                <CardHeader className="flex items-center justify-between text-primary font-bold pb-2">
                  <div className="flex items-center gap-2">
                    <LuClock className="size-5" />
                    <span>Horarios de Atención</span>
                  </div>
                  <Chip
                    size="sm"
                    variant="flat"
                    color="default"
                    className="text-xs"
                  >
                    {activeEnterprise.schedules?.length || 0} días
                  </Chip>
                </CardHeader>
                <CardBody className="pt-0">
                  {activeEnterprise.schedules &&
                  activeEnterprise.schedules.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                      {activeEnterprise.schedules.map((sched, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between bg-default-100/60 dark:bg-default-50 p-2 rounded-lg text-xs"
                        >
                          <span className="font-semibold capitalize text-foreground">
                            {sched.day || "Día"}
                          </span>
                          <span className="text-default-500 font-mono">
                            {sched.hours || "Sin horario"}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-default-400 italic">
                      No hay horarios registrados
                    </p>
                  )}
                </CardBody>
              </Card>
            </div>

            {/* Tabs Section for Trackings and Proformas */}
            <Card shadow="sm" className="border border-default-200/80 flex-1">
              <CardBody className="p-3 md:p-4 flex flex-col gap-4">
                <Tabs
                  aria-label="Gestión de CRM"
                  color="primary"
                  variant="underlined"
                  classNames={{
                    tabList: "gap-6 w-full border-b border-default-200/60 pb-0",
                    cursor: "w-full bg-primary",
                    tab: "max-w-fit px-0 h-10 text-base font-bold",
                    tabContent:
                      "group-data-[selected=true]:text-primary text-default-500",
                  }}
                >
                  {/* TAB 1: SEGUIMIENTOS */}
                  <Tab
                    key="trackings"
                    title={
                      <div className="flex items-center gap-2">
                        <LuActivity className="size-4" />
                        <span>Historial de Seguimientos</span>
                        <Chip
                          size="sm"
                          color="primary"
                          variant="flat"
                          className="font-bold text-xs"
                        >
                          {activeEnterprise.trackings?.length || 0}
                        </Chip>
                      </div>
                    }
                  >
                    <div className="pt-3 flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-bold text-foreground">
                            Línea de Tiempo de Contactos
                          </h3>
                          <p className="text-xs text-default-400">
                            Registro de interacciones y seguimiento comercial
                            con esta empresa.
                          </p>
                        </div>
                        <Button
                          size="sm"
                          color="primary"
                          variant="solid"
                          onPress={onOpenTracking}
                          className="font-semibold flex items-center gap-1.5 shadow-sm"
                        >
                          <LuPlus className="size-4" />
                          <span>Nuevo Seguimiento</span>
                        </Button>
                      </div>

                      {activeEnterprise.trackings &&
                      activeEnterprise.trackings.length > 0 ? (
                        <div className="flex flex-col gap-3 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-default-200/80">
                          {activeEnterprise.trackings.map((track) => {
                            const badge = getTrackingStatusBadge(track.status);
                            return (
                              <div
                                key={track.trackingId}
                                className="relative flex items-start gap-3 pl-1"
                              >
                                {/* Channel Avatar Icon */}
                                <div className="z-10 flex items-center justify-center w-8 h-8 rounded-full bg-background border-2 border-default-200 shadow-sm shrink-0">
                                  {getChannelIcon(track.channel)}
                                </div>

                                {/* Tracking Details Card */}
                                <div className="flex-1 p-3.5 rounded-2xl border border-default-200/70 bg-default-50/50 hover:border-default-300 transition-all flex flex-col gap-2">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                      <span className="font-bold text-sm text-foreground">
                                        {track.channel}
                                      </span>
                                      <Chip
                                        size="sm"
                                        color={
                                          track.answered ? "success" : "warning"
                                        }
                                        variant="flat"
                                        className="text-[11px] font-medium"
                                      >
                                        {track.answered
                                          ? "Respondido"
                                          : "Sin respuesta"}
                                      </Chip>
                                      <Chip
                                        size="sm"
                                        color={badge.color}
                                        variant="dot"
                                        className="text-[11px] font-semibold border-none"
                                      >
                                        {badge.label}
                                      </Chip>
                                    </div>

                                    <div className="flex items-center gap-2">
                                      <span className="text-xs text-default-400 font-mono flex items-center gap-1">
                                        <LuCalendar className="size-3" />
                                        {track.date
                                          ? new Date(
                                              track.date,
                                            ).toLocaleDateString("es-ES", {
                                              day: "numeric",
                                              month: "long",
                                              year: "numeric",
                                            })
                                          : "-"}
                                      </span>

                                      <div className="flex items-center gap-0.5 ml-1">
                                        <Button
                                          isIconOnly
                                          size="sm"
                                          variant="light"
                                          color="primary"
                                          className="h-7 w-7 min-w-0"
                                          onPress={() => {
                                            setSelectedTrackingToEdit(track);
                                            onOpenUpdateTracking();
                                          }}
                                        >
                                          <LuPencil className="size-3.5" />
                                        </Button>
                                        <Button
                                          isIconOnly
                                          size="sm"
                                          variant="light"
                                          color="danger"
                                          className="h-7 w-7 min-w-0"
                                          onPress={() => {
                                            setSelectedTrackingToDelete(
                                              track.trackingId,
                                            );
                                            onOpenDeleteTracking();
                                          }}
                                        >
                                          <LuTrash2 className="size-3.5" />
                                        </Button>
                                      </div>
                                    </div>
                                  </div>

                                  {track.notes && (
                                    <div className="text-xs text-default-700 bg-background/80 p-3 rounded-xl border border-default-100 prose prose-xs dark:prose-invert max-w-none">
                                      <span className="font-semibold text-default-400 block text-[10px] uppercase tracking-wider mb-1">
                                        Notas del contacto
                                      </span>
                                      <div
                                        dangerouslySetInnerHTML={{
                                          __html: track.notes,
                                        }}
                                      />
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-center text-default-400 gap-3 border border-dashed border-default-200 rounded-2xl bg-default-50/30">
                          <LuMessageSquare className="size-10 text-default-300" />
                          <div>
                            <p className="text-sm font-semibold text-foreground">
                              Sin seguimientos registrados
                            </p>
                            <p className="text-xs text-default-400 max-w-xs mt-0.5">
                              Empieza a registrar las llamadas, mensajes de
                              WhatsApp o reuniones sostenidas con este cliente.
                            </p>
                          </div>
                          <Button
                            size="sm"
                            color="primary"
                            variant="flat"
                            onPress={onOpenTracking}
                            className="font-semibold flex items-center gap-1.5 mt-1"
                          >
                            <LuPlus className="size-4" />
                            Registrar primer seguimiento
                          </Button>
                        </div>
                      )}
                    </div>
                  </Tab>

                  {/* TAB 2: PROFORMAS */}
                  <Tab
                    key="proformas"
                    title={
                      <div className="flex items-center gap-2">
                        <LuFileText className="size-4" />
                        <span>Proformas & Cotizaciones</span>
                        <Chip
                          size="sm"
                          color="primary"
                          variant="flat"
                          className="font-bold text-xs"
                        >
                          {activeEnterprise.proformas?.length || 0}
                        </Chip>
                      </div>
                    }
                  >
                    <div className="pt-3 flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-bold text-foreground">
                            Cotizaciones emitidas
                          </h3>
                          <p className="text-xs text-default-400">
                            Histórico de propuestas comerciales y proformas
                            enviadas a esta empresa.
                          </p>
                        </div>
                        <Button
                          size="sm"
                          color="primary"
                          variant="solid"
                          onPress={onOpenProforma}
                          className="font-semibold flex items-center gap-1.5 shadow-sm"
                        >
                          <LuPlus className="size-4" />
                          <span>Nueva Proforma</span>
                        </Button>
                      </div>

                      {activeEnterprise.proformas &&
                      activeEnterprise.proformas.length > 0 ? (
                        <div className="grid grid-cols-1 gap-3">
                          {activeEnterprise.proformas.map((prof, idx) => {
                            const badge = getProformaStatusBadge(
                              prof.status || "",
                            );
                            return (
                              <div
                                key={prof._id || prof.proformaId || idx}
                                className="p-4 rounded-2xl border border-default-200/80 bg-default-50/50 hover:border-primary/40 transition-all flex flex-col gap-3"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-default-100 pb-2.5">
                                  <div className="flex items-center gap-2.5">
                                    <span className="font-mono font-bold text-base text-primary bg-primary-50 dark:bg-primary-950/30 px-2.5 py-1 rounded-lg border border-primary-200/60">
                                      {prof.code}
                                    </span>
                                    <Chip
                                      size="sm"
                                      color={badge.color}
                                      variant="flat"
                                      className="font-semibold text-xs"
                                    >
                                      {badge.label}
                                    </Chip>
                                    <Button
                                      size="sm"
                                      color="primary"
                                      variant="flat"
                                      onPress={() => {
                                        setSelectedProformaForPdf(prof);
                                        onOpenPdf();
                                      }}
                                      className="font-semibold flex items-center gap-1.5 text-xs ml-1"
                                    >
                                      <LuFileText className="size-3.5" />
                                      <span>Ver PDF</span>
                                    </Button>
                                    <Button
                                      isIconOnly
                                      size="sm"
                                      variant="light"
                                      color="danger"
                                      className="h-7 w-7 min-w-0"
                                      onPress={() => {
                                        setSelectedProformaToDelete(prof);
                                        onOpenDeleteProforma();
                                      }}
                                      aria-label="Eliminar proforma"
                                    >
                                      <LuTrash2 className="size-3.5" />
                                    </Button>
                                  </div>

                                  <div className="flex items-center gap-4">
                                    <div className="text-right">
                                      <span className="text-[10px] text-default-400 uppercase tracking-wider block">
                                        Monto Total
                                      </span>
                                      <span className="text-base font-bold text-foreground font-mono">
                                        S/{" "}
                                        {(prof.total || 0).toLocaleString(
                                          "es-PE",
                                          {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                          },
                                        )}
                                      </span>
                                    </div>

                                    <div className="text-right text-xs text-default-400 font-mono border-l border-default-200 pl-3">
                                      {prof.issueDate && (
                                        <div>
                                          Emisión:{" "}
                                          <span className="text-foreground font-medium">
                                            {new Date(
                                              prof.issueDate,
                                            ).toLocaleDateString("es-ES", {
                                              day: "numeric",
                                              month: "short",
                                              year: "numeric",
                                            })}
                                          </span>
                                        </div>
                                      )}
                                      {prof.expirationDate && (
                                        <div>
                                          Vence:{" "}
                                          <span className="text-foreground font-medium">
                                            {new Date(
                                              prof.expirationDate,
                                            ).toLocaleDateString("es-ES", {
                                              day: "numeric",
                                              month: "short",
                                              year: "numeric",
                                            })}
                                          </span>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                {/* Items list */}
                                {prof.items && prof.items.length > 0 && (
                                  <div className="bg-background rounded-xl p-3 border border-default-100 flex flex-col gap-2">
                                    <span className="font-bold text-default-500 text-[10px] uppercase tracking-wider">
                                      Detalle de la propuesta (
                                      {prof.items.length} ítems)
                                    </span>
                                    <div className="flex flex-col gap-1.5 divide-y divide-default-100/60">
                                      {prof.items.map((item, itemIdx) => (
                                        <div
                                          key={itemIdx}
                                          className="flex items-center justify-between text-xs pt-1.5 first:pt-0"
                                        >
                                          <div className="flex items-center gap-2">
                                            <span className="font-bold text-primary bg-primary-50 px-1.5 py-0.5 rounded text-[11px]">
                                              {item.quantity}x
                                            </span>
                                            <span className="text-foreground font-medium">
                                              {item.description}
                                            </span>
                                          </div>
                                          <div className="flex items-center gap-3 font-mono text-xs">
                                            <span className="text-default-400 text-[11px]">
                                              (S/{" "}
                                              {(item.unitPrice || 0).toFixed(2)}{" "}
                                              c/u)
                                            </span>
                                            <span className="font-semibold text-foreground">
                                              S/ {(item.total || 0).toFixed(2)}
                                            </span>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {/* Subtotal & IGV breakdown footer */}
                                {(prof.subtotal !== undefined ||
                                  prof.igv !== undefined) && (
                                  <div className="flex items-center justify-end gap-4 text-xs text-default-500 font-mono px-1">
                                    {prof.subtotal !== undefined && (
                                      <span>
                                        Subtotal: S/ {prof.subtotal.toFixed(2)}
                                      </span>
                                    )}
                                    {prof.igv !== undefined && (
                                      <span>
                                        IGV (18%): S/ {prof.igv.toFixed(2)}
                                      </span>
                                    )}
                                  </div>
                                )}

                                {prof.notes && (
                                  <p className="text-xs text-default-600 bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200 p-2.5 rounded-xl italic">
                                    <span className="font-bold not-italic">
                                      Observación:{" "}
                                    </span>
                                    {prof.notes}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-center text-default-400 gap-3 border border-dashed border-default-200 rounded-2xl bg-default-50/30">
                          <LuFileText className="size-10 text-default-300" />
                          <div>
                            <p className="text-sm font-semibold text-foreground">
                              Sin proformas o cotizaciones registradas
                            </p>
                            <p className="text-xs text-default-400 max-w-xs mt-0.5">
                              Genera proformas formales con productos, precios,
                              IGV y fecha de vencimiento para enviar a este
                              cliente.
                            </p>
                          </div>
                          <Button
                            size="sm"
                            color="primary"
                            variant="flat"
                            onPress={onOpenProforma}
                            className="font-semibold flex items-center gap-1.5 mt-1"
                          >
                            <LuPlus className="size-4" />
                            Crear primera proforma
                          </Button>
                        </div>
                      )}
                    </div>
                  </Tab>
                </Tabs>
              </CardBody>
            </Card>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full py-20 text-center text-default-400 gap-3">
            <LuBuilding2 className="size-12 text-default-300" />
            <h3 className="text-lg font-semibold">Selecciona una empresa</h3>
            <p className="text-sm text-default-500 max-w-xs">
              Haz clic en cualquier empresa del listado de la izquierda para ver
              su información detallada.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
