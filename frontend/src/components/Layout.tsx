import { Toaster } from "@/components/ui/sonner";
import type { PropsWithChildren } from "react";

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-gray-100">
      <main className="mx-auto max-w-7xl px-6">{children}</main>
      <Toaster />
    </div>
  );
}
