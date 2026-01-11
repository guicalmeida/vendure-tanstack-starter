import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { useForm } from "@tanstack/react-form";
import { resetPassword } from "@/lib/vendure";
import { LoaderButton } from "@/components/custom/loader-button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createBasicMeta } from "@/lib/metadata";

const resetPasswordSearchSchema = z.object({
  token: z.string(),
});

export const Route = createFileRoute("/_default/reset-password")({
  validateSearch: resetPasswordSearchSchema,
  head: () => ({
    meta: createBasicMeta(
      "Reset Password",
      "Set a new password for your account.",
      true,
    ),
  }),
  component: ResetPasswordComponent,
});

const formSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

function ResetPasswordComponent() {
  const { token } = Route.useSearch();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        await resetPassword({ data: { token, password: value.password } });
        setIsSuccess(true);
        toast.success("Password reset successfully");
        // Redirect to account after short delay
        setTimeout(() => {
          navigate({ to: "/account" });
        }, 2000);
      } catch (error: any) {
        toast.error(error.message || "Failed to reset password");
      }
    },
  });

  if (isSuccess) {
    return (
      <section className="mt-24 flex items-center justify-center">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Password Reset Successful</CardTitle>
            <CardDescription>
              Your password has been updated. You will be redirected to your
              account shortly.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Link
              to="/account"
              className="w-full text-center text-sm font-medium text-primary underline underline-offset-4"
            >
              Go to Account
            </Link>
          </CardFooter>
        </Card>
      </section>
    );
  }

  return (
    <section className="mt-24 flex items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Reset Password</CardTitle>
          <CardDescription>Enter your new password below.</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="space-y-4"
          >
            <form.Field
              name="password"
              children={(field) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>New Password</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="password"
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
              name="confirmPassword"
              children={(field) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="password"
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
            <LoaderButton
              isLoading={form.state.isSubmitting}
              className="w-full"
              type="submit"
            >
              Reset Password
            </LoaderButton>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
