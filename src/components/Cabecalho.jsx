export default function Cabecalho({ titulo, voltar, acao }) {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-asfalto px-4 py-4 text-white shadow-lg shadow-asfalto/10">
      <div className="mx-auto flex max-w-lg items-center gap-3">
        {voltar && (
          <button onClick={voltar} aria-label="Voltar" className="rounded-lg bg-white/10 px-3 py-2 text-lg leading-none">
            ‹
          </button>
        )}
        <div className="flex-1"><p className="text-[10px] font-bold uppercase tracking-[.22em] text-sinal">OficinaCheck</p><h1 className="text-lg font-extrabold tracking-tight">{titulo}</h1></div>
        {acao}
      </div>
    </header>
  )
}
