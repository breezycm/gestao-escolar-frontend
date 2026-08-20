import React, { useState } from 'react'
import { criarTurma } from '../services/api'

export default function TurmaForm({ onSuccess }) {
  const [form, setForm] = useState({ 
    nome: '', 
    ano: '', 
    turno: 'Manhã' 
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.nome || !form.ano) {
      alert('Nome e Ano são obrigatórios!')
      return
    }
    setLoading(true)
    try {
      await criarTurma(form)
      setForm({ nome: '', ano: '', turno: 'Manhã' })
      if (onSuccess) onSuccess()
      alert('✅ Turma cadastrada com sucesso!')
    } catch (error) {
      alert('❌ Erro ao cadastrar turma!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">📚 Nova Turma</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nome *</label>
          <input
            type="text"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: Turma A"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ano *</label>
          <input
            type="text"
            name="ano"
            value={form.ano}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: 2026"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Turno</label>
          <select
            name="turno"
            value={form.turno}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Manhã">Manhã</option>
            <option value="Tarde">Tarde</option>
            <option value="Noite">Noite</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
      >
        {loading ? 'Salvando...' : '💾 Salvar Turma'}
      </button>
    </form>
  )
} 