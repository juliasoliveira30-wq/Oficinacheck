import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import Login from './screens/Login'
import Veiculos from './screens/Veiculos'
import NovaVistoria from './screens/NovaVistoria'

export default function App() {
  const [sessao, setSessao] = useState(undefined) // undefined = carregando
  const [tela, setTela] = useState('veiculos')
  const [versao, setVersao] = useState(0)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSessao(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSessao(s)
      if (!s) setTela('veiculos')
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  if (sessao === undefined) return <p className="p-10 text-center text-slate-500">Carregando…</p>
  if (!sessao) return <Login />

  if (tela === 'nova')
    return <NovaVistoria voltar={() => setTela('veiculos')} salvou={() => { setVersao((v) => v + 1); setTela('veiculos') }} />

  return <Veiculos key={versao} user={sessao.user} nova={() => setTela('nova')} />
}
