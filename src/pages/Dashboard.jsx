import React, { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

// Importar os ícones do Material Symbols (adicione isto ao seu index.html também)
const materialSymbolsLink = document.createElement('link')
materialSymbolsLink.rel = 'stylesheet'
materialSymbolsLink.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap'
document.head.appendChild(materialSymbolsLink)

const API_BASE = 'http://localhost:5000/api'

export default function Dashboard() {
  const [stats, setStats] = useState({ alunos: 0, professores: 0, turmas: 0, cursos: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        const [alunosRes, profsRes, turmasRes, cursosRes] = await Promise.all([
          fetch(`${API_BASE}/alunos`),
          fetch(`${API_BASE}/professores`),
          fetch(`${API_BASE}/turmas`),
          fetch(`${API_BASE}/cursos`)
        ])
        
        if (!alunosRes.ok || !profsRes.ok || !turmasRes.ok || !cursosRes.ok) {
          throw new Error('Falha ao carregar dados')
        }

        const alunos = await alunosRes.json()
        const professores = await profsRes.json()
        const turmas = await turmasRes.json()
        const cursos = await cursosRes.json()

        setStats({
          alunos: alunos.length,
          professores: professores.length,
          turmas: turmas.length,
          cursos: cursos.length
        })
      } catch (err) {
        console.error('Erro ao carregar estatísticas:', err)
        setError('Não foi possível carregar os dados. Tente novamente.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Dados para os gráficos
  const graficoDados = [
    { name: 'Exatas', value: stats.alunos > 0 ? Math.round(stats.alunos * 0.7) : 0 },
    { name: 'Humanas', value: stats.professores > 0 ? Math.round(stats.professores * 0.85) : 0 },
    { name: 'Biológicas', value: stats.turmas > 0 ? Math.round(stats.turmas * 0.6) : 0 },
    { name: 'Artes', value: stats.cursos > 0 ? Math.round(stats.cursos * 0.4) : 0 },
    { name: 'Tecnologia', value: stats.alunos > 0 ? Math.round(stats.alunos * 0.95) : 0 }
  ]

  const graficoPizza = [
    { name: 'Presencial', value: 45 },
    { name: 'Híbrido', value: 30 },
    { name: 'EAD', value: 15 },
    { name: 'Outros', value: 10 }
  ]

  const CORES = ['#00288e', '#4648d4', '#003d27', '#d97706', '#b8c4ff']
  const CORES_PIZZA = ['#00288e', '#4648d4', '#003d27', '#e3e1eb']

  // Função para gerar o PDF
  const gerarPDF = async () => {
    setExporting(true)
    setError(null)

    try {
      const [alunosRes, profsRes, turmasRes, cursosRes] = await Promise.all([
        fetch(`${API_BASE}/alunos`),
        fetch(`${API_BASE}/professores`),
        fetch(`${API_BASE}/turmas`),
        fetch(`${API_BASE}/cursos`)
      ])

      if (!alunosRes.ok || !profsRes.ok || !turmasRes.ok || !cursosRes.ok) {
        throw new Error('Erro ao buscar dados da API')
      }

      const alunos = await alunosRes.json()
      const professores = await profsRes.json()
      const turmas = await turmasRes.json()
      const cursos = await cursosRes.json()

      const doc = new jsPDF()
      const today = new Date().toLocaleDateString('pt-BR')

      doc.setFontSize(22)
      doc.text('Relatório de Gestão Escolar', 14, 20)
      doc.setFontSize(12)
      doc.text(`Data: ${today}`, 14, 30)
      doc.text('Sistema Administrativo', 14, 36)

      doc.setFontSize(16)
      doc.text('Resumo Geral', 14, 50)
      doc.setFontSize(12)
      doc.text(`Total de Alunos: ${stats.alunos}`, 14, 58)
      doc.text(`Total de Professores: ${stats.professores}`, 14, 64)
      doc.text(`Total de Turmas: ${stats.turmas}`, 14, 70)
      doc.text(`Total de Cursos: ${stats.cursos}`, 14, 76)

      if (alunos.length > 0) {
        doc.setFontSize(16)
        doc.text('Lista de Alunos', 14, 85)
        
        const alunosData = alunos.map(aluno => [
          aluno.id || '#',
          aluno.nome || '',
          aluno.email || '',
          aluno.telefone || '-',
          aluno.endereco || '-'
        ])

        autoTable(doc, {
          startY: 92,
          head: [['ID', 'Nome', 'Email', 'Telefone', 'Endereço']],
          body: alunosData,
          theme: 'grid',
          headStyles: { fillColor: [37, 99, 235] },
          styles: { fontSize: 8 }
        })
      }

      if (professores.length > 0) {
        const finalY = doc.lastAutoTable.finalY + 10 || 92
        
        doc.setFontSize(16)
        doc.text('Lista de Professores', 14, finalY)
        
        const profsData = professores.map(prof => [
          prof.id || '#',
          prof.nome || '',
          prof.email || '',
          prof.especialidade || '-',
          prof.telefone || '-'
        ])

        autoTable(doc, {
          startY: finalY + 7,
          head: [['ID', 'Nome', 'Email', 'Especialidade', 'Telefone']],
          body: profsData,
          theme: 'grid',
          headStyles: { fillColor: [124, 58, 237] },
          styles: { fontSize: 8 }
        })
      }

      if (turmas.length > 0) {
        const finalY = doc.lastAutoTable.finalY + 10 || 92
        
        doc.setFontSize(16)
        doc.text('Lista de Turmas', 14, finalY)
        
        const turmasData = turmas.map(turma => [
          turma.id || '#',
          turma.nome || '',
          turma.ano || '',
          turma.turno || ''
        ])

        autoTable(doc, {
          startY: finalY + 7,
          head: [['ID', 'Nome', 'Ano', 'Turno']],
          body: turmasData,
          theme: 'grid',
          headStyles: { fillColor: [5, 150, 105] },
          styles: { fontSize: 8 }
        })
      }

      if (cursos.length > 0) {
        const finalY = doc.lastAutoTable.finalY + 10 || 92
        
        doc.setFontSize(16)
        doc.text('Lista de Cursos', 14, finalY)
        
        const cursosData = cursos.map(curso => [
          curso.id || '#',
          curso.nome || '',
          curso.cargaHoraria || '',
          curso.nivel || ''
        ])

        autoTable(doc, {
          startY: finalY + 7,
          head: [['ID', 'Nome', 'Carga Horária', 'Nível']],
          body: cursosData,
          theme: 'grid',
          headStyles: { fillColor: [37, 99, 235] },
          styles: { fontSize: 8 }
        })
      }

      const pageCount = doc.internal.getNumberOfPages()
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        doc.setFontSize(8)
        doc.setTextColor(150)
        doc.text(`Página ${i} de ${pageCount}`, 190, 290, { align: 'right' })
      }

      doc.save('relatorio_gestao_escolar.pdf')
    } catch (err) {
      console.error('❌ Erro ao gerar PDF:', err)
      setError(`Erro ao gerar o relatório: ${err.message}`)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fbf8ff] text-[#1a1b22] font-sans pt-6 pb-24 md:pb-0">
      
      <main className="container mx-auto px-4 md:px-6 max-w-7xl">
        
        {/* Hero Section */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 fade-in-up">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-[28px] md:text-3xl font-semibold text-[#1a1b22] tracking-tight">Dashboard</h2>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#6ffbbe]/20 text-[#00563a] text-[12px] font-semibold border border-[#6ffbbe]/30 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#00563a] animate-pulse shadow-[0_0_8px_rgba(0,86,58,0.6)]"></span>
                Live
              </span>
            </div>
            <p className="text-[#444653] text-base">Visão geral do sistema educacional</p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="hidden sm:flex items-center gap-2 bg-[#f4f2fc] border border-[#e3e1eb] rounded-lg px-3 py-2 text-[#444653] shadow-sm hover:border-[#c4c5d5] transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-[20px]">calendar_today</span>
              <span className="text-[12px] font-semibold">Este Semestre</span>
              <span className="material-symbols-outlined text-[20px]">arrow_drop_down</span>
            </div>
            
            <button
              onClick={gerarPDF}
              disabled={loading || exporting}
              className="flex-1 md:flex-none bg-gradient-to-r from-[#ba1a1a] to-[#d32f2f] text-[#ffffff] px-6 py-2.5 rounded-xl text-[12px] font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#ba1a1a]/20 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
              {exporting ? 'Gerando...' : 'Exportar Relatório'}
            </button>
          </div>
        </section>

        {error && (
          <div className="bg-[#ffdad6] border-l-4 border-[#ba1a1a] text-[#93000a] px-4 py-3 rounded-r-lg text-sm shadow-sm mb-6">
            <span className="font-bold">Erro:</span> {error}
          </div>
        )}

        {/* Cards de Resumo */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-all duration-300 fade-in-up delay-100 group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00288e]/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="p-2.5 rounded-xl bg-[#1e40af] text-[#ffffff] shadow-sm border border-[#00288e]/20 group-hover:rotate-6 transition-transform">
                <span className="material-symbols-outlined">group</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[#00563a] text-[12px] font-semibold flex items-center gap-1 bg-[#6ffbbe]/20 px-2 py-0.5 rounded-md border border-[#6ffbbe]/30">
                  <span className="material-symbols-outlined text-[16px]">trending_up</span>
                  +5.2%
                </span>
              </div>
            </div>
            <div className="relative z-10">
              <p className="text-[#444653] text-[12px] font-semibold mb-1 uppercase tracking-widest">Total Alunos</p>
              <div className="flex items-end justify-between">
                <p className="text-[36px] font-bold text-[#1a1b22] font-sans">
                  {loading ? '...' : stats.alunos}
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-all duration-300 fade-in-up delay-200 group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#4648d4]/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="p-2.5 rounded-xl bg-[#6063ee] text-[#ffffff] shadow-sm border border-[#4648d4]/20 group-hover:rotate-6 transition-transform">
                <span className="material-symbols-outlined">school</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[#444653] text-[12px] font-semibold flex items-center gap-1 bg-[#e3e1eb]/50 px-2 py-0.5 rounded-md border border-[#c4c5d5]/30">
                  <span className="material-symbols-outlined text-[16px]">horizontal_rule</span>
                  0%
                </span>
              </div>
            </div>
            <div className="relative z-10">
              <p className="text-[#444653] text-[12px] font-semibold mb-1 uppercase tracking-widest">Total Professores</p>
              <div className="flex items-end justify-between">
                <p className="text-[36px] font-bold text-[#1a1b22] font-sans">
                  {loading ? '...' : stats.professores}
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-all duration-300 fade-in-up delay-300 group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#003d27]/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="p-2.5 rounded-xl bg-[#00563a] text-[#ffffff] shadow-sm border border-[#003d27]/20 group-hover:rotate-6 transition-transform">
                <span className="material-symbols-outlined">class</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[#00563a] text-[12px] font-semibold flex items-center gap-1 bg-[#6ffbbe]/20 px-2 py-0.5 rounded-md border border-[#6ffbbe]/30">
                  <span className="material-symbols-outlined text-[16px]">trending_up</span>
                  +2
                </span>
              </div>
            </div>
            <div className="relative z-10">
              <p className="text-[#444653] text-[12px] font-semibold mb-1 uppercase tracking-widest">Total Turmas</p>
              <div className="flex items-end justify-between">
                <p className="text-[36px] font-bold text-[#1a1b22] font-sans">
                  {loading ? '...' : stats.turmas}
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-all duration-300 fade-in-up delay-400 group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#d97706]/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="p-2.5 rounded-xl bg-[#d97706]/20 text-[#d97706] shadow-sm border border-[#d97706]/30 group-hover:rotate-6 transition-transform">
                <span className="material-symbols-outlined">library_books</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[#444653] text-[12px] font-semibold px-2 py-0.5 rounded-md border border-[#c4c5d5]/30 bg-[#e3e1eb]/50">
                  ESTÁVEL
                </span>
              </div>
            </div>
            <div className="relative z-10">
              <p className="text-[#444653] text-[12px] font-semibold mb-1 uppercase tracking-widest">Total Cursos</p>
              <div className="flex items-end justify-between">
                <p className="text-[36px] font-bold text-[#1a1b22] font-sans">
                  {loading ? '...' : stats.cursos}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Gráficos */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 fade-in-up delay-400">
          {/* Bar Chart */}
          <div className="glass-card rounded-2xl p-6 lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[20px] font-semibold text-[#1a1b22]">Distribuição Geral</h3>
              <button className="p-1 rounded-md hover:bg-[#e3e1eb] text-[#444653] transition-colors">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>
            
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={graficoDados} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#c4c5d5" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#444653" 
                    tick={{ fontSize: 12, fill: '#444653' }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="#444653" 
                    tick={{ fontSize: 12, fill: '#444653' }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#ffffff', 
                      borderColor: '#c4c5d5', 
                      borderRadius: '12px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      border: '1px solid #c4c5d5'
                    }}
                    itemStyle={{ color: '#1a1b22', fontWeight: 500 }}
                  />
                  <Bar 
                    dataKey="value" 
                    radius={[6, 6, 0, 0]} 
                    barSize={48}
                  >
                    {graficoDados.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CORES[index % CORES.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="glass-card rounded-2xl p-6 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00288e]/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
            <div className="flex justify-between items-center mb-6 relative z-10">
              <h3 className="text-[20px] font-semibold text-[#1a1b22]">Participação</h3>
              <button className="p-1 rounded-md hover:bg-[#e3e1eb] text-[#444653] transition-colors">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center relative z-10">
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={graficoPizza}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      labelLine={{ stroke: '#444653', strokeWidth: 1 }}
                    >
                      {graficoPizza.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={CORES_PIZZA[index % CORES_PIZZA.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#ffffff', 
                        borderColor: '#c4c5d5', 
                        borderRadius: '12px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                        border: '1px solid #c4c5d5'
                      }}
                      itemStyle={{ color: '#1a1b22', fontWeight: 500 }}
                    />
                    <Legend 
                      verticalAlign="bottom" 
                      height={36} 
                      iconType="circle"
                      wrapperStyle={{ fontSize: 12, color: '#444653' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style jsx>{`
        .glass-card {
            background: linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(196, 197, 213, 0.4);
            box-shadow: 0 8px 32px 0 rgba(0, 40, 142, 0.05), inset 0 1px 0 0 rgba(255,255,255,0.8);
        }
        
        .fade-in-up {
            animation: fadeInUp 0.5s ease-out forwards;
            opacity: 0;
            transform: translateY(20px);
        }
        
        @keyframes fadeInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-400 { animation-delay: 400ms; }
      `}</style>
    </div>
  )
}