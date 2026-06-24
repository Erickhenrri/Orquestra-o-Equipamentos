"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, User, Workflow } from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-[#050B14] overflow-hidden">
      
      {/* TEXTURA DE FUNDO: Grid SVG com opacidade bem baixa */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03]" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm20 20h20v20H20V20zM0 20h20v20H0V20z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`
        }}
      />
      
      {/* MÁSCARA DO FUNDO: Gradiente para escurecer as bordas do grid e focar no centro */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#050B14_70%)]"></div>

      {/* CONTAINER DO FORMULÁRIO (com efeito de vidro / blur) */}
      <div className="relative z-10 w-full max-w-md p-8 space-y-8 bg-[#0A1526]/80 backdrop-blur-md border border-slate-800 rounded-2xl shadow-2xl">
        
        {/* LOGO E CABEÇALHO */}
        <div className="text-center space-y-5">
          {/* Símbolo da Logo */}
          <div className="flex justify-center">
            <div className="p-3.5 bg-[#0284C7]/10 rounded-xl border border-[#0284C7]/30 shadow-[0_0_20px_rgba(2,132,199,0.15)] ring-1 ring-white/5">
              <Workflow className="w-8 h-8 text-[#38BDF8]" />
            </div>
          </div>
          
          {/* Textos da Logo */}
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Orquestração
            </h1>
            <p className="text-xs font-medium text-[#38BDF8] uppercase tracking-widest">
              Centro Operacional
            </p>
          </div>
        </div>

        {/* FORMULÁRIO */}
        <form onSubmit={handleLogin} className="space-y-6 mt-4">
          <div className="space-y-4">
            
            {/* Campo Usuário */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-slate-500 group-focus-within:text-[#38BDF8] transition-colors" />
              </div>
              <input
                type="text"
                required
                placeholder="Usuário"
                className="w-full pl-10 pr-3 py-3 bg-[#050B14]/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all"
              />
            </div>

            {/* Campo Senha */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-slate-500 group-focus-within:text-[#38BDF8] transition-colors" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="Senha"
                className="w-full pl-10 pr-12 py-3 bg-[#050B14]/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all"
              />
              
              {/* Botão de visualizar senha */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-[#38BDF8] transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Botão Entrar */}
          <button
            type="submit"
            className="w-full py-3 px-4 bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold rounded-lg shadow-lg hover:shadow-[#0284C7]/25 transition-all duration-200 flex items-center justify-center gap-2"
          >
            Acessar Sistema
          </button>
        </form>
      </div>
    </main>
  );
}