import { useState } from 'react'
import { supabase, supabaseConfigurado } from '../lib/supabase'
import Icone from '../components/Icone'

export default function Login() {
  const [modo, setModo] = useState('entrar')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [nome, setNome] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [msg, setMsg] = useState(null)

  async function enviar(event) {
    event.preventDefault()
    setMsg(null)
    if (modo === 'cadastrar' && !nome.trim()) {
      setMsg({ tipo: 'erro', texto: 'Informe seu nome para identificar o técnico.' })
      return
    }
    if (modo === 'cadastrar' && senha !== confirmarSenha) {
      setMsg({ tipo: 'erro', texto: 'As duas senhas precisam ser iguais.' })
      return
    }
    setCarregando(true)
    try {
      if (modo === 'cadastrar') {
        const { data, error } = await supabase.auth.signUp({
          email,
          password: senha,
          options: { data: { nome: nome.trim() } },
        })
        if (error) throw error
        if (!data.session) {
          setMsg({ tipo: 'ok', texto: 'Conta criada! Confirme o e-mail enviado e depois entre.' })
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
    <main className="relative min-h-full overflow-y-auto bg-graxa text-white">
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-sinal/15 blur-[90px]" />
      <div className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-slate-500/10 blur-[90px]" />

      <div className="relative mx-auto grid min-h-full max-w-5xl md:grid-cols-[1.08fr_.92fr]">
        <section className="flex flex-col px-6 pb-8 pt-8 sm:px-10 md:min-h-screen md:justify-between md:py-12">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-sinal text-sm font-black shadow-[0_12px_35px_rgba(220,52,48,.28)]">OC</div>
            <div>
              <p className="text-[17px] font-black tracking-tight">OficinaCheck</p>
              <p className="text-[10px] font-bold uppercase tracking-[.22em] text-slate-400">Vistoria técnica</p>
            </div>
          </div>

          <div className="mt-12 md:my-auto">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] font-black uppercase tracking-[.16em] text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
              {modo === 'entrar' ? 'Sistema de entrada' : 'Novo técnico'}
            </div>

            <h1 className="max-w-xl text-[43px] font-black leading-[.96] tracking-[-.04em] sm:text-6xl">
              {modo === 'entrar' ? (
                <>Nada entra.<br />Nada sai <span className="text-sinal">sem registro.</span></>
              ) : (
                <>Entre para a equipe.<br /><span className="text-sinal">Cadastre-se.</span></>
              )}
            </h1>

            <p className="mt-5 max-w-md text-sm leading-6 text-slate-400 sm:text-base">
              {modo === 'entrar'
                ? 'Fotografe o veículo, registre os riscos existentes e proteja sua oficina em cada vistoria.'
                : 'Crie sua conta técnica e comece a registrar veículos, fotos e danos com segurança.'}
            </p>

            <div className="mt-8 hidden grid-cols-3 gap-3 md:grid">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 backdrop-blur">
                <Icone name="camera" size={20} className="text-sinal" />
                <p className="mt-3 text-xs font-bold">Foto na entrada</p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 backdrop-blur">
                <Icone name="shield" size={20} className="text-sinal" />
                <p className="mt-3 text-xs font-bold">Registro seguro</p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 backdrop-blur">
                <Icone name="clock" size={20} className="text-sinal" />
                <p className="mt-3 text-xs font-bold">Histórico rápido</p>
              </div>
            </div>
          </div>

          <p className="mt-10 hidden text-[10px] font-bold uppercase tracking-[.18em] text-slate-600 md:block">OficinaCheck • Controle de entrada</p>
        </section>

        <section className="flex items-end px-4 pb-4 sm:px-8 sm:pb-8 md:items-center">
          <form onSubmit={enviar} className="relative w-full overflow-hidden rounded-[28px] border border-white/10 bg-white p-5 text-asfalto shadow-[0_30px_80px_rgba(0,0,0,.38)] sm:p-7">
            <div className="absolute right-0 top-0 h-1 w-28 bg-sinal" />

            <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
              <button type="button" onClick={() => { setModo('entrar'); setMsg(null); setConfirmarSenha('') }} className={`rounded-lg py-2.5 text-xs font-black transition ${modo === 'entrar' ? 'bg-white text-asfalto shadow-sm' : 'text-slate-400'}`}>
                Entrar
              </button>
              <button type="button" onClick={() => { setModo('cadastrar'); setMsg(null) }} className={`rounded-lg py-2.5 text-xs font-black transition ${modo === 'cadastrar' ? 'bg-sinal text-white shadow-sm' : 'text-slate-400'}`}>
                Criar conta
              </button>
            </div>

            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[.18em] text-sinal">Acesso técnico</p>
                <h2 className="mt-1 text-2xl font-black tracking-tight">{modo === 'entrar' ? 'Bem-vindo de volta' : 'Criar conta técnica'}</h2>
              </div>
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-slate-500">
                <Icone name={modo === 'entrar' ? 'shield' : 'plus'} size={20} />
              </div>
            </div>

            {!supabaseConfigurado && (
              <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Configure o <strong>.env</strong> com a URL e a chave pública do Supabase.
              </p>
            )}

            <label className="block">
              <span className="mb-2 block text-[11px] font-black uppercase tracking-[.12em] text-slate-500">E-mail profissional</span>
              <div className="relative">
                <Icone name="mail" size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input className="campo h-14 pl-11" type="email" required autoComplete="email" placeholder="tecnico@oficina.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </label>

            <label className="mt-4 block">
              <span className="mb-2 block text-[11px] font-black uppercase tracking-[.12em] text-slate-500">Senha</span>
              <div className="relative">
                <Icone name="lock" size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input className="campo h-14 pl-11" type="password" required minLength={6} autoComplete={modo === 'entrar' ? 'current-password' : 'new-password'} placeholder="••••••••" value={senha} onChange={(e) => setSenha(e.target.value)} />
              </div>
            </label>

            {modo === 'cadastrar' && (
              <>
                <label className="mt-4 block">
                  <span className="mb-2 block text-[11px] font-black uppercase tracking-[.12em] text-slate-500">Confirmar senha</span>
                  <div className="relative">
                    <Icone name="lock" size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input className="campo h-14 pl-11" type="password" required minLength={6} autoComplete="new-password" placeholder="••••••••" value={confirmarSenha} onChange={(e) => setConfirmarSenha(e.target.value)} />
                  </div>
                </label>

                <label className="mt-4 block">
                  <span className="mb-2 block text-[11px] font-black uppercase tracking-[.12em] text-slate-500">Nome completo</span>
                  <div className="relative">
                    <Icone name="user" size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input className="campo h-14 pl-11" type="text" required placeholder="João da Silva" value={nome} onChange={(e) => setNome(e.target.value)} />
                  </div>
                </label>

                <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
                  <div className="flex gap-1.5" aria-label="Força da senha">
                    {[1, 2, 3, 4].map((nivel) => (
                      <span key={nivel} className={`h-1 flex-1 rounded-full ${senha.length >= nivel * 2 ? (senha.length >= 10 ? 'bg-emerald-500' : 'bg-sinal') : 'bg-slate-200'}`} />
                    ))}
                  </div>
                  <p className="mt-2 text-[10px] font-bold text-slate-500">
                    {senha.length === 0 ? 'Use pelo menos 6 caracteres' : senha.length >= 10 ? 'Senha forte' : 'Continue aumentando a segurança'}
                  </p>
                </div>
              </>
            )}

            {msg && (
              <p className={`mt-4 rounded-xl px-3 py-2.5 text-sm ${msg.tipo === 'erro' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
                {msg.texto}
              </p>
            )}

            <button className="btn-sinal mt-5 h-14" disabled={carregando || !email || senha.length < 6 || (modo === 'cadastrar' && senha !== confirmarSenha)}>
              {carregando ? 'Aguarde…' : modo === 'entrar' ? 'Entrar na oficina' : 'Criar conta'}
            </button>

            <button
              type="button"
              onClick={() => { setModo(modo === 'entrar' ? 'cadastrar' : 'entrar'); setMsg(null) }}
              className="mt-3 w-full py-2 text-sm font-bold text-slate-500 transition hover:text-sinal"
            >
              {modo === 'entrar' ? 'Ainda não tenho conta' : 'Já tenho uma conta'}
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}

function traduzir(m = '') {
  if (m.includes('Invalid login')) return 'E-mail ou senha incorretos.'
  if (m.includes('already registered')) return 'Este e-mail já possui cadastro.'
  if (m.includes('Email not confirmed')) return 'Confirme seu e-mail antes de entrar.'
  if (m.includes('at least 6')) return 'A senha precisa ter ao menos 6 caracteres.'
  return m || 'Algo deu errado. Tente novamente.'
}
