import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import Cabecalho from '../components/Cabecalho'

export default function Veiculos({ user, nova }) {
  const [lista, setLista] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [aberta, setAberta] = useState(null)
  const [busca, setBusca] = useState('')

  async function carregar() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('vistorias_veiculo')
      .select('*')
      .order('criado_em', { ascending: false })
    if (error) setErro('Não foi possível carregar as vistorias. Confira se rodou o schema.sql no Supabase.')
    else { setLista(data); setErro(null) }
    setCarregando(false)
  }

  useEffect(() => { carregar() }, [])

  const filtrada = lista.filter((v) => v.placa.toLowerCase().includes(busca.toLowerCase()))

  return (
    <div className="min-h-full">
      <Cabecalho
        titulo="Veículos no pátio"
        acao={
          <button onClick={() => supabase.auth.signOut()} className="rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold">
            Sair
          </button>
        }
      />

      <main className="mx-auto max-w-lg space-y-5 px-4 pb-28 pt-6">
        <section className="relative min-h-44 overflow-hidden rounded-3xl bg-asfalto p-5 text-white shadow-xl shadow-asfalto/10">
          <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85" alt="Carro dentro de uma oficina" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-asfalto via-asfalto/80 to-asfalto/20" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-orange-300">Painel do técnico</p>
            <p className="mt-2 truncate text-sm text-white/70">{user.email}</p>
            <p className="mt-8 text-3xl font-extrabold">{lista.length}<span className="ml-2 text-sm font-medium text-white/60">vistorias registradas</span></p>
          </div>
        </section>
        <input className="campo" placeholder="Buscar por placa" value={busca} onChange={(e) => setBusca(e.target.value)} />

        {erro && <p className="rounded-xl bg-red-100 p-3 text-sm text-red-800">{erro}</p>}
        {carregando && <p className="py-10 text-center text-slate-500">Carregando…</p>}

        {!carregando && !erro && filtrada.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center">
            <p className="font-semibold">Nenhuma vistoria ainda</p>
            <p className="mt-1 text-sm text-slate-500">Toque em “Nova vistoria” para fotografar o primeiro veículo.</p>
          </div>
        )}

        <ul className="space-y-3">
          {filtrada.map((v) => (
            <li key={v.id}>
              <button onClick={() => setAberta(v)} className="flex w-full gap-3 rounded-3xl border border-slate-100 bg-white p-3 text-left shadow-sm transition active:scale-[.99]">
                {v.foto_base64 ? (
                  <img src={`data:image/jpeg;base64,${v.foto_base64}`} alt="" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                ) : (
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-slate-100 text-xs text-slate-400">sem foto</div>
                )}
                <div className="min-w-0">
                  <p className="font-mono text-lg font-bold tracking-wider">{v.placa}</p>
                  <p className="line-clamp-2 text-sm text-slate-600">{v.observacoes}</p>
                  <p className="mt-1 text-xs text-slate-400">{new Date(v.criado_em).toLocaleString('pt-BR')}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </main>

      <div className="fixed inset-x-0 bottom-0 bg-gradient-to-t from-papel via-papel to-transparent px-4 pb-5 pt-8">
        <div className="mx-auto max-w-lg">
          <button onClick={nova} className="btn-sinal shadow-lg">+ Nova vistoria fotográfica</button>
        </div>
      </div>

      {aberta && <Detalhe v={aberta} fechar={() => setAberta(null)} salvou={() => { setAberta(null); carregar() }} />}
    </div>
  )
}

function Detalhe({ v, fechar, salvou }) {
  const [obs, setObs] = useState(v.observacoes)
  const [ocupado, setOcupado] = useState(false)

  async function salvar() {
    setOcupado(true)
    const { error } = await supabase.from('vistorias_veiculo').update({ observacoes: obs }).eq('id', v.id)
    setOcupado(false)
    if (error) return alert('Erro ao salvar: ' + error.message)
    salvou()
  }

  async function apagar() {
    if (!confirm(`Apagar a vistoria do veículo ${v.placa}?`)) return
    setOcupado(true)
    const { error } = await supabase.from('vistorias_veiculo').delete().eq('id', v.id)
    setOcupado(false)
    if (error) return alert('Erro ao apagar: ' + error.message)
    salvou()
  }

  return (
    <div className="fixed inset-0 z-20 flex items-end bg-black/60 sm:items-center sm:justify-center" onClick={fechar}>
      <div className="max-h-[92%] w-full overflow-y-auto rounded-t-3xl bg-white p-5 sm:max-w-md sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-2xl font-bold tracking-wider">{v.placa}</h2>
          <button onClick={fechar} aria-label="Fechar" className="rounded-lg bg-slate-100 px-3 py-1 text-xl">×</button>
        </div>
        {v.foto_base64 && <img src={`data:image/jpeg;base64,${v.foto_base64}`} alt={`Foto do veículo ${v.placa}`} className="mt-4 w-full rounded-2xl" />}
        <label className="mt-4 block">
          <span className="mb-1 block text-sm font-semibold">Riscos pré-existentes</span>
          <textarea className="campo min-h-[96px]" value={obs} onChange={(e) => setObs(e.target.value)} />
        </label>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button onClick={apagar} disabled={ocupado} className="btn-neutro text-sinal">Apagar</button>
          <button onClick={salvar} disabled={ocupado || !obs.trim()} className="btn-sinal">Salvar</button>
        </div>
      </div>
    </div>
  )
}
