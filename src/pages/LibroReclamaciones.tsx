import { useState, type FormEvent } from 'react'
import Container from '../components/Container'
import PageMeta from '../components/PageMeta'
import { complaintsBookReady, legal } from '../legal'

type Sheet = Record<string, string>
type Result = { numero: string; fecha: string; copiaEnviada: boolean }
const labels: [string, string][] = [['tipo', 'Tipo'], ['nombre', 'Nombre'], ['documento', 'Documento'], ['domicilio', 'Domicilio'], ['telefono', 'Teléfono'], ['correo', 'Correo'], ['apoderado', 'Madre, padre o apoderado'], ['bien', 'Bien contratado'], ['monto', 'Monto reclamado (S/)'], ['descripcion', 'Descripción'], ['detalle', 'Detalle'], ['pedido', 'Pedido']]
const pending = 'Por completar'

export default function LibroReclamaciones() {
  const [sheet, setSheet] = useState<Sheet>({})
  const [result, setResult] = useState<Result | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = Object.fromEntries([...new FormData(event.currentTarget)].map(([key, value]) => [key, String(value)]))
    setSheet(data); setStatus('sending')
    try {
      const response = await fetch('/api/reclamo.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (response.status !== 201) throw new Error(String(response.status))
      setResult(await response.json() as Result); setStatus('idle'); window.scrollTo(0, 0)
    } catch { setStatus('error') }
  }
  const provider = <p className="provider"><strong>{legal.razonSocial || `Razón social: ${pending}`}</strong><br />RUC: {legal.ruc || pending}<br />{legal.domicilio || `Domicilio: ${pending}`}</p>
  const notices = <><p>La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante el Indecopi.</p><p>El proveedor debe dar respuesta al reclamo o queja en un plazo no mayor a quince (15) días hábiles, el cual es improrrogable.</p></>
  return <><PageMeta path="/libro-de-reclamaciones" title="Libro de Reclamaciones | Neuracode" description="Libro de Reclamaciones virtual de Neuracode, conforme al Código de Protección y Defensa del Consumidor." />
    <section className="page-hero complaints-hero"><Container><h1>Libro de Reclamaciones</h1><p>Conforme al Código de Protección y Defensa del Consumidor, puedes registrar aquí un reclamo o una queja.</p></Container></section>
    <section className="section"><Container className="topic-body">
      {!complaintsBookReady && <p className="draft-note">Borrador, todavía no recibe reclamos. Falta la razón social, el RUC, el domicilio y el correo que los atenderá.</p>}
      {result ? <div className="complaint-sheet"><h2>Hoja de reclamación N.º {result.numero}</h2><p>Registrada el {result.fecha}.</p>{provider}<dl>{labels.filter(([key]) => sheet[key]).map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{sheet[key]}</dd></div>)}</dl>{notices}<p role="status"><strong>{result.copiaEnviada ? `Enviamos una copia a ${sheet.correo}.` : 'No pudimos enviar la copia por correo. Imprime o guarda esta hoja.'}</strong></p><button type="button" className="button button--primary" onClick={() => window.print()}>Imprimir o guardar en PDF</button></div>
        : <form className="complaint-form" onSubmit={submit}>{provider}
          <fieldset><legend>1. Tus datos</legend>
            <label>Nombres y apellidos<input name="nombre" required maxLength={150} autoComplete="name" /></label>
            <label>DNI, CE o pasaporte<input name="documento" required maxLength={20} /></label>
            <label>Domicilio<input name="domicilio" required maxLength={200} autoComplete="street-address" /></label>
            <label>Teléfono<input name="telefono" type="tel" required maxLength={20} autoComplete="tel" /></label>
            <label>Correo<input name="correo" type="email" required maxLength={150} autoComplete="email" /></label>
            <label>Si eres menor de edad, nombre de tu madre, padre o apoderado<input name="apoderado" maxLength={150} /></label>
          </fieldset>
          <fieldset><legend>2. Lo que contrataste</legend>
            <label>Tipo<select name="bien" defaultValue="Servicio"><option>Servicio</option><option>Producto</option></select></label>
            <label>Monto reclamado, en soles (opcional)<input name="monto" inputMode="decimal" maxLength={12} /></label>
            <label>Descripción, por ejemplo el curso y su fecha<textarea name="descripcion" required rows={2} maxLength={500} /></label>
          </fieldset>
          <fieldset><legend>3. Tu reclamo o queja</legend>
            <label className="choice"><input type="radio" name="tipo" value="Reclamo" required /><span><strong>Reclamo:</strong> no estás conforme con el producto o servicio.</span></label>
            <label className="choice"><input type="radio" name="tipo" value="Queja" /><span><strong>Queja:</strong> tu malestar es por la atención, no por el producto o servicio.</span></label>
            <label>Qué ocurrió<textarea name="detalle" required rows={5} maxLength={3000} /></label>
            <label>Qué solución pides<textarea name="pedido" required rows={3} maxLength={1500} /></label>
          </fieldset>
          <label className="trap" aria-hidden="true">No completar<input name="web" tabIndex={-1} autoComplete="off" /></label>
          {notices}
          <button className="button button--primary" disabled={!complaintsBookReady || status === 'sending'}>{status === 'sending' ? 'Enviando…' : 'Enviar hoja de reclamación'}</button>
          {status === 'error' && <p role="alert" className="form-error">No se registró tu hoja. Inténtalo otra vez o escribe a <a href={`mailto:${legal.correoReclamos}`}>{legal.correoReclamos}</a>.</p>}
        </form>}
    </Container></section>
  </>
}
