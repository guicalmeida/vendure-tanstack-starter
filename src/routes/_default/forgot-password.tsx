import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { useForm } from "@tanstack/react-form";
import { requestPasswordReset } from "@/lib/vendure";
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

export const Route = createFileRoute("/_default/forgot-password")({
  head: () => ({
    meta: createBasicMeta("Forgot Password", "Reset your password.", true),
  }),
  component: ForgotPasswordComponent,
});

const formSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

function ForgotPasswordComponent() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm({
    defaultValues: {
      email: "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        await requestPasswordReset({ data: value.email });
        setIsSubmitted(true);
      } catch (error) {
        // We generally don't want to reveal if email exists or not, but for now we catch errors
        toast.error("An error occurred. Please try again.");
      }
    },
  });

  if (isSubmitted) {
    return (
      <section className="mt-24 flex items-center justify-center">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Check your email</CardTitle>
            <CardDescription>
              If an account exists for {form.getFieldValue("email")}, we have
              sent a password reset link.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Link
              to="/sign-in"
              className="w-full text-center text-sm font-medium text-primary underline underline-offset-4"
            >
              Back to Sign In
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
          <CardTitle>Forgot Password</CardTitle>
          <CardDescription>
            Enter your email address and we'll send you a link to reset your
            password.
          </CardDescription>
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
              name="email"
              children={(field) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="email"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    autoComplete="email"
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
              Send Reset Link
            </LoaderButton>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Link
            to="/sign-in"
            className="text-sm font-medium text-primary underline underline-offset-4"
          >
            Back to Sign In
          </Link>
        </CardFooter>
      </Card>
    </section>
  );
}
