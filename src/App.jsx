import React, { useState, useEffect } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Alunos from './pages/Alunos'
import Professores from './pages/Professores'
import Turmas from './pages/Turmas'
import Cursos from './pages/Cursos'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [page, setPage] = useState('dashboard')
  const [user, setUser] = useState(null)

  // 1. Verifica se o usuário já está logado ao carregar a página
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
      setIsAuthenticated(true)
      
      // Opcional: Restaurar a última página visitada
      const lastPage = localStorage.getItem('lastPage')
      if (lastPage) setPage(lastPage)
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
    // 2. Salva o usuário no localStorage para manter logado
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUser(null)
    // 3. Remove do localStorage ao sair
    localStorage.removeItem('user')
    localStorage.removeItem('lastPage')
  }

  // 4. Salva a página atual sempre que ela mudar
  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('lastPage', page)
    }
  }, [page, isAuthenticated])

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'alunos', label: 'Alunos' },
    { id: 'professores', label: 'Professores' },
    { id: 'turmas', label: 'Turmas' },
    { id: 'cursos', label: 'Cursos' }
  ]

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-[#fbf8ff] text-[#1a1b22] font-sans flex">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white/80 backdrop-blur-md border-r border-[#e3e1eb] flex flex-col shadow-sm fixed h-full z-20">
        <div className="p-6 border-b border-[#e3e1eb]">
          <h1 className="text-xl font-bold text-[#1a1b22] tracking-tight">Gestão Escolar</h1>
          <p className="text-[11px] text-[#444653] font-medium tracking-wide mt-0.5">Sistema Administrativo</p>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`w-full text-left px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                page === item.id
                  ? 'bg-[#00288e] text-white shadow-md shadow-[#00288e]/20'
                  : 'text-[#444653] hover:bg-[#f4f2fc] hover:text-[#1a1b22]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#e3e1eb]">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between bg-[#fbf8ff] p-3 rounded-xl border border-[#e3e1eb]">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-[#1a1b22] truncate">
                  {user?.nome || 'Administrador'}
                </p>
                <p className="text-[10px] text-[#444653] truncate">Super User</p>
              </div>
              <div className="w-6 h-6 rounded-full bg-[#00288e] text-white flex items-center justify-center text-[10px] font-bold">
                {user?.nome ? user.nome.charAt(0).toUpperCase() : 'A'}
              </div>
            </div>
            
            <button
              onClick={handleLogout}
              className="w-full bg-[#ffdad6] hover:bg-[#fecaca] text-[#ba1a1a] hover:text-[#d32f2f] px-4 py-2.5 rounded-xl text-sm font-medium transition border border-[#ba1a1a]/10 text-center"
            >
              <span className="material-symbols-outlined text-[18px] align-middle mr-1">logout</span>
              Sair do Sistema
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <header className="bg-white/80 backdrop-blur-md border-b border-[#e3e1eb] shadow-sm sticky top-0 z-10 py-3 px-8 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#1a1b22] capitalize">
            {menuItems.find((i) => i.id === page)?.label || 'Dashboard'}
          </h2>
          <div className="w-8 h-8 rounded-full bg-[#e3e1eb] text-[#00288e] flex items-center justify-center font-bold text-sm border border-[#c4c5d5]">
            {user?.nome ? user.nome.charAt(0).toUpperCase() : 'A'}
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {page === 'dashboard' && <Dashboard />}
            {page === 'alunos' && <Alunos />}
            {page === 'professores' && <Professores />}
            {page === 'turmas' && <Turmas />}
            {page === 'cursos' && <Cursos />}
          </div>
        </main>

        <footer className="bg-white/80 backdrop-blur-md border-t border-[#e3e1eb] py-4 px-8 text-center">
          <p className="text-[11px] text-[#c4c5d5] tracking-wide">
            © {new Date().getFullYear()} Gestão Escolar
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App