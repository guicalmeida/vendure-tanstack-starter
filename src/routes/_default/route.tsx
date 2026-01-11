import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Navbar } from "@/components/custom/layout/navbar";
import { getAvailableCountries, getMenu } from "@/lib/vendure";

export const Route = createFileRoute("/_default")({
  loader: async () => {
    const [menu, availableCountries] = await Promise.all([
      getMenu(),
      getAvailableCountries(),
    ]);

    return {
      menu,
      availableCountries,
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { menu, availableCountries } = Route.useLoaderData();

  return (
    <div>
      <Navbar menu={menu} availableCountries={availableCountries} />
      <Outlet />
    </div>
  );
}
