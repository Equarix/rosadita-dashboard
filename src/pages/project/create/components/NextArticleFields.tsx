import { useAuth } from "@/components/providers/AuthContext";
import type { ApiResponse, ResponseBlog } from "@/interface/response.interface";
import { instance } from "@/libs/axios";
import { Input, Select, SelectItem } from "@heroui/react";
import { useQuery } from "@tanstack/react-query";
import { useFormContext } from "react-hook-form";

interface NextArticleFieldsProps {
  index: number;
  getError: (path: string) => unknown;
}

export function NextArticleFields({ index, getError }: NextArticleFieldsProps) {
  const { token } = useAuth();
  const { register, watch, setValue } = useFormContext();
  const basePath = `components.${index}.nextArticleComponent`;
  const currentUrl = watch(`${basePath}.articleUrl`) || "";

  const { data: blogsData, isLoading } = useQuery<ApiResponse<ResponseBlog[]>>({
    queryKey: ["blogs"],
    queryFn: async () => {
      const res = await instance.get("/blogs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    },
    enabled: Boolean(token),
  });

  const blogs = blogsData?.body || [];
  const matchedBlog = blogs.find(
    (b) =>
      currentUrl.endsWith(`/blog/detalle/${b.blogSlug}`) ||
      currentUrl === `/blog/detalle/${b.blogSlug}`,
  );

  const handleSelectBlog = (blogId: string) => {
    const selected = blogs.find((b) => b._id === blogId);
    if (!selected) return;

    setValue(`${basePath}.title`, selected.blogName, { shouldDirty: true });
    if (!watch(`${basePath}.header`)) {
      setValue(`${basePath}.header`, "Siguiente Artículo", {
        shouldDirty: true,
      });
    }
    if (!watch(`${basePath}.buttonText`)) {
      setValue(`${basePath}.buttonText`, "Leer Artículo", { shouldDirty: true });
    }
    setValue(`${basePath}.articleUrl`, `/blog/detalle/${selected.blogSlug}`, {
      shouldDirty: true,
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <Select
        label="Conectar con página del Blog"
        placeholder={isLoading ? "Cargando artículos..." : "Selecciona un artículo del blog"}
        isLoading={isLoading}
        selectedKeys={matchedBlog ? [matchedBlog._id] : []}
        onSelectionChange={(keys) => {
          const id = Array.from(keys)[0] as string;
          if (id) handleSelectBlog(id);
        }}
      >
        {blogs.map((blog) => (
          <SelectItem key={blog._id} textValue={blog.blogName}>
            <div className="flex flex-col">
              <span className="text-sm font-medium">{blog.blogName}</span>
              <span className="text-xs text-default-400">
                /blog/detalle/{blog.blogSlug}
              </span>
            </div>
          </SelectItem>
        ))}
      </Select>

      <Input
        label="Título"
        {...register(`${basePath}.title`)}
        errorMessage={getError("nextArticleComponent.title") as string}
      />
      <Input
        label="Header"
        {...register(`${basePath}.header`)}
        errorMessage={getError("nextArticleComponent.header") as string}
      />
      <Input
        label="Texto Botón"
        {...register(`${basePath}.buttonText`)}
        errorMessage={getError("nextArticleComponent.buttonText") as string}
      />
      <Input
        label="URL Artículo/Proyecto"
        {...register(`${basePath}.articleUrl`)}
        errorMessage={getError("nextArticleComponent.articleUrl") as string}
      />
    </div>
  );
}
