import { Lock, Mail, UserPlus2 } from "lucide-react";
import { Link } from "react-router-dom";

import logo from "@/assets/Logo.svg";
import { Divider } from "@/components/auth/Divider";
import { InputField } from "@/components/auth/InputField";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/stores/auth";
import { useState } from "react";
import { toast } from "sonner";

export default function Login() {
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const loginMutate = await login({ email, password });

      if (loginMutate) {
        toast.success("Login efetuado com sucesso");
      }
    } catch (error) {
      toast.error("Erro ao efetuar login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4 py-10">
      <img src={logo} alt="Financy" className="mb-8 h-8 w-auto" />

      <Card className="w-full max-w-md rounded-xl p-4 py-8">
        <CardHeader className="text-center mb-4">
          <CardTitle className="text-xl font-bold text-gray-800">
            Fazer login
          </CardTitle>
          <CardDescription className="mt-1 text-sm text-gray-500">
            Entre na sua conta para continuar
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <InputField
              id="email"
              label="E-mail"
              type="email"
              placeholder="mail@exemplo.com"
              icon={Mail}
              onchange={(e) => setEmail(e.target.value)}
              required
            />
            <InputField
              id="password"
              label="Senha"
              type="password"
              placeholder="Digite sua senha"
              icon={Lock}
              onchange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2 text-sm text-gray-600">
                <Input
                  type="checkbox"
                  className="size-4 rounded border-gray-300 accent-primary"
                />
                Lembrar-me
              </Label>
              <Link
                to="#"
                className="text-sm font-medium text-primary hover:underline"
              >
                Recuperar senha
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full text-sm"
              onSubmit={handleSubmit}
              disabled={loading}
            >
              Entrar
            </Button>
          </form>

          <Divider />

          <p className="text-center text-sm text-gray-500 mb-4">
            Ainda não tem uma conta?
          </p>
          <Button asChild variant="outline" className="w-full text-sm">
            <Link to="/signup">
              <UserPlus2 />
              Criar conta
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
