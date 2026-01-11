import { createFileRoute } from "@tanstack/react-router";
import { createBasicMeta } from "@/lib/metadata";
import { AddressBook } from "@/components/custom/account/address-book";
import { useAuth } from "@/hooks/use-auth";
import { Route as AccountRoute } from "@/routes/_account/route";

export const Route = createFileRoute("/_account/account/addresses")({
  head: () => ({
    meta: createBasicMeta(
      "Address Book",
      "Manage your shipping and billing addresses.",
      true,
    ),
  }),
  component: AddressBookComponent,
});

function AddressBookComponent() {
  const { activeCustomer } = useAuth();
  const { availableCountries } = AccountRoute.useLoaderData();

  return (
    <div className="py-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Address Book</h1>
        <p className="mt-2 text-sm text-gray-500">
          Manage your shipping and billing addresses.
        </p>
      </div>
      <AddressBook
        customer={activeCustomer}
        availableCountries={availableCountries}
      />
    </div>
  );
}
