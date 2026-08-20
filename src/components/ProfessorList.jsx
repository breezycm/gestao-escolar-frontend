import React, { useState, useEffect } from 'react'
import { listarProfessores, deletarProfessor } from '../services/api'

export default function ProfessorList() {
  const [professores, setProfessores] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    carregarProfessores()
  }, [])

  const carregarProfessores = async () => {
    try {
      const res = await listarProfessores()
      setProfessores(res.data)
    } catch (error) {
      console.error('Erro ao carregar professores:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Tem certeza que deseja remover este professor?')) return
    try {
      await deletarProfessor(id)
      await carregarProfessores()
    } catch (error) {
      alert('❌ Erro ao remover professor!')
    }
  }

  if (loading) return <div className="text-center py-10 text-gray-500">Carregando...</div>

  if (professores.length === 0) {
    return <div className="text-center py-10 text-gray-500">Nenhum professor cadastrado.</div>
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg shadow">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Nome</th>
            <th className="px-4 py-2 text-left">Email</th>
            <th className="px-4 py-2 text-left">Especialidade</th>
            <th className="px-4 py-2 text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          {professores.map((professor) => (
            <tr key={professor.id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-2">{professor.id}</td>
              <td className="px-4 py-2 font-medium">{professor.nome}</td>
              <td className="px-4 py-2">{professor.email}</td>
              <td className="px-4 py-2">{professor.especialidade || '-'}</td>
              <td className="px-4 py-2 text-center">
                <button
                  onClick={() => handleDelete(professor.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}