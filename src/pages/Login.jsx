import React, { useState } from 'react'

export default function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false)
  const [isForgotPassword, setIsForgotPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  // Estado do formulário de login
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  })

  // Estado do formulário de registro
  const [registerData, setRegisterData] = useState({
    nome: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  // Estado do formulário de recuperação
  const [forgotEmail, setForgotEmail] = useState('')

  // HANDLE LOGIN
  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))

      if (loginData.email === 'admin@escola.com' && loginData.password === '123456') {
        if (onLogin) onLogin()
      } else {
        setError('Credenciais inválidas. Verifique seu email e senha.')
      }
    } catch (err) {
      setError('Erro ao conectar com o servidor. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  // HANDLE REGISTER
  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (registerData.password !== registerData.confirmPassword) {
      setError('As senhas não coincidem!')
      return
    }

    if (registerData.password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres!')
      return
    }

    setLoading(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess('Cadastro realizado! Faça login para acessar o sistema.')
      setIsRegister(false)
      setRegisterData({ nome: '', email: '', password: '', confirmPassword: '' })
    } catch (err) {
      setError('Erro ao criar conta. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  // HANDLE FORGOT PASSWORD
  const handleForgotPassword = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess('Instruções de recuperação enviadas para seu e-mail.')
      setIsForgotPassword(false)
      setForgotEmail('')
    } catch (err) {
      setError('Erro ao enviar recuperação. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  // RESETAR PARA LOGIN
  const resetToLogin = () => {
    setIsRegister(false)
    setIsForgotPassword(false)
    setError('')
    setSuccess('')
  }

  // LOGOTIPO PROFISSIONAL SEM IMAGEM (Apenas Texto + Ícone SVG)
  const LogoSection = ({ title, subtitle }) => (
    <div className="text-center mb-10 animate-fade-in-down">
      <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg shadow-blue-500/30">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.499 5.125 50.73 50.73 0 00-2.658.813m-15.482 0A50.57 50.57 0 0112 13.489a50.57 50.57 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
        </svg>
      </div>
      <h1 className="text-3xl font-bold text-white tracking-wide">{title}</h1>
      <p className="text-[#8a9bb5] text-sm mt-2 font-light tracking-wider">{subtitle}</p>
      <div className="w-12 h-1 bg-gradient-to-r from-[#4a8ab5] to-[#6ab0d5] mx-auto mt-3 rounded-full"></div>
    </div>
  )

  // TELA DE LOGIN
  if (!isRegister && !isForgotPassword) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a1628] p-4 font-sans">
        <div className="w-full max-w-[420px] relative">

          <LogoSection title="Gestão Escolar" subtitle="Sistema Administrativo Profissional" />

          {/* Card de Login */}
          <div className="bg-[#112240] rounded-2xl p-8 border border-[#1a3050] shadow-2xl shadow-black/30 animate-fade-in">
            <form onSubmit={handleLogin} className="space-y-6">

              {/* Alerta de Erro/Sucesso */}
              <div className="h-12">
                {error && (
                  <div className="bg-[#2a1520] border-l-4 border-red-500 text-[#f0a0b0] px-4 py-3 rounded-r-lg text-sm flex items-center gap-2 shadow-lg">
                    <span className="text-lg">⚠️</span> {error}
                  </div>
                )}
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-[#8a9bb5] mb-1.5">E-mail Institucional</label>
                  <input
                    type="email"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a1628] border border-[#1a3050] rounded-lg text-white placeholder-[#4a6080] focus:outline-none focus:ring-2 focus:ring-[#4a8ab5] focus:border-transparent transition-all duration-200"
                    placeholder="seu@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#8a9bb5] mb-1.5">Senha</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0a1628] border border-[#1a3050] rounded-lg text-white placeholder-[#4a6080] focus:outline-none focus:ring-2 focus:ring-[#4a8ab5] focus:border-transparent transition-all duration-200 pr-12"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4a6080] hover:text-[#8a9bb5] transition-colors"
                    >
                      {showPassword ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-[#4a8ab5] hover:bg-[#5a9ac5] text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-[#4a8ab5]/20 hover:shadow-[#4a8ab5]/40 disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Autenticando...</span>
                    </>
                  ) : 'Acessar Sistema'}
                </button>

                <div className="flex flex-col items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsForgotPassword(true)}
                    className="text-sm text-[#6a8aa5] hover:text-[#8a9bb5] transition-colors"
                  >
                    Esqueceu suas credenciais?
                  </button>

                  <div className="flex items-center gap-4 w-full">
                    <div className="flex-1 h-px bg-[#1a3050]"></div>
                    <span className="text-xs text-[#4a6080] font-medium tracking-wider">NOVO POR AQUI?</span>
                    <div className="flex-1 h-px bg-[#1a3050]"></div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsRegister(true)}
                    className="w-full py-2.5 border border-[#2a4060] text-[#8a9bb5] font-medium rounded-lg hover:bg-[#1a3050] hover:text-white transition-all duration-200"
                  >
                    Solicitar Cadastro
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="text-center mt-6">
            <p className="text-[#4a6080] text-xs tracking-wider">
              © {new Date().getFullYear()} • Gestão Escolar • Versão 2.0
            </p>
          </div>
        </div>
      </div>
    )
  }

  // TELA DE REGISTRO
  if (isRegister) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a1628] p-4 font-sans">
        <div className="w-full max-w-[420px]">

          <LogoSection title="Novo Cadastro" subtitle="Preencha seus dados" />

          <div className="bg-[#112240] rounded-2xl p-8 border border-[#1a3050] shadow-2xl shadow-black/30 animate-fade-in">
            <form onSubmit={handleRegister} className="space-y-4">

              <div className="h-12">
                {error && (
                  <div className="bg-[#2a1520] border-l-4 border-red-500 text-[#f0a0b0] px-4 py-3 rounded-r-lg text-sm flex items-center gap-2 shadow-lg">
                    <span className="text-lg">⚠️</span> {error}
                  </div>
                )}
                {success && (
                  <div className="bg-[#152a20] border-l-4 border-green-500 text-[#80d0a0] px-4 py-3 rounded-r-lg text-sm flex items-center gap-2 shadow-lg">
                    <span className="text-lg">✅</span> {success}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#8a9bb5] mb-1.5">Nome Completo</label>
                <input
                  type="text"
                  value={registerData.nome}
                  onChange={(e) => setRegisterData({ ...registerData, nome: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0a1628] border border-[#1a3050] rounded-lg text-white placeholder-[#4a6080] focus:outline-none focus:ring-2 focus:ring-[#4a8ab5] focus:border-transparent transition-all duration-200"
                  placeholder="Digite seu nome completo"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#8a9bb5] mb-1.5">E-mail</label>
                <input
                  type="email"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0a1628] border border-[#1a3050] rounded-lg text-white placeholder-[#4a6080] focus:outline-none focus:ring-2 focus:ring-[#4a8ab5] focus:border-transparent transition-all duration-200"
                  placeholder="seu@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#8a9bb5] mb-1.5">Senha</label>
                <input
                  type="password"
                  value={registerData.password}
                  onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0a1628] border border-[#1a3050] rounded-lg text-white placeholder-[#4a6080] focus:outline-none focus:ring-2 focus:ring-[#4a8ab5] focus:border-transparent transition-all duration-200"
                  placeholder="Mínimo 6 caracteres"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#8a9bb5] mb-1.5">Confirmar Senha</label>
                <input
                  type="password"
                  value={registerData.confirmPassword}
                  onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0a1628] border border-[#1a3050] rounded-lg text-white placeholder-[#4a6080] focus:outline-none focus:ring-2 focus:ring-[#4a8ab5] focus:border-transparent transition-all duration-200"
                  placeholder="Repita sua senha"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#4a8a5a] hover:bg-[#5a9a6a] text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-[#4a8a5a]/20 hover:shadow-[#4a8a5a]/40 disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center gap-2 mt-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Cadastrando...</span>
                  </>
                ) : 'Criar Conta'}
              </button>

              <button
                type="button"
                onClick={resetToLogin}
                className="w-full text-sm text-[#6a8aa5] hover:text-[#8a9bb5] transition-colors text-center mt-2"
              >
                ← Voltar para o painel de login
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  // TELA DE RECUPERAÇÃO DE SENHA
  if (isForgotPassword) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a1628] p-4 font-sans">
        <div className="w-full max-w-[420px]">

          <LogoSection title="Recuperação de Acesso" subtitle="Restabeleça sua senha" />

          <div className="bg-[#112240] rounded-2xl p-8 border border-[#1a3050] shadow-2xl shadow-black/30 animate-fade-in">
            <form onSubmit={handleForgotPassword} className="space-y-4">

              <div className="h-12">
                {error && (
                  <div className="bg-[#2a1520] border-l-4 border-red-500 text-[#f0a0b0] px-4 py-3 rounded-r-lg text-sm flex items-center gap-2 shadow-lg">
                    <span className="text-lg">⚠️</span> {error}
                  </div>
                )}
                {success && (
                  <div className="bg-[#152a20] border-l-4 border-green-500 text-[#80d0a0] px-4 py-3 rounded-r-lg text-sm flex items-center gap-2 shadow-lg">
                    <span className="text-lg">✅</span> {success}
                  </div>
                )}
              </div>

              <div className="pt-2">
                <label className="block text-sm font-medium text-[#8a9bb5] mb-1.5">E-mail cadastrado</label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0a1628] border border-[#1a3050] rounded-lg text-white placeholder-[#4a6080] focus:outline-none focus:ring-2 focus:ring-[#4a8ab5] focus:border-transparent transition-all duration-200"
                  placeholder="Digite seu e-mail institucional"
                  required
                />
                <p className="text-[#4a6080] text-xs mt-2 ml-1">
                  Enviaremos um link seguro para redefinição de senha.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#b58a4a] hover:bg-[#c59a5a] text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-[#b58a4a]/20 hover:shadow-[#b58a4a]/40 disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Enviando...</span>
                  </>
                ) : 'Enviar Link de Recuperação'}
              </button>

              <button
                type="button"
                onClick={resetToLogin}
                className="w-full text-sm text-[#6a8aa5] hover:text-[#8a9bb5] transition-colors text-center mt-2"
              >
                ← Cancelar e voltar ao login
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }
}