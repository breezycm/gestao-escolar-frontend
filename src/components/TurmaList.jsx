import React, { useState, useEffect } from 'react'
import { listarTurmas } from '../services/api'

export default function TurmaList() {
  const [turmas, setTurmas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    carregarTurmas()
  }, [])

  const carregarTurmas = async () => {
    try {
      const res = await listarTurmas()
      setTurmas(res.data)
    } catch (error) {
      console.error('Erro ao carregar turmas:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="text-center py-10 text-gray-500">Carregando...</div>

  if (turmas.length === 0) {
    return <div className="text-center py-10 text-gray-500">Nenhuma turma cadastrada.</div>
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg shadow">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Nome</th>
            <th className="px-4 py-2 text-left">Ano</th>
            <th className="px-4 py-2 text-left">Turno</th>
          </tr>
        </thead>
        <tbody>
          {turmas.map((turma) => (
            <tr key={turma.id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-2">{turma.id}</td>
              <td className="px-4 py-2 font-medium">{turma.nome}</td>
              <td className="px-4 py-2">{turma.ano}</td>
              <td className="px-4 py-2">
                <span className={`px-2 py-1 rounded text-sm ${
                  turma.turno === 'Manhã' ? 'bg-yellow-100 text-yellow-800' :
                  turma.turno === 'Tarde' ? 'bg-orange-100 text-orange-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {turma.turno}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}