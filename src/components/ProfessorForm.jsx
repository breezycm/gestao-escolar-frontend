import React, { useState } from 'react'
import { criarProfessor } from '../services/api'

export default function ProfessorForm({ onSuccess }) {
  const [form, setForm] = useState({ 
    nome: '', 
    email: '', 
    telefone: '', 
    especialidade: '' 
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.nome || !form.email) {
      alert('Nome e Email são obrigatórios!')
      return
    }
    setLoading(true)
    try {
      await criarProfessor(form)
      setForm({ nome: '', email: '', telefone: '', especialidade: '' })
      if (onSuccess) onSuccess()
      alert(' Professor cadastrado com sucesso!')
    } catch (error) {
      alert(' Erro ao cadastrar professor!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">👨‍🏫 Novo Professor</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nome *</label>
          <input
            type="text"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Digite o nome"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Digite o email"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
          <input
            type="text"
            name="telefone"
            value={form.telefone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Digite o telefone"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Especialidade</label>
          <input
            type="text"
            name="especialidade"
            value={form.especialidade}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: Programação, Matemática..."
          />
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
      >
        {loading ? 'Salvando...' : ' Salvar Professor'}
      </button>
    </form>
  )
}