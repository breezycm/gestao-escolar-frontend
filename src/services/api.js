import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
})

// 🔥 ALUNOS
export const listarAlunos = () => api.get('/alunos')
export const criarAluno = (dados) => api.post('/alunos', dados)
export const atualizarAluno = (id, dados) => api.put(`/alunos/${id}`, dados)
export const deletarAluno = (id) => api.delete(`/alunos/${id}`)

// 🔥 PROFESSORES
export const listarProfessores = () => api.get('/professores')
export const criarProfessor = (dados) => api.post('/professores', dados)
export const deletarProfessor = (id) => api.delete(`/professores/${id}`)

// 🔥 TURMAS
export const listarTurmas = () => api.get('/turmas')
export const criarTurma = (dados) => api.post('/turmas', dados)

export default api