import { useState } from 'react'
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'
import { supabase } from '../lib/supabase'
import Cabecalho from '../components/Cabecalho'

export default function NovaVistoria({ voltar, salvou }) {
  const [placa, setPlaca] = useState('')
  const [obs, setObs] = useState('')
  const [foto, setFoto] = useState(null) // base64 puro
  const [ocupado, setOcupado] = useState(false)
  const [erro, setErro] = useState(null)

  async function tirarFoto() {
    setErro(null)
    try {
      const img = await Camera.getPhoto({
        quality: 60,
        width: 1024,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
      })
      setFoto(img.base64String)
    } catch (e) {
      // usuário cancelou a câmera: não é erro
      if (!String(e?.message || e).toLowerCase().includes('cancel')) {
        setErro('Não foi possível abrir a câmera. Verifique a permissão do aplicativo.')
      }
    }
  }

  async function salvar(e) {
    e.preventDefault()
    setErro(null)
    setOcupado(true)
    const { data: { user } } = await supabase.auth.getUser()
    const { error } = await supabase.from('vistorias_veiculo').insert({
      user_id: user.id,
      placa: placa.trim().toUpperCase(),
      observacoes: obs.trim(),
      foto_base64: foto,
    })
    setOcupado(false)
    if (error) return setErro('Erro ao salvar: ' + error.message)
    salvou()
  }

  return (
    <div className="min-h-full">
      <Cabecalho titulo="Nova vistoria fotográfica" voltar={voltar} />
      <form onSubmit={salvar} className="mx-auto max-w-lg space-y-5 px-4 py-6">
        <button type="button" onClick={tirarFoto} className="block w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          {foto ? (
            <img src={`data:image/jpeg;base64,${foto}`} alt="Foto do veículo" className="w-full" />
          ) : (
            <div className="relative grid h-56 place-items-center overflow-hidden text-white">
              <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85" alt="Carro pronto para vistoria" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-graxa/90 via-graxa/35 to-graxa/10" />
              <div className="relative rounded-2xl px-5 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-sinal text-2xl shadow-lg">📷</div>
                <p className="mt-3 font-extrabold">Fotografar o veículo</p>
                <p className="mt-1 text-xs text-white/75">Registre arranhões e amassados antes de começar</p>
              </div>
            </div>
          )}
        </button>
        {foto && <button type="button" onClick={tirarFoto} className="btn-neutro w-full">Tirar outra foto</button>}

        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Placa</span>
          <input className="campo font-mono uppercase tracking-widest" required maxLength={8} placeholder="ABC1D23" value={placa} onChange={(e) => setPlaca(e.target.value)} />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-wider text-slate-500">Riscos pré-existentes</span>
          <textarea className="campo min-h-[110px]" required placeholder="Ex.: risco na porta dianteira direita, para-choque trincado" value={obs} onChange={(e) => setObs(e.target.value)} />
        </label>

        {erro && <p className="rounded-xl bg-red-100 p-3 text-sm text-red-800">{erro}</p>}

        <button className="btn-sinal" disabled={ocupado || !placa.trim() || !obs.trim()}>
          {ocupado ? 'Salvando…' : 'Salvar vistoria'}
        </button>
      </form>
    </div>
  )
}
