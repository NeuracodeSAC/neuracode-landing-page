import legal from './legal.json'

// Los borradores solo se ven en desarrollo o en una vista previa con VITE_SHOW_DRAFTS=1.
export const showDrafts = import.meta.env.DEV || import.meta.env.VITE_SHOW_DRAFTS === '1'
export const complaintsBookReady = Boolean(legal.razonSocial && legal.ruc && legal.domicilio && legal.correoReclamos)
export const complaintsBookVisible = complaintsBookReady || showDrafts
export const termsVisible = legal.condicionesAprobadas || showDrafts
export { legal }
