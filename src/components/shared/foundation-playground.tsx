"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Bell, CheckCircle2, SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactInquirySchema, type ContactInquiryInput } from "@/lib/validation";

export function FoundationPlayground() {
  const [open, setOpen] = useState(false);

  const form = useForm<ContactInquiryInput>({
    resolver: zodResolver(contactInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  const onSubmit = (values: ContactInquiryInput) => {
    toast.success("Validation passed", {
      description: `Schema verified payload for ${values.name} (${values.email}).`,
      icon: <CheckCircle2 className="size-4" aria-hidden="true" />,
    });
    form.reset();
    setOpen(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" size="lg" className="rounded-full px-5">
            <SlidersHorizontal className="mr-2 size-4" aria-hidden="true" />
            Test Form
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md" data-lenis-prevent>
          <DialogHeader>
            <DialogTitle>Schema Validation Check</DialogTitle>
            <DialogDescription>
              Demonstrates Radix Dialog, React Hook Form, Zod v4 validation, and Sonner toast
              notifications without sending data externally.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="check-name">Name</Label>
              <Input
                id="check-name"
                placeholder="Ada Lovelace"
                aria-invalid={!!form.formState.errors.name}
                {...form.register("name")}
              />
              {form.formState.errors.name ? (
                <p className="text-destructive text-xs">{form.formState.errors.name.message}</p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="check-email">Email</Label>
              <Input
                id="check-email"
                type="email"
                placeholder="ada@example.com"
                aria-invalid={!!form.formState.errors.email}
                {...form.register("email")}
              />
              {form.formState.errors.email ? (
                <p className="text-destructive text-xs">{form.formState.errors.email.message}</p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="check-message">Message</Label>
              <Textarea
                id="check-message"
                placeholder="Write at least 10 characters to test Zod validation..."
                rows={3}
                aria-invalid={!!form.formState.errors.message}
                {...form.register("message")}
              />
              {form.formState.errors.message ? (
                <p className="text-destructive text-xs">{form.formState.errors.message.message}</p>
              ) : null}
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Validate Payload</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Button
        variant="ghost"
        size="lg"
        className="rounded-full px-4"
        onClick={() =>
          toast.info("Toast notification active", {
            description: "Sonner is configured globally in the root layout.",
          })
        }
      >
        <Bell className="mr-2 size-4" aria-hidden="true" />
        Toast
      </Button>
    </div>
  );
}
