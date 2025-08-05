import React from 'react'
import { User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import painterImage from '../assets/painter.png'

const LoginScreen = () => {
  return (
    <div className="min-h-screen flex">
      {/* Seção Esquerda - Bem-vindo */}
      <div className="flex-1 flex flex-col justify-center items-start px-16 text-white relative" 
           style={{ backgroundColor: '#1a2b4d' }}>
        <div className="max-w-md z-10">
          <h1 className="text-5xl font-bold mb-4 leading-tight">Bem-vindo</h1>
          <div className="flex items-center mb-2">
            <h2 className="text-4xl font-bold mr-4">ao Z-TINTAS</h2>
            <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center">
              <div className="w-6 h-4 bg-gray-400 rounded-sm"></div>
            </div>
          </div>
          <p className="text-lg mb-8 tracking-wider">MANIPULAÇÃO DE PIGMENTOS</p>
        </div>
        
        {/* Imagem do pintor */}
        <div className="absolute bottom-0 left-16 w-80 h-96">
          <img 
            src={painterImage} 
            alt="Pintor profissional" 
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Seção Direita - Formulário de Login */}
      <div className="flex-1 flex items-center justify-center" 
           style={{ backgroundColor: '#f5f5f5' }}>
        <div className="bg-white rounded-3xl p-8 w-96 shadow-lg relative">
          {/* Ícone de usuário no topo */}
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
            <div className="rounded-full p-4 shadow-lg" 
                 style={{ backgroundColor: '#3498db' }}>
              <User className="w-8 h-8 text-white" />
            </div>
          </div>
          
          {/* Conteúdo do formulário */}
          <div className="pt-8">
            <h3 className="text-3xl font-bold text-center mb-8" 
                style={{ color: '#333333' }}>Login</h3>
            
            <div className="space-y-6">
              {/* Campo Matrícula */}
              <div>
                <label className="block text-sm font-medium mb-2" 
                       style={{ color: '#333333' }}>
                  Matrícula
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 text-white rounded-full placeholder-blue-300 focus:outline-none focus:ring-2 border-0"
                  style={{ backgroundColor: '#1a2b4d', focusRingColor: '#3498db' }}
                  placeholder=""
                />
              </div>
              
              {/* Campo Senha */}
              <div>
                <label className="block text-sm font-medium mb-2" 
                       style={{ color: '#333333' }}>
                  Senha
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-3 text-white rounded-full placeholder-blue-300 focus:outline-none focus:ring-2 border-0"
                  style={{ backgroundColor: '#1a2b4d', focusRingColor: '#3498db' }}
                  placeholder=""
                />
              </div>
              
              {/* Link Esqueceu sua senha */}
              <div className="text-right">
                <a href="#" className="text-sm hover:underline" 
                   style={{ color: '#333333' }}>
                  Esqueceu sua senha?
                </a>
              </div>
              
              {/* Botão Entrar */}
              <Button 
                className="w-full text-white py-3 rounded-full text-lg font-medium hover:opacity-90 transition-opacity border-0"
                style={{ backgroundColor: '#1a2b4d' }}
              >
                Entrar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginScreen

