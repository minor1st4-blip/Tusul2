import { notFound } from "next/navigation";

import { isRouteKey } from "../route-keys";
import { RouteView } from "../route-view";

export default async function DynamicRoutePage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const routeKey = slug.join("/");

  if (!isRouteKey(routeKey)) {
    notFound();
  }

  return <RouteView routeKey={routeKey} />;
}
