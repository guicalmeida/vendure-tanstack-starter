import { useState } from "react";
import { Plus, Pencil, Trash2, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { deleteCustomerAddress } from "@/lib/vendure";
import { AddressForm, type AddressData } from "./address-form";
import type { ResultOf } from "gql.tada";
import type { activeCustomerFragment } from "@/lib/vendure/queries/active-customer";

interface AddressBookProps {
  customer: ResultOf<typeof activeCustomerFragment> | null;
  availableCountries: { id: string; code: string; name: string }[];
}

export function AddressBook({
  customer,
  availableCountries,
}: AddressBookProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<AddressData | null>(
    null,
  );
  const router = useRouter();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this address?")) {
      try {
        await deleteCustomerAddress({ data: id });
        toast.success("Address deleted successfully");
        router.invalidate();
      } catch (_error) {
        toast.error("Failed to delete address");
      }
    }
  };

  const addresses = customer?.addresses || [];

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Dialog
          open={isOpen}
          onOpenChange={(open) => {
            setIsOpen(open);
            if (!open) setEditingAddress(null);
          }}
        >
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add New Address
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingAddress ? "Edit Address" : "Add New Address"}
              </DialogTitle>
            </DialogHeader>
            <AddressForm
              address={editingAddress}
              availableCountries={availableCountries}
              onSuccess={() => setIsOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {addresses.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          <MapPin className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No addresses
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Get started by creating a new address.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {addresses.map((address) => (
            <Card key={address.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-base font-semibold">
                    {address.fullName}
                  </CardTitle>
                  <div className="flex gap-2">
                    {address.defaultShippingAddress && (
                      <Badge variant="secondary">Default Shipping</Badge>
                    )}
                    {address.defaultBillingAddress && (
                      <Badge variant="outline">Default Billing</Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-gray-600 space-y-1">
                {address.company && <p>{address.company}</p>}
                <p>{address.streetLine1}</p>
                {address.streetLine2 && <p>{address.streetLine2}</p>}
                <p>
                  {address.city}, {address.province} {address.postalCode}
                </p>
                <p>{address.country.name}</p>
                {address.phoneNumber && (
                  <p className="mt-2">{address.phoneNumber}</p>
                )}
              </CardContent>
              <CardFooter className="flex justify-end gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setEditingAddress(address);
                    setIsOpen(true);
                  }}
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => handleDelete(address.id)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
