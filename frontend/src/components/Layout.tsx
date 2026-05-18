import { Toaster } from "@/components/ui/sonner";
import type { PropsWithChildren } from "react";

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-gray-200">
      <main className="mx-auto px-16-py-16">{children}</main>
      <Toaster />
    </div>
  );
}
