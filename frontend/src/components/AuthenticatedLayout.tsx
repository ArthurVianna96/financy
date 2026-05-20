import { Toaster } from "@/components/ui/sonner";
import type { PropsWithChildren } from "react";
import Header from "./Header";

export default function AuthenticatedLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-12">{children}</main>
      <Toaster />
    </div>
  );
}
