import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { toast } from "sonner";
import { LoaderButton } from "@/components/custom/loader-button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { createCustomerAddress, updateCustomerAddress } from "@/lib/vendure";
import { useRouter } from "@tanstack/react-router";

const addressSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  company: z.string().optional(),
  streetLine1: z.string().min(1, "Address is required"),
  streetLine2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  province: z.string().min(1, "Province/State is required"),
  postalCode: z.string().min(1, "Postal code is required"),
  countryCode: z.string().min(1, "Country is required"),
  phoneNumber: z.string().optional(),
  defaultShippingAddress: z.boolean().optional(),
  defaultBillingAddress: z.boolean().optional(),
});

export type AddressData = z.infer<typeof addressSchema> & {
  id?: string;
  country?: { code: string };
};

interface AddressFormProps {
  address?: AddressData | null;
  availableCountries: { id: string; code: string; name: string }[];
  onSuccess: () => void;
}

export function AddressForm({
  address,
  availableCountries,
  onSuccess,
}: AddressFormProps) {
  const router = useRouter();

  const form = useForm({
    defaultValues: {
      fullName: address?.fullName || "",
      company: address?.company || "",
      streetLine1: address?.streetLine1 || "",
      streetLine2: address?.streetLine2 || "",
      city: address?.city || "",
      province: address?.province || "",
      postalCode: address?.postalCode || "",
      countryCode: address?.country?.code || "",
      phoneNumber: address?.phoneNumber || "",
      defaultShippingAddress: address?.defaultShippingAddress || false,
      defaultBillingAddress: address?.defaultBillingAddress || false,
    },
    validators: {
      onSubmit: addressSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        if (address?.id) {
          await updateCustomerAddress({ data: { ...value, id: address.id } });
          toast.success("Address updated successfully");
        } else {
          await createCustomerAddress({ data: value });
          toast.success("Address created successfully");
        }
        router.invalidate();
        onSuccess();
      } catch (error) {
        toast.error("Failed to save address");
        console.error(error);
      }
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className="space-y-4"
    >
      <form.Field
        name="fullName"
        children={(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>Full Name</FieldLabel>
            <Input
              id={field.name}
              name={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
            />
            {field.state.meta.errors && (
              <FieldError errors={field.state.meta.errors} />
            )}
          </Field>
        )}
      />

      <form.Field
        name="company"
        children={(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>Company (Optional)</FieldLabel>
            <Input
              id={field.name}
              name={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
            />
          </Field>
        )}
      />

      <form.Field
        name="streetLine1"
        children={(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>Address</FieldLabel>
            <Input
              id={field.name}
              name={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
            />
            {field.state.meta.errors && (
              <FieldError errors={field.state.meta.errors} />
            )}
          </Field>
        )}
      />

      <form.Field
        name="streetLine2"
        children={(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>Apartment, suite, etc.</FieldLabel>
            <Input
              id={field.name}
              name={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
            />
          </Field>
        )}
      />

      <div className="grid grid-cols-2 gap-4">
        <form.Field
          name="city"
          children={(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>City</FieldLabel>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              {field.state.meta.errors && (
                <FieldError errors={field.state.meta.errors} />
              )}
            </Field>
          )}
        />
        <form.Field
          name="province"
          children={(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>State / Province</FieldLabel>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              {field.state.meta.errors && (
                <FieldError errors={field.state.meta.errors} />
              )}
            </Field>
          )}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <form.Field
          name="postalCode"
          children={(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Postal Code</FieldLabel>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              {field.state.meta.errors && (
                <FieldError errors={field.state.meta.errors} />
              )}
            </Field>
          )}
        />
        <form.Field
          name="countryCode"
          children={(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Country</FieldLabel>
              <Select
                value={field.state.value}
                onValueChange={(val) => field.handleChange(val)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  {availableCountries.map((country) => (
                    <SelectItem key={country.id} value={country.code}>
                      {country.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {field.state.meta.errors && (
                <FieldError errors={field.state.meta.errors} />
              )}
            </Field>
          )}
        />
      </div>

      <form.Field
        name="phoneNumber"
        children={(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>Phone Number</FieldLabel>
            <Input
              id={field.name}
              name={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
            />
          </Field>
        )}
      />

      <div className="space-y-2">
        <form.Field
          name="defaultShippingAddress"
          children={(field) => (
            <div className="flex items-center space-x-2">
              <Checkbox
                id={field.name}
                checked={field.state.value}
                onCheckedChange={(checked) =>
                  field.handleChange(checked as boolean)
                }
              />
              <Label htmlFor={field.name}>
                Set as default shipping address
              </Label>
            </div>
          )}
        />
        <form.Field
          name="defaultBillingAddress"
          children={(field) => (
            <div className="flex items-center space-x-2">
              <Checkbox
                id={field.name}
                checked={field.state.value}
                onCheckedChange={(checked) =>
                  field.handleChange(checked as boolean)
                }
              />
              <Label htmlFor={field.name}>Set as default billing address</Label>
            </div>
          )}
        />
      </div>

      <div className="flex justify-end gap-2 mt-4">
        <LoaderButton isLoading={form.state.isSubmitting} type="submit">
          Save Address
        </LoaderButton>
      </div>
    </form>
  );
}
