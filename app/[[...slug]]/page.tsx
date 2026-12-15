import { getRoute, searchQuery } from "@/app/content/routes";

export const instant = false;

export async function generateMetadata({ params, searchParams }: PageProps<"/[[...slug]]">) {
  const { slug } = await params;
  const route = getRoute(slug);
  const query = slug?.[0] === "search" ? searchQuery(await searchParams) : "";
  return {
    title: query ? `You searched for ${query} - HNI UAE` : route.title,
    description: route.description,
    icons: { icon: "/media/icon.png" },
  };
}

export default async function Page({ params, searchParams }: PageProps<"/[[...slug]]">) {
  const { slug } = await params;
  const Content = await getRoute(slug).load();
  return <Content searchParams={searchParams} />;
}
