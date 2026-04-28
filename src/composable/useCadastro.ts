import { ref } from 'vue'

// estados globais
const usuarios = ref<any[]>(JSON.parse(localStorage.getItem('usuarios') || '[]'))

const name = ref('')
const email = ref('')
const senha = ref('')

export function useCadastro() {

  function salvarLocalStorage() {
    localStorage.setItem('usuarios', JSON.stringify(usuarios.value))
  }

 function cadastrar() {

  if (!name.value || !email.value || !senha.value) {
    alert('Preencha todos os campos')
    return false
  }

  const existe = usuarios.value.find(u => u.email === email.value)

  if (existe) {
    alert('Email já cadastrado')
    return false
  }

  const novoUsuario = {
    name: name.value,
    email: email.value,
    senha: senha.value
  }

  usuarios.value.push(novoUsuario)

  salvarLocalStorage()
  
  localStorage.setItem('usuarioLogado', JSON.stringify(novoUsuario))

  name.value = ''
  email.value = ''
  senha.value = ''

  return true
}

  function login(emailLogin: string, senhaLogin: string) {
    const usuario = usuarios.value.find(
      u => u.email === emailLogin && u.senha === senhaLogin
    )

    return !!usuario

  }

  function trocarSenha(emailUsuario: string, novaSenha: string) {
  const usuario = usuarios.value.find(u => u.email === emailUsuario)

  if (!usuario) {
    return false
  }

  usuario.senha = novaSenha

  localStorage.setItem('usuarios', JSON.stringify(usuarios.value))

  return true
}

  return {
    name,
    email,
    senha,
    usuarios,
    cadastrar,
    trocarSenha,
    login
  }
}