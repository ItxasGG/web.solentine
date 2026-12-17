/** Campos y textos de cada tipo de consulta. Un solo formulario para toda la web. */
export type Campo = {
  id: string; etiqueta: string; tipo: 'text' | 'email' | 'tel' | 'contacto' | 'textarea' | 'select' | 'number';
  obligatorio?: boolean; opciones?: 'marcas' | 'equipos' | 'convocatorias' | 'decisiones' | { v: string; t: string }[];
  ayuda?: string; autocomplete?: string; error?: string; otroAviso?: string;
};
export type Motivo = { id: string; etiqueta: string; asunto: string; boton: string; exito: string; campos: Campo[]; enContacto: boolean };

const nombre: Campo = { id: 'nombre', etiqueta: 'Nombre', tipo: 'text', obligatorio: true, autocomplete: 'name', error: 'Escribe tu nombre.' };
const correo: Campo = { id: 'correo', etiqueta: 'Correo electrónico', tipo: 'email', obligatorio: true, autocomplete: 'email', error: 'Escribe un correo completo, como nombre@centro.es.' };
const medio: Campo = { id: 'contacto', etiqueta: 'Correo o teléfono', tipo: 'contacto', obligatorio: true, error: 'Escribe un correo o un teléfono al que podamos responderte.' };
const telefono: Campo = { id: 'telefono', etiqueta: 'Teléfono', tipo: 'tel', autocomplete: 'tel', error: 'Revisa el teléfono: necesita al menos 9 cifras.' };
const negocio: Campo = { id: 'negocio', etiqueta: 'Tipo de negocio', tipo: 'select', opciones: [
  { v: 'peluqueria', t: 'Peluquería' }, { v: 'estetica', t: 'Centro de estética' }, { v: 'clinica', t: 'Clínica' }, { v: 'spa', t: 'Hotel o spa' }, { v: 'otro', t: 'Otro' } ] };
const isla: Campo = { id: 'isla', etiqueta: 'Isla', tipo: 'select', opciones: ['Mallorca', 'Menorca', 'Ibiza', 'Formentera'].map((t) => ({ v: t, t })) };
const mensaje = (etiqueta: string, obligatorio = false): Campo => ({ id: 'mensaje', etiqueta, tipo: 'textarea', obligatorio, error: 'Cuéntanos brevemente qué necesitas.' });
const equipoSel: Campo = { id: 'equipo', etiqueta: 'Equipo o área de interés', tipo: 'select', opciones: 'equipos', obligatorio: true, error: 'Elige un equipo o «Necesito orientación».' };
const convocatoria: Campo = { id: 'convocatoria', etiqueta: 'Curso y fecha', tipo: 'select', opciones: 'convocatorias', obligatorio: true, error: 'Elige una fecha.' };

export const motivos: Motivo[] = [
  { id: 'general', etiqueta: 'Consulta general', asunto: 'Consulta desde la web', boton: 'Enviar consulta', enContacto: true,
    exito: 'Hemos recibido tu consulta. Te responderemos lo antes posible.',
    campos: [nombre, correo, mensaje('Cuéntanos qué necesitas', true), telefono, negocio, isla] },
  { id: 'marca', etiqueta: 'Me interesa una marca', asunto: 'Me interesa una marca', boton: 'Pedir información', enContacto: true,
    exito: 'Hemos recibido tu consulta sobre la marca. Te responderemos lo antes posible.',
    campos: [{ id: 'marca', etiqueta: 'Marca', tipo: 'select', opciones: 'marcas', obligatorio: true, error: 'Elige una marca.' }, nombre, correo, mensaje('¿Qué te gustaría saber?'), telefono, negocio, isla] },
  { id: 'demostracion', etiqueta: 'Solicitar una demostración', asunto: 'Solicitud de demostración', boton: 'Solicitar una demostración', enContacto: true,
    exito: 'Hemos recibido tu solicitud. Te contactaremos para concretar la visita.',
    campos: [equipoSel, nombre, medio, { id: 'disponibilidad', etiqueta: '¿Qué día o franja te viene bien?', tipo: 'text', ayuda: 'Por ejemplo, los martes por la mañana. La visita no queda fijada hasta que te la confirmemos.' }, mensaje('¿Qué quieres comprobar?')] },
  { id: 'tecnica', etiqueta: 'Necesito asistencia técnica', asunto: 'Asistencia técnica', boton: 'Pedir asistencia', enContacto: true,
    exito: 'Hemos recibido tu aviso. Te contactaremos para revisar la incidencia.',
    campos: [{ id: 'aparato', etiqueta: 'Modelo del equipo', tipo: 'text', obligatorio: true, error: 'Escribe la marca o el modelo del equipo.' }, nombre, medio, mensaje('¿Qué ocurre?', true), isla] },
  { id: 'asesoramiento', etiqueta: 'Asesoramiento empresarial', asunto: 'Asesoramiento empresarial', boton: 'Hablar sobre mi negocio', enContacto: true,
    exito: 'Hemos recibido tu consulta. Te contactaremos para hablar de tu negocio.',
    campos: [{ id: 'decision', etiqueta: '¿Qué decisión quieres estudiar?', tipo: 'select', opciones: 'decisiones', obligatorio: true, error: 'Elige una opción. Si no encaja ninguna, marca «Otra decisión».' }, { ...equipoSel, id: 'equipo', etiqueta: 'Equipo que estás valorando', obligatorio: false }, nombre, correo, negocio, isla, mensaje('Cuéntanos algo más')] },
  { id: 'medida', etiqueta: 'Formación para mi equipo', asunto: 'Formación a medida', boton: 'Pedir formación para mi equipo', enContacto: true,
    exito: 'Hemos recibido tu petición. Te contactaremos para preparar la formación.',
    campos: [{ id: 'especialidad', etiqueta: 'Especialidad', tipo: 'select', obligatorio: true, error: 'Elige una especialidad.', opciones: [
      { v: 'peluqueria', t: 'Peluquería' }, { v: 'estetica', t: 'Estética' }, { v: 'aparatologia', t: 'Aparatología' }, { v: 'spas', t: 'Rituales y spa' }, { v: 'gestion', t: 'Gestión y equipos' } ] },
      { ...isla, etiqueta: '¿En qué isla estáis?' }, { id: 'participantes', etiqueta: 'Número aproximado de participantes', tipo: 'number', error: 'Escribe un número mayor que cero.' }, mensaje('¿Qué quiere aprender el equipo?'), nombre, correo, telefono] },
  { id: 'plaza', etiqueta: 'Solicitar plaza', asunto: 'Solicitud de plaza', boton: 'Solicitar plaza', enContacto: false,
    exito: 'Hemos recibido tu solicitud de plaza. Todavía no está confirmada: el equipo te escribirá para decirte si la plaza es tuya.',
    campos: [convocatoria, nombre, correo, telefono, mensaje('¿Quieres preguntar algo?')] },
  { id: 'aviso', etiqueta: 'Avisadme si queda una plaza', asunto: 'Aviso de plaza libre', boton: 'Avisadme si queda una plaza', enContacto: false,
    exito: 'Hemos apuntado tu interés en esta convocatoria. Te avisaremos si queda una plaza.',
    campos: [convocatoria, nombre, correo, telefono] },
];
export const motivo = (id: string) => motivos.find((m) => m.id === id)!;
