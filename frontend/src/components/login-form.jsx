"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function LoginForm({ className, ...props }) {
  // 1. Estados para capturar o que o usuário digita
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  
  const router = useRouter()

  // 2. Função que dispara o login
  const handleLogin = async (e) => {
    e.preventDefault() // Impede a página de recarregar
    setLoading(true)
    setError("")

    try {
      // IMPORTANTE: URL com /api e porta do seu backend
      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({ 
          email: email, 
          password: password 
        }),
      })

      const data = await response.json()

      if (response.ok) {
        // Sucesso! Guardamos o token e redirecionamos
        console.log("Login bem-sucedido:", data)
        localStorage.setItem("token", data.token) 
        
        // Altere para a rota da sua página de livros/dashboard
        router.push("/livros") 
      } else {
        // Se o back retornar 401 ou 400, cai aqui
        setError(data.message || "Credenciais inválidas. Verifique seu e-mail e senha.")
      }
    } catch (err) {
      console.error("Erro ao conectar:", err)
      setError("Não foi possível conectar ao servidor. O back-end está rodando?")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleLogin} className={cn("flex flex-col gap-8", className)} {...props}>
      <FieldGroup className="gap-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight">O Poder do Conhecimento</h1>
          <p className="text-lg text-balance text-muted-foreground">
            Acesse sua conta para explorar a Alexandria.
          </p>
        </div>

        {/* Exibição de erro caso as credenciais estejam erradas */}
        {error && (
          <div className="bg-destructive/10 p-3 rounded-md border border-destructive/20">
            <p className="text-destructive text-center text-sm font-medium">{error}</p>
          </div>
        )}

        <Field className="gap-3">
          <FieldLabel htmlFor="email" className="text-xl">E-mail</FieldLabel>
          <Input 
            id="email" 
            type="email" 
            placeholder="exemplo@email.com" 
            required 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-background h-12 text-lg" 
          />
        </Field>

        <Field className="gap-3">
          <div className="flex items-center">
            <FieldLabel htmlFor="password" className="text-xl">Senha</FieldLabel>
            <a href="#" className="ml-auto text-base underline-offset-4 hover:underline">
              Esqueceu a senha?
            </a>
          </div>
          <Input 
            id="password" 
            type="password" 
            required 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-background h-12 text-lg" 
          />
        </Field>

        <Field>
          <Button type="submit" disabled={loading} className="h-13 text-xl w-full">
            {loading ? "Verificando acervo..." : "Entrar na Biblioteca"}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  )
}