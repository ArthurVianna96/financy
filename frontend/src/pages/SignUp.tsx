import { Lock, LogIn, Mail, User } from "lucide-react";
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
import { useAuthStore } from "@/stores/auth";
import { useState } from "react";
import { toast } from "sonner";

export default function SignUp() {
  const signup = useAuthStore((state) => state.signup);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const signupMutate = await signup({
        name,
        email,
        password,
      });
      if (signupMutate) {
        toast.success("Cadastro realizado com sucesso");
      }
    } catch (error) {
      toast.error("Error ao realizar cadastro");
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
            Criar conta
          </CardTitle>
          <CardDescription className="mt-1 text-sm text-gray-500">
            Comece a controlar suas finanças ainda hoje
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <InputField
              id="name"
              label="Nome completo"
              placeholder="Seu nome completo"
              icon={User}
              required
              onchange={(e) => setName(e.target.value)}
            />
            <InputField
              id="email"
              label="E-mail"
              type="email"
              placeholder="mail@exemplo.com"
              icon={Mail}
              required
              onchange={(e) => setEmail(e.target.value)}
            />
            <InputField
              id="password"
              label="Senha"
              type="password"
              placeholder="Digite sua senha"
              icon={Lock}
              required
              onchange={(e) => setPassword(e.target.value)}
            />

            <Button
              type="submit"
              className="w-full text-sm"
              onSubmit={handleSubmit}
              disabled={loading}
            >
              Cadastrar
            </Button>
          </form>

          <Divider />

          <p className="text-center text-sm text-gray-500 mb-4">
            Já tem conta?
          </p>
          <Button asChild variant="outline" className="w-full text-sm">
            <Link to="/login">
              <LogIn />
              Fazer login
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
