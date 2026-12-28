import type { Metadata } from "next";
import { fetchDataFromAPI } from "@/lib/actions";
import ProjectLayout, { type ProjectPageProps } from "../../_components/ProjectLayout";

export default function Page(props: ProjectPageProps) {
  return <ProjectLayout {...props} kind="engineering" />;
}

export async function generateMetadata({ params, searchParams }: ProjectPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const { username } = await searchParams;
  const { id } = resolvedParams;

  const data = await fetchDataFromAPI(id, username);

  if (!data.data.length) {
    return {
      title: "Project Not Found",
      description: "The requested project could not be found.",
    };
  }

  const item = data.data[0];
  const cleanDescription =
    item.desc.replace(/<[^>]*>/g, "").substring(0, 160) + "...";

  return {
    title: `${item.judul} - Data Engineering Project`,
    description: cleanDescription,
    openGraph: {
      title: `${item.judul} - Data Engineering Project`,
      description: cleanDescription,
      images: typeof item.photo === "string" && item.photo ? [{ url: item.photo }] : [],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.judul} - Data Engineering Project`,
      description: cleanDescription,
      images: typeof item.photo === "string" && item.photo ? [item.photo] : [],
    },
  };
}
