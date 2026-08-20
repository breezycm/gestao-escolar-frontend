import React, { useState, useEffect } from 'react'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

// Importar os ícones do Material Symbols
const materialSymbolsLink = document.createElement('link')
materialSymbolsLink.rel = 'stylesheet'
materialSymbolsLink.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap'
document.head.appendChild(materialSymbolsLink)

// URL da sua API (Backend)
const API_URL = 'http://localhost:5000/api/turmas'

export default function Turmas() {
  const [turmas, setTurmas] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [deleteTargetId, setDeleteTargetId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [exporting, setExporting] = useState(false)

  // Estados do formulário
  const [formData, setFormData] = useState({
    nome: '',
    ano: '',
    turno: 'Manhã'
  })

  // 1. Buscar turmas do Backend ao carregar a página
  useEffect(() => {
    buscarTurmas()
  }, [])

  const buscarTurmas = async () => {
    try {
      const response = await fetch(API_URL)
      if (response.ok) {
        const data = await response.json()
        setTurmas(data)
      } else {
        console.error('Erro ao buscar turmas')
      }
    } catch (err) {
      console.error('Erro de conexão:', err)
    }
  }

  // 2. Função para abrir o modal de CADASTRO
  const handleNovaTurma = () => {
    setEditingId(null)
    setFormData({ nome: '', ano: '', turno: 'Manhã' })
    setError('')
    setIsModalOpen(true)
  }

  // 3. Função para abrir o modal de EDIÇÃO
  const handleEditarTurma = (turma) => {
    setEditingId(turma.id)
    setFormData({
      nome: turma.nome,
      ano: turma.ano,
      turno: turma.turno || 'Manhã'
    })
    setError('')
    setIsModalOpen(true)
  }

  // 4. Função para SALVAR (criar ou atualizar)
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const method = editingId ? 'PUT' : 'POST'
      const url = editingId ? `${API_URL}/${editingId}` : API_URL

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        await buscarTurmas()
        setIsModalOpen(false)
        setFormData({ nome: '', ano: '', turno: 'Manhã' })
        setEditingId(null)
      } else {
        const errorData = await response.json()
        setError(errorData.message || 'Erro ao salvar turma.')
      }
    } catch (err) {
      setError('Erro de conexão com o servidor. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  // 5. Função para abrir o MODAL DE CONFIRMAÇÃO DE EXCLUSÃO
  const handleDeleteClick = (id) => {
    setDeleteTargetId(id)
    setIsDeleteModalOpen(true)
  }

  // 6. Função para REMOVER turma do Backend (chamada pelo modal)
  const handleDeleteConfirm = async () => {
    if (!deleteTargetId) return

    try {
      const response = await fetch(`${API_URL}/${deleteTargetId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        await buscarTurmas()
        setIsDeleteModalOpen(false)
        setDeleteTargetId(null)
      } else {
        alert('Erro ao remover a turma. Tente novamente.')
      }
    } catch (err) {
      alert('Erro de conexão com o servidor.')
    }
  }

  // 7. Função para GERAR PDF
  const gerarPDF = async () => {
    setExporting(true)
    setError('')

    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Erro ao buscar dados da API')
      const turmasData = await response.json()

      const doc = new jsPDF()
      const today = new Date().toLocaleDateString('pt-BR')

      doc.setFontSize(20)
      doc.text('Relatório de Turmas', 14, 20)
      doc.setFontSize(10)
      doc.text(`Data: ${today}`, 14, 28)
      doc.text(`Total de Turmas: ${turmasData.length}`, 14, 34)

      if (turmasData.length > 0) {
        const tableData = turmasData.map(turma => [
          turma.id || '#',
          turma.nome || '',
          turma.ano || '',
          turma.turno || ''
        ])

        autoTable(doc, {
          startY: 42,
          head: [['ID', 'Nome', 'Ano', 'Turno']],
          body: tableData,
          theme: 'grid',
          headStyles: { fillColor: [5, 150, 105] },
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

      doc.save('relatorio_turmas.pdf')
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
              <h2 className="text-[28px] md:text-3xl font-semibold text-[#1a1b22] tracking-tight">Gestão de Turmas</h2>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#6ffbbe]/20 text-[#00563a] text-[12px] font-semibold border border-[#6ffbbe]/30 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#00563a] animate-pulse shadow-[0_0_8px_rgba(0,86,58,0.6)]"></span>
                Live
              </span>
            </div>
            <p className="text-[#444653] text-base">Gerencie as turmas do sistema</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              onClick={handleNovaTurma}
              className="flex-1 md:flex-none bg-gradient-to-r from-[#00288e] to-[#1e40af] text-[#ffffff] px-6 py-2.5 rounded-xl text-[12px] font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#00288e]/20 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">add</span>
              Nova Turma
            </button>
            <button
              onClick={gerarPDF}
              disabled={exporting}
              className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl text-[12px] font-bold flex items-center justify-center gap-2 transition-all ${
                exporting
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : 'bg-gradient-to-r from-[#ba1a1a] to-[#d32f2f] text-[#ffffff] hover:shadow-lg hover:shadow-[#ba1a1a]/20'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
              {exporting ? 'Gerando...' : 'Exportar PDF'}
            </button>
          </div>
        </section>

        {error && (
          <div className="bg-[#ffdad6] border-l-4 border-[#ba1a1a] text-[#93000a] px-4 py-3 rounded-r-lg text-sm shadow-sm mb-6">
            <span className="font-bold">Erro:</span> {error}
          </div>
        )}

        {/* Área da Lista */}
        <div className="glass-card rounded-2xl p-0 overflow-hidden">
          <div className="p-6 border-b border-[#e3e1eb] flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#1a1b22]">
              <span className="font-semibold">Lista de Turmas</span>
              <span className="text-[12px] font-semibold bg-[#f4f2fc] text-[#444653] px-2 py-0.5 rounded-full border border-[#e3e1eb]">
                Total: {turmas.length}
              </span>
            </div>
          </div>
          
          <div className="p-0">
            {turmas.length > 0 ? (
              <>
                {/* Tabela para Desktop */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left text-sm text-[#334155]">
                    <thead className="bg-[#f4f2fc] border-b border-[#e3e1eb] text-[#444653] font-medium uppercase tracking-wider text-xs">
                      <tr>
                        <th className="px-6 py-3">ID</th>
                        <th className="px-6 py-3">Nome</th>
                        <th className="px-6 py-3">Ano</th>
                        <th className="px-6 py-3">Turno</th>
                        <th className="px-6 py-3 text-center">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e3e1eb]">
                      {turmas.map((turma) => (
                        <tr key={turma.id} className="hover:bg-[#fbf8ff] transition-colors">
                          <td className="px-6 py-4 font-medium text-[#1a1b22]">#{turma.id}</td>
                          <td className="px-6 py-4 font-medium text-[#1a1b22]">{turma.nome}</td>
                          <td className="px-6 py-4 text-[#444653]">{turma.ano}</td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#00288e]/10 text-[#00288e] border border-[#00288e]/20">
                              {turma.turno}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleEditarTurma(turma)}
                                className="inline-flex items-center gap-1 text-[#00288e] hover:text-[#1e40af] hover:bg-[#00288e]/10 px-3 py-1.5 rounded-lg transition-colors font-medium text-xs"
                              >
                                <span className="material-symbols-outlined text-[16px]">edit</span>
                                Editar
                              </button>
                              <button
                                onClick={() => handleDeleteClick(turma.id)}
                                className="inline-flex items-center gap-1 text-[#ba1a1a] hover:text-[#d32f2f] hover:bg-[#ba1a1a]/10 px-3 py-1.5 rounded-lg transition-colors font-medium text-xs"
                              >
                                <span className="material-symbols-outlined text-[16px]">delete</span>
                                Remover
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Cartões para Mobile */}
                <div className="md:hidden divide-y divide-[#e3e1eb]">
                  {turmas.map((turma) => (
                    <div key={turma.id} className="p-4 space-y-2 hover:bg-[#fbf8ff] transition-colors">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#1a1b22]">#{turma.id} - {turma.nome}</span>
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleEditarTurma(turma)}
                            className="inline-flex items-center gap-1 text-[#00288e] hover:text-[#1e40af] text-xs font-medium px-2 py-1 bg-[#00288e]/10 rounded-md"
                          >
                            <span className="material-symbols-outlined text-[14px]">edit</span>
                            Editar
                          </button>
                          <button
                            onClick={() => handleDeleteClick(turma.id)}
                            className="inline-flex items-center gap-1 text-[#ba1a1a] hover:text-[#d32f2f] text-xs font-medium px-2 py-1 bg-[#ba1a1a]/10 rounded-md"
                          >
                            <span className="material-symbols-outlined text-[14px]">delete</span>
                            Remover
                          </button>
                        </div>
                      </div>
                      <div className="text-sm text-[#444653] space-y-1">
                        <p><span className="font-medium text-[#1a1b22]">Ano:</span> {turma.ano}</p>
                        <p><span className="font-medium text-[#1a1b22]">Turno:</span> {turma.turno}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-[#e3e1eb] rounded-xl bg-[#fbf8ff]">
                <h3 className="text-[#1a1b22] font-medium text-lg mb-1">Nenhuma turma cadastrada</h3>
                <p className="text-[#444653] text-sm max-w-sm">
                  Clique em <span className="font-semibold text-[#00288e]">Nova Turma</span> para começar.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Modal de Cadastro / Edição */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
            <div className="glass-card rounded-2xl w-full max-w-lg overflow-hidden animate-scale-in shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-[#e3e1eb] bg-[#fbf8ff]/50">
                <div>
                  <h3 className="text-[20px] font-bold text-[#1a1b22]">
                    {editingId ? 'Editar Turma' : 'Nova Turma'}
                  </h3>
                  <p className="text-[14px] text-[#444653]">
                    {editingId ? 'Altere os dados da turma' : 'Preencha os dados para cadastrar'}
                  </p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-[#444653] hover:text-[#1a1b22] hover:bg-[#e3e1eb] p-2 rounded-lg transition"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="p-6">
                {error && (
                  <div className="mb-4 bg-[#ffdad6] border-l-4 border-[#ba1a1a] text-[#93000a] px-4 py-3 rounded-r-lg text-sm">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[14px] font-semibold text-[#1a1b22] mb-1.5">Nome da Turma *</label>
                    <input
                      type="text"
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      className="w-full px-4 py-3 bg-[#fbf8ff] border border-[#e3e1eb] rounded-xl text-[#1a1b22] placeholder-[#444653] focus:outline-none focus:ring-2 focus:ring-[#00288e] focus:border-transparent transition-all"
                      placeholder="Ex: Turma A"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[14px] font-semibold text-[#1a1b22] mb-1.5">Ano Letivo *</label>
                    <input
                      type="text"
                      value={formData.ano}
                      onChange={(e) => setFormData({ ...formData, ano: e.target.value })}
                      className="w-full px-4 py-3 bg-[#fbf8ff] border border-[#e3e1eb] rounded-xl text-[#1a1b22] placeholder-[#444653] focus:outline-none focus:ring-2 focus:ring-[#00288e] focus:border-transparent transition-all"
                      placeholder="Ex: 2026"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[14px] font-semibold text-[#1a1b22] mb-1.5">Turno</label>
                    <select
                      value={formData.turno}
                      onChange={(e) => setFormData({ ...formData, turno: e.target.value })}
                      className="w-full px-4 py-3 bg-[#fbf8ff] border border-[#e3e1eb] rounded-xl text-[#1a1b22] focus:outline-none focus:ring-2 focus:ring-[#00288e] focus:border-transparent transition-all"
                    >
                      <option value="Manhã">Manhã</option>
                      <option value="Tarde">Tarde</option>
                      <option value="Noite">Noite</option>
                      <option value="Integral">Integral</option>
                    </select>
                  </div>

                  <div className="pt-4 flex justify-end gap-3 border-t border-[#e3e1eb] mt-4">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 text-[14px] font-medium text-[#444653] hover:text-[#1a1b22] bg-[#fbf8ff] border border-[#e3e1eb] rounded-lg hover:bg-[#f4f2fc] transition"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-6 py-2 text-[14px] font-medium text-[#ffffff] bg-gradient-to-r from-[#00288e] to-[#1e40af] rounded-lg shadow-sm shadow-[#00288e]/20 transition disabled:opacity-60"
                    >
                      {loading ? 'Salvando...' : (editingId ? 'Atualizar Turma' : 'Salvar Turma')}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Confirmação de Exclusão */}
        {isDeleteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
            <div className="glass-card rounded-2xl w-full max-w-sm overflow-hidden animate-scale-in shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-[#e3e1eb] bg-[#fbf8ff]/50">
                <div>
                  <h3 className="text-[20px] font-bold text-[#ba1a1a]">Confirmar Exclusão</h3>
                  <p className="text-[14px] text-[#444653]">
                    Esta ação não pode ser desfeita.
                  </p>
                </div>
                <button 
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="text-[#444653] hover:text-[#1a1b22] hover:bg-[#e3e1eb] p-2 rounded-lg transition"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="bg-[#ffdad6] border-l-4 border-[#ba1a1a] text-[#93000a] px-4 py-3 rounded-r-lg text-sm">
                  <span className="font-bold">Atenção:</span> Você está prestes a remover esta turma permanentemente.
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsDeleteModalOpen(false)}
                    className="px-4 py-2 text-[14px] font-medium text-[#444653] hover:text-[#1a1b22] bg-[#fbf8ff] border border-[#e3e1eb] rounded-lg hover:bg-[#f4f2fc] transition"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteConfirm}
                    className="px-6 py-2 text-[14px] font-medium text-[#ffffff] bg-gradient-to-r from-[#ba1a1a] to-[#d32f2f] rounded-lg shadow-sm shadow-[#ba1a1a]/20 transition"
                  >
                    Remover Turma
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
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
        
        .animate-scale-in {
            animation: scaleIn 0.3s ease-out forwards;
        }
        @keyframes scaleIn {
            from {
                opacity: 0;
                transform: scale(0.95);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
      `}</style>
    </div>
  )
}