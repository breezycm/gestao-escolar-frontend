import React, { useState, useEffect } from 'react'
import { listarAlunos, deletarAluno } from '../services/api'

export default function AlunoList() {
  const [alunos, setAlunos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    carregarAlunos()
  }, [])

  const carregarAlunos = async () => {
    try {
      const res = await listarAlunos()
      setAlunos(res.data)
    } catch (error) {
      console.error('Erro:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Tem certeza que deseja remover este aluno?')) return
    try {
      await deletarAluno(id)
      await carregarAlunos()
    } catch (error) {
      alert('Erro ao remover aluno!')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent"></div>
      </div>
    )
  }

  if (alunos.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
        <div className="text-4xl mb-3">📭</div>
        <p className="text-gray-500 font-medium">Nenhum aluno cadastrado</p>
        <p className="text-sm text-gray-400">Cadastre o primeiro aluno usando o formulário acima</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Nome</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Telefone</th>
              <th className="px-6 py-3.5 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {alunos.map((aluno, index) => (
              <tr key={aluno.id} className="hover:bg-gray-50/50 transition">
                <td className="px-6 py-3.5 text-sm font-medium text-gray-900">#{aluno.id}</td>
                <td className="px-6 py-3.5 text-sm text-gray-700">{aluno.nome}</td>
                <td className="px-6 py-3.5 text-sm text-gray-600">{aluno.email}</td>
                <td className="px-6 py-3.5 text-sm text-gray-600">{aluno.telefone || '—'}</td>
                <td className="px-6 py-3.5 text-center">
                  <button
                    onClick={() => handleDelete(aluno.id)}
                    className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 hover:text-red-700 transition"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}