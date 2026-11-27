import { useState } from 'react'
import { supabase, supabaseConfigurado } from '../lib/supabase'

export default function Login() {
  const [modo, setModo] = useState('entrar') // entrar | cadastrar
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [msg, setMsg] = useState(null)

  async function enviar(event) {
    event.preventDefault()
    setMsg(null)
    setCarregando(true)
    try {
      if (modo === 'cadastrar') {
        const { data, error } = await supabase.auth.signUp({ email, password: senha })
        if (error) throw error
        if (!data.session) {
          setMsg({ tipo: 'ok', texto: 'Conta criada! Confirme o e-mail que enviamos e depois entre.' })
          setModo('entrar')
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password: senha })
        if (error) throw error
      }
    } catch (err) {
      setMsg({ tipo: 'erro', texto: traduzir(err.message) })
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-asfalto bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900 via-asfalto to-asfalto">
      <div className="mx-auto w-full max-w-lg px-6 pb-10 pt-14 text-white">
        <span className="inline-block rounded bg-sinal px-2 py-1 font-mono text-[11px] font-bold">
          EXERCÍCIO INDIVIDUAL • ALUNO 18
        </span>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight">OficinaCheck<span className="text-sinal">.</span></h1>
        <p className="mt-2 max-w-xs text-slate-300">
          Registre com foto o estado do veículo na entrada da oficina.
        </p>
      </div>

      <form onSubmit={enviar} className="flex-1 rounded-t-[2rem] border-t border-white/30 bg-papel px-6 pb-10 pt-8 shadow-2xl">
        <div className="mx-auto max-w-lg space-y-5">
          <h2 className="text-xl font-bold">{modo === 'entrar' ? 'Login técnico' : 'Criar conta de técnico'}</h2>

          {!supabaseConfigurado && (
            <p className="rounded-xl bg-amber-100 p-3 text-sm text-amber-900">
              Supabase não configurado. Copie <code className="font-mono">.env.example</code> para{' '}
              <code className="font-mono">.env</code> e preencha a URL e a chave.
            </p>
          )}

          <label className="block">
            <span className="mb-1 block text-sm font-semibold">E-mail</span>
            <input className="campo" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Senha</span>
            <input className="campo" type="password" required minLength={6} autoComplete={modo === 'entrar' ? 'current-password' : 'new-password'} value={senha} onChange={(e) => setSenha(e.target.value)} />
          </label>

          {msg && (
            <p className={`rounded-xl p-3 text-sm ${msg.tipo === 'erro' ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}`}>
              {msg.texto}
            </p>
          )}

          <button className="btn-sinal" disabled={carregando}>
            {carregando ? 'Aguarde…' : modo === 'entrar' ? 'Entrar' : 'Criar conta'}
          </button>

          <button
            type="button"
            onClick={() => { setModo(modo === 'entrar' ? 'cadastrar' : 'entrar'); setMsg(null) }}
            className="w-full py-2 text-sm font-semibold text-slate-600 underline"
          >
            {modo === 'entrar' ? 'Ainda não tenho conta' : 'Já tenho conta'}
          </button>
        </div>
      </form>
    </main>
  )
}

function traduzir(m = '') {
  if (m.includes('Invalid login')) return 'E-mail ou senha incorretos.'
  if (m.includes('already registered')) return 'Este e-mail já tem cadastro. Use "Já tenho conta".'
  if (m.includes('Email not confirmed')) return 'Confirme seu e-mail antes de entrar.'
  if (m.includes('at least 6')) return 'A senha precisa ter ao menos 6 caracteres.'
  return m || 'Algo deu errado. Tente novamente.'
}
