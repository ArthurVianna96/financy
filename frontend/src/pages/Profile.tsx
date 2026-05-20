import { LogOut, Mail, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { InputField } from "@/components/auth/InputField";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { getInitials } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth";

export default function Profile() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const updateUser = useAuthStore((state) => state.updateUser);

  const [name, setName] = useState(user?.name ?? "");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updateMutate = await updateUser({ name });

      if (updateMutate) {
        toast.success("Alterações salvas");
      }
    } catch {
      toast.error("Não foi possível salvar as alterações");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Você saiu da sua conta");
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <Card className="rounded-xl p-4 py-8 gap-8">
        <CardHeader className="flex flex-col items-center gap-6 text-center">
          <Avatar size="lg" className="size-16">
            <AvatarFallback className="bg-gray-300 text-base text-gray-700">
              {getInitials(user?.name)}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <p className="text-base font-bold text-gray-800">
              {user?.name ?? "Sua conta"}
            </p>
            <p className="text-sm text-gray-500">{user?.email ?? "—"}</p>
          </div>
        </CardHeader>

        <div className="mx-4 h-px bg-gray-200" />

        <CardContent className="space-y-6">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <InputField
              id="name"
              label="Nome completo"
              icon={User}
              value={name}
              onchange={(e) => setName(e.target.value)}
              required
            />
            <InputField
              id="email"
              label="E-mail"
              type="email"
              icon={Mail}
              value={user?.email ?? ""}
              disabled
              helperText="O e-mail não pode ser alterado"
            />

            <Button
              type="submit"
              className="w-full text-sm"
              disabled={loading || !name.trim() || name === user?.name}
            >
              Salvar alterações
            </Button>
          </form>

          <Button
            type="button"
            variant="outline"
            className="w-full text-sm"
            onClick={handleLogout}
          >
            <LogOut className="text-danger hover:text-danger" />
            Sair da conta
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
