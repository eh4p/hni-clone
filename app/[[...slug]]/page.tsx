import { getRoute, searchQuery } from "@/app/content/routes";

export const instant = false;

export async function generateMetadata({ params, searchParams }: PageProps<"/[[...slug]]">) {
  const { slug } = await params;
  const route = getRoute(slug);
  const query = slug?.[0] === "search" ? searchQuery(await searchParams) : "";
  return {
    title: query ? `You searched for ${query} - HNI Saudi Arabia` : route.title,
    description: route.description,
    icons: { icon: "/media/icon.png" },
  };
}

export default async function Page({ params, searchParams }: PageProps<"/[[...slug]]">) {
  const { slug } = await params;
  const { load, path } = getRoute(slug);
  const Content = await load();
  return <Content path={path} searchParams={searchParams} />;
}
