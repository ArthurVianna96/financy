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

export default function SignUp() {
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
          <form
            className="space-y-6"
            onSubmit={(event) => event.preventDefault()}
          >
            <InputField
              id="name"
              label="Nome completo"
              placeholder="Seu nome completo"
              icon={User}
            />
            <InputField
              id="email"
              label="E-mail"
              type="email"
              placeholder="mail@exemplo.com"
              icon={Mail}
            />
            <InputField
              id="password"
              label="Senha"
              type="password"
              placeholder="Digite sua senha"
              icon={Lock}
            />

            <Button
              type="submit"
              className="w-full text-sm"
              onSubmit={(e) => e.preventDefault()}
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
