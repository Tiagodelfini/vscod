// 1. Buscamos los elementos del menú en la página usando sus IDs
const menuLateral = document.getElementById('menu-lateral');
const botonAbrir = document.getElementById('abrir-menu');
const botonCerrar = document.getElementById('cerrar-menu');
const enlacesMenu = document.querySelectorAll('.menu-lateral ul li a');

// 2. Cuando el usuario hace clic en las 3 líneas, añadimos la clase 'activo' (abre el menú)
botonAbrir.addEventListener('click', () => {
    menuLateral.classList.add('activo');
});

// 3. Cuando el usuario hace clic en la '×', removemos la clase 'activo' (cierra el menú)
botonCerrar.addEventListener('click', () => {
    menuLateral.classList.remove('activo');
});

// 4. Para mayor comodidad: si el usuario hace clic en cualquier opción, el menú se cierra automáticamente
enlacesMenu.forEach(enlace => {
    enlace.addEventListener('click', () => {
        menuLateral.classList.remove('activo');
    });
});

// Nueva función para abrir y cerrar preguntas
  function toggleFaq(btn) {
    const item = btn.parentElement;
    item.classList.toggle('abierto');
  }


  

// Extracted from index.html
function actualizarControlTema() {
  const oscuro = document.body.classList.contains('tema-oscuro')
  const boton = document.getElementById('btn-tema')
  if (!boton) return
  boton.innerHTML = `<i class="ti ti-${oscuro ? 'sun' : 'moon'}" aria-hidden="true"></i>`
  boton.setAttribute('aria-label', oscuro ? 'Activar modo claro' : 'Activar modo oscuro')
  boton.title = oscuro ? 'Activar modo claro' : 'Activar modo oscuro'
}

function aplicarTema(oscuro) {
  document.body.classList.toggle('tema-oscuro', oscuro)
  localStorage.setItem('tema', oscuro ? 'oscuro' : 'claro')
  actualizarControlTema()
}

function toggleTema() {
  aplicarTema(!document.body.classList.contains('tema-oscuro'))
}

function iniciarTema() {
  aplicarTema(localStorage.getItem('tema') === 'oscuro')
}

/* ══════════════════════════════════════
   DATOS INICIALES
══════════════════════════════════════ */
const ADMIN = { usuario:'tiago.delfini', pass:'admin1111', nombre:'Tiago Delfini', rol:'Administrador General' }

let MAESTROS = {
  'saezsantiago29@gmail.com':{ pass:'tkd1235', nombre:'Santiago Saez', sede:'Maestro en: Carlos Paz - Malagueño - Tanti - Siquiman' },
  'valentin.saez':   { pass:'tkd1234', nombre:'Valentin Saez',    sede:'Maestro en : Carlos paz - Tanti' },
  'andres.dibello':    { pass:'tkd1234', nombre:'Andrés Di bello',     sede:'Maestro en: Carlos Paz'   },
  'natalia.daris':    { pass:'tkd1234', nombre:'Natalia Daris',     sede:'Maestro en: Carlos paz - Bialet Masse' }
}

const CINTURONES = {
  blanco:  { label:'Blanco',   bg:'#fff',    border:'1px solid #ccc', text:'#555' },
  puntaamarilla:{ label:'Punta Amarilla', bg:'#FFD750', border:'none', text:'#fff' },
  amarillo:{ label:'Amarillo', bg:'#FFD700', border:'none', text:'#7a5c00' },
  puntaverde: { label:'Punta Verde',   bg:'#90EE90', border:'none', text:'#fff' },
  verde:   { label:'Verde',    bg:'#228B22', border:'none', text:'#fff' },
  puntaazul: { label:'Punta Azul',   bg:'#0000CD', border:'none', text:'#fff' },
  azul:    { label:'Azul',     bg:'#00008B', border:'none', text:'#fff' },
  puntaroja: { label:'Punta Roja',   bg:'#FF6347', border:'none', text:'#fff' },
  rojo:    { label:'Rojo',     bg:'#8B0000', border:'none', text:'#fff' },
  puntanegra: { label:'Punta Negra',   bg:'#555',    border:'none', text:'#fff' },
  negro:   { label:'Negro',    bg:'#111',    border:'none', text:'#fff' }
}

const LOGROS = [
  { id:'l1', nombre:'Primer paso',        desc:'5 clases asistidas',   clases:5,   icono:'ti-shoe'   },
  { id:'l2', nombre:'Constante',          desc:'15 clases asistidas',  clases:15,  icono:'ti-flame'  },
  { id:'l3', nombre:'Dedicado',           desc:'30 clases asistidas',  clases:30,  icono:'ti-star'   },
  { id:'l4', nombre:'Guerrero',           desc:'50 clases asistidas',  clases:50,  icono:'ti-sword'  },
  { id:'l5', nombre:'Proximo Maestro', desc:'100 clases asistidas', clases:100, icono:'ti-trophy' },
   { id:'l5', nombre:'Ejemplo a seguir', desc:'200 clases asistidas', clases:200, icono:'ti-trophy' }
]

/* ══════════════════════════════════════
   ESTADO
══════════════════════════════════════ */
let usuarioActual = null
let esAdmin = false

/* ══════════════════════════════════════
   CARGA INICIAL DESDE localStorage
   — La clave debe existir Y ser un array
     con al menos un elemento para ser
     considerada válida. Cualquier otro
     caso (ausente, null, corrupto, [])
     cae al fallback de datos de prueba.
══════════════════════════════════════ */
function cargarDesdeStorage(clave, fallback) {
  try {
    const raw = localStorage.getItem(clave)
    if (raw === null) return fallback          // clave nunca guardada
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length > 0) return parsed  // ✅ dato válido
    return fallback                            // array vacío o valor inesperado
  } catch (e) {
    return fallback                            // JSON corrupto
  }
}

const ALUMNOS_DEFECTO = [
  { id: 'a1', nombre: 'Juan Pérez',        sede: 'Sede Central',  cinturon: 'blanco',   fecha: '2026-01-10', salon: 'Lun/Mié/Vie', maestro: 'carlos.rodriguez' },
  { id: 'a2', nombre: 'Sofía Rodríguez',   sede: 'Sede Central',  cinturon: 'amarillo', fecha: '2025-11-15', salon: 'Lun/Mié/Vie', maestro: 'carlos.rodriguez' },
  { id: 'a3', nombre: 'Mateo Gómez',       sede: 'Sede Norte',    cinturon: 'verde',    fecha: '2025-05-20', salon: 'Mar/Jue/Sáb', maestro: 'marcela.lopez'    },
  { id: 'a4', nombre: 'Valentina Flores',  sede: 'Sede Sur',      cinturon: 'azul',     fecha: '2024-08-12', salon: 'Sáb/Dom',     maestro: 'julian.perez'     },
  { id: 'a5', nombre: 'Lucas Martínez',    sede: 'Sede Cosquín',  cinturon: 'rojo',     fecha: '2024-03-05', salon: 'Lun/Mié/Vie', maestro: 'ana.gonzalez'     },
  { id: 'a6', nombre: 'Camila Benítez',    sede: 'Sede Central',  cinturon: 'negro',    fecha: '2023-01-22', salon: 'Mar/Jue/Sáb', maestro: 'carlos.rodriguez' }
]

const ASISTENCIAS_DEFECTO = [
  { alumnoId: 'a1', fecha: '2026-05-19', salon: 'Lun/Mié/Vie', estado: 'P', maestro: 'carlos.rodriguez' },
  { alumnoId: 'a2', fecha: '2026-05-19', salon: 'Lun/Mié/Vie', estado: 'P', maestro: 'carlos.rodriguez' },
  { alumnoId: 'a5', fecha: '2026-05-19', salon: 'Lun/Mié/Vie', estado: 'A', maestro: 'ana.gonzalez'     },
  { alumnoId: 'a1', fecha: '2026-05-21', salon: 'Lun/Mié/Vie', estado: 'P', maestro: 'carlos.rodriguez' },
  { alumnoId: 'a2', fecha: '2026-05-21', salon: 'Lun/Mié/Vie', estado: 'A', maestro: 'carlos.rodriguez' },
  { alumnoId: 'a5', fecha: '2026-05-21', salon: 'Lun/Mié/Vie', estado: 'P', maestro: 'ana.gonzalez'     },
  { alumnoId: 'a3', fecha: '2026-05-22', salon: 'Mar/Jue/Sáb', estado: 'P', maestro: 'marcela.lopez'    },
  { alumnoId: 'a6', fecha: '2026-05-22', salon: 'Mar/Jue/Sáb', estado: 'P', maestro: 'carlos.rodriguez' }
]

let alumnos     = cargarDesdeStorage('alumnos',     ALUMNOS_DEFECTO)
let asistencias = cargarDesdeStorage('asistencias', ASISTENCIAS_DEFECTO)

let asistTemporal = {}
let charts = {}

/* ══════════════════════════════════════
   PERSISTENCIA — localStorage
══════════════════════════════════════ */
function guardarEnLocalStorage() {
  localStorage.setItem('alumnos',     JSON.stringify(alumnos))
  localStorage.setItem('asistencias', JSON.stringify(asistencias))
}

/* ══════════════════════════════════════
   EXPORTAR / IMPORTAR — ALUMNOS + ASISTENCIAS
══════════════════════════════════════ */
function exportarAlumnos(){
  const payload = {
    tipo: 'backup-alumnos',
    fecha: new Date().toISOString(),
    alumnos,
    asistencias
  }
  descargarJSON(payload, `alumnos_asistencias_${new Date().toISOString().split('T')[0]}.json`)
}

function importarAlumnos(event){
  const file = event.target.files[0]
  if(!file) return
  const reader = new FileReader()
  reader.onload = (e) => {
    try{
      const data = JSON.parse(e.target.result)
      if(!data || !Array.isArray(data.alumnos) || !Array.isArray(data.asistencias)){
        alert('El archivo no tiene el formato esperado (debe incluir "alumnos" y "asistencias").')
        return
      }
      const accion = confirm(
        `Se encontraron ${data.alumnos.length} alumnos y ${data.asistencias.length} registros de asistencia.\n\n`+
        `Aceptar = REEMPLAZAR los datos actuales por los del archivo.\n`+
        `Cancelar = FUSIONAR (agregar lo nuevo sin borrar lo existente).`
      )
      if(accion){
        alumnos = data.alumnos
        asistencias = data.asistencias
      } else {
        const idsExistentes = new Set(alumnos.map(a=>a.id))
        data.alumnos.forEach(a=>{ if(!idsExistentes.has(a.id)) alumnos.push(a) })
        const claveAsist = a => `${a.alumnoId}|${a.fecha}|${a.salon}`
        const existentesAsist = new Set(asistencias.map(claveAsist))
        data.asistencias.forEach(a=>{ if(!existentesAsist.has(claveAsist(a))) asistencias.push(a) })
      }
      guardarEnLocalStorage()
      renderTodo()
      if(esAdmin) setTimeout(renderGraficos,50)
      alert('Importación completada correctamente.')
    }catch(err){
      alert('No se pudo leer el archivo. Verificá que sea un JSON válido exportado desde esta misma app.')
    }
    event.target.value = ''
  }
  reader.readAsText(file)
}

/* ══════════════════════════════════════
   EXPORTAR / IMPORTAR — MAESTROS
══════════════════════════════════════ */
function exportarMaestros(){
  const payload = {
    tipo: 'backup-maestros',
    fecha: new Date().toISOString(),
    maestros: MAESTROS
  }
  descargarJSON(payload, `maestros_${new Date().toISOString().split('T')[0]}.json`)
}

function importarMaestros(event){
  const file = event.target.files[0]
  if(!file) return
  const reader = new FileReader()
  reader.onload = (e) => {
    try{
      const data = JSON.parse(e.target.result)
      if(!data || typeof data.maestros !== 'object' || Array.isArray(data.maestros)){
        alert('El archivo no tiene el formato esperado (debe incluir "maestros").')
        return
      }
      const accion = confirm(
        `Se encontraron ${Object.keys(data.maestros).length} maestros en el archivo.\n\n`+
        `Aceptar = REEMPLAZAR la lista actual por la del archivo.\n`+
        `Cancelar = FUSIONAR (agregar/actualizar sin borrar los existentes).`
      )
      if(accion){
        MAESTROS = data.maestros
      } else {
        Object.assign(MAESTROS, data.maestros)
      }
      renderMaestros()
      alert('Importación completada correctamente.')
    }catch(err){
      alert('No se pudo leer el archivo. Verificá que sea un JSON válido exportado desde esta misma app.')
    }
    event.target.value = ''
  }
  reader.readAsText(file)
}

/* ══════════════════════════════════════
   HELPER COMÚN DE DESCARGA
══════════════════════════════════════ */
function descargarJSON(objeto, nombreArchivo){
  const blob = new Blob([JSON.stringify(objeto, null, 2)], {type:'application/json'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nombreArchivo
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

document.getElementById('asist-fecha').value = new Date().toISOString().split('T')[0]
document.getElementById('al-fecha').value    = new Date().toISOString().split('T')[0]

/* ══════════════════════════════════════
   LOGIN / LOGOUT
══════════════════════════════════════ */
function togglePass(){
  const i=document.getElementById('login-pass'), ic=document.getElementById('ojo-icon')
  const oculto=i.type==='password'
  i.type=oculto?'text':'password'
  ic.className=oculto?'ti ti-eye-off':'ti ti-eye'
}
// Funciones de apertura y cierre del menú de acceso
function abrirModalLogin() {
  const modal = document.getElementById('modal-login-flotante');
  modal.classList.add('visible');
  setTimeout(() => document.getElementById('login-user').focus(), 200);
}

function cerrarModalLogin() {
  const modal = document.getElementById('modal-login-flotante');
  modal.classList.remove('visible');
  document.getElementById('login-err').textContent = '';
  // Esperamos a que termine la animación de salida antes de vaciar los campos
  setTimeout(() => {
    document.getElementById('login-user').value = '';
    document.getElementById('login-pass').value = '';
  }, 350);
}

function validarLogin(e){
  if(e && e.preventDefault) e.preventDefault();
  const user = (document.getElementById('login-user').value||'').trim().toLowerCase()
  const pass = (document.getElementById('login-pass').value||'').trim()
  const err  = document.getElementById('login-err')
  if(!user||!pass){ err.textContent='Completá usuario y contraseña.'; return }

  if(user===ADMIN.usuario && pass===ADMIN.pass){
    usuarioActual = { usuario: ADMIN.usuario, nombre: ADMIN.nombre, rol: ADMIN.rol }
    esAdmin = true
    cerrarModalLogin()
    mostrarBotonesApp()
    iniciarApp()
    return
  }
  const m = MAESTROS[user]
  if(m && m.pass===pass){
    usuarioActual = { usuario: user, nombre: m.nombre, rol: 'Maestro — '+m.sede }
    esAdmin = false
    cerrarModalLogin()
    mostrarBotonesApp()
    iniciarApp()
    return
  }
  err.textContent = 'Usuario o contraseña incorrectos.'
}

function mostrarBotonesApp(){
  document.getElementById('btn-acceso-menu').style.display = 'none';
  document.getElementById('btn-salir-top').style.display   = 'inline-flex';
  document.getElementById('btn-gestion-top').style.display = 'inline-flex';
}

function volverAGestion(){
  cambiarPantalla('s-app');
}

function cerrarSesion(){
  usuarioActual = null; esAdmin = false; asistTemporal = {};
  // Ocultar pantalla app y volver al contenido público
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('visible'));
  document.querySelector('.contenido').style.display='';
  // Resetear botones topbar
  document.getElementById('btn-acceso-menu').style.display = 'inline-flex';
  document.getElementById('btn-salir-top').style.display = 'none';
  document.getElementById('btn-gestion-top').style.display = 'none';
  // Destruir gráficos
  Object.values(charts).forEach(c => c.destroy());
  charts = {};
}

/* ══════════════════════════════════════
   INICIAR APP
══════════════════════════════════════ */
function iniciarApp(){
  document.getElementById('tb-nombre').innerHTML=
    usuarioActual.nombre+(esAdmin?'<span class="admin-badge">ADMIN</span>':'')
  document.getElementById('tb-rol').textContent=usuarioActual.rol

  // Construir tabs según rol
  const tabsDef = esAdmin
    ? [{id:'dashboard',icon:'ti-layout-dashboard',label:'Dashboard'},
       {id:'maestros', icon:'ti-user-shield',      label:'Maestros'},
       {id:'alumnos',  icon:'ti-users',             label:'Alumnos'},
       {id:'asistencia',icon:'ti-calendar-check',  label:'Asistencia'},
       {id:'logros',   icon:'ti-trophy',            label:'Logros'}]
    : [{id:'alumnos',  icon:'ti-users',             label:'Alumnos'},
       {id:'asistencia',icon:'ti-calendar-check',  label:'Asistencia'},
       {id:'logros',   icon:'ti-trophy',            label:'Logros'}]

  document.getElementById('tabs-nav').innerHTML = tabsDef.map((t,i)=>
    `<button class="tab${i===0?' activo':''}" onclick="irTab('${t.id}',this)">
      <i class="ti ${t.icon}" aria-hidden="true"></i>${t.label}
    </button>`
  ).join('')

  // Card agregar alumno: solo admin o maestro propio
  document.getElementById('card-agregar-alumno').style.display='block'
  // Filtros: admin ve todos, maestro solo su sede
  document.getElementById('filtros-alumnos').style.display=esAdmin?'flex':'none'

  cambiarPantalla('s-app')
  // Ocultar contenido público
  document.querySelector('.contenido').style.display='none'
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('visible'))
  document.getElementById('tab-'+tabsDef[0].id).classList.add('visible')

  renderTodo()
  if(esAdmin) setTimeout(renderGraficos,100)
}

/* ══════════════════════════════════════
   NAVEGACIÓN
══════════════════════════════════════ */
function cambiarPantalla(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('visible'))
  document.getElementById(id).classList.add('visible')
}

function irTab(id,btn){
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('visible'))
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('activo'))
  document.getElementById('tab-'+id).classList.add('visible')
  btn.classList.add('activo')
  if(id==='asistencia') renderAsistencia()
  if(id==='logros')     renderLogros()
  if(id==='dashboard')  { renderDashStats(); setTimeout(renderGraficos,50) }
  if(id==='maestros')   renderMaestros()
}

function cerrarModal(id){ document.getElementById(id).classList.remove('visible') }

/* ══════════════════════════════════════
   HELPERS
══════════════════════════════════════ */
function ini(nombre){ return nombre.split(' ').map(w=>w[0]||'').join('').slice(0,2).toUpperCase() }
function clasesAlumno(id){ return asistencias.filter(a=>a.alumnoId===id&&a.estado==='P').length }
function pctAlumno(id){
  const t=asistencias.filter(a=>a.alumnoId===id).length
  return t?Math.round((clasesAlumno(id)/t)*100):0
}
function rangoAlumno(cl){
  if(cl>=200)return{label:'Ejemplo a seguir',bg:'#E6F1FB',color:'#0847'}
  if(cl>=100)return{label:'Proximo Maestro',bg:'#E6F1FB',color:'#0C447C'}
  if(cl>=50) return{label:'Guerrero',           bg:'#FAEEDA',color:'#633806'}
  if(cl>=30) return{label:'Dedicado',           bg:'#EAF3DE',color:'#3B6D11'}
  if(cl>=15) return{label:'Constante',          bg:'#fee2e2',color:'#991b1b'}
  if(cl>=5)  return{label:'Primer paso',        bg:'#f0f0f0',color:'#444'}
  return            {label:'Iniciando',          bg:'#f5f5f5',color:'#888'}
}
function cintaHTML(c){
  const d=CINTURONES[c]||CINTURONES.blanco
  return`<span class="cinta-badge" style="background:${d.bg};${d.border?'border:'+d.border+';':''}color:${d.text}">
    <span class="cinta-dot" style="background:${d.bg};${c==='blanco'?'border:1px solid #ccc':''}"></span>${d.label}</span>`
}
function alumnosVisibles(){
  return esAdmin ? alumnos : alumnos.filter(a=>a.maestro===usuarioActual.usuario)
}

/* ══════════════════════════════════════
   RENDER GENERAL
══════════════════════════════════════ */
function renderTodo(){
  renderStats()
  renderTablaAlumnos()
  renderAsistencia()
  renderLogros()
  if(esAdmin){ renderDashStats(); renderMaestros() }
}

/* ── Stats alumnos ── */
function renderStats(){
  const lista=alumnosVisibles()
  const hoy=new Date().toISOString().split('T')[0]
  const phoy=asistencias.filter(a=>a.fecha===hoy&&a.estado==='P').length
  const tcl=asistencias.filter(a=>a.estado==='P').length
  document.getElementById('stats-alumnos').innerHTML=`
    <div class="stat-card"><div class="sc-label">Alumnos</div><div class="sc-valor">${lista.length}</div><div class="sc-sub">${esAdmin?'total escuela':'en tu sede'}</div></div>
    <div class="stat-card"><div class="sc-label">Presentes hoy</div><div class="sc-valor">${phoy}</div><div class="sc-sub">${hoy}</div></div>
    <div class="stat-card"><div class="sc-label">Clases totales</div><div class="sc-valor">${tcl}</div><div class="sc-sub">asistencias</div></div>
  `
}

/* ── Dashboard stats (admin) ── */
function renderDashStats(){
  const sedes=['Carlos Paz','Malagueño','Tanti', 'Siquiman','Sede Bialet Masse', 'Sede La Falda']
  const totalM=Object.keys(MAESTROS).length
  document.getElementById('dash-stats').innerHTML=`
    <div class="stat-card"><div class="sc-label">Total alumnos</div><div class="sc-valor">${alumnos.length}</div><div class="sc-sub">toda la escuela</div></div>
    <div class="stat-card"><div class="sc-label">Maestros activos</div><div class="sc-valor">${totalM}</div><div class="sc-sub">${sedes.length} sedes</div></div>
    <div class="stat-card"><div class="sc-label">Clases registradas</div><div class="sc-valor">${asistencias.filter(a=>a.estado==='P').length}</div><div class="sc-sub">asistencias</div></div>
    <div class="stat-card"><div class="sc-label">Logros obtenidos</div><div class="sc-valor">${alumnos.reduce((s,a)=>s+LOGROS.filter(l=>clasesAlumno(a.id)>=l.clases).length,0)}</div><div class="sc-sub">en total</div></div>
  `
}

/* ══════════════════════════════════════
   GRÁFICOS (admin)
══════════════════════════════════════ */
function renderGraficos(){
  const sedes=['Carlos Paz','Malagueño','Tanti', 'Siquiman','Bialet Masse', 'La Falda']
  const cintNames=['blanco','amarillo','verde','azul','rojo','negro']
  const cintColors=['#e0e0e0','#FFD700','#228B22','#00008B','#8B0000','#111']

  // Alumnos por sede
  if(charts['sedes']) charts['sedes'].destroy()
  const ctxS=document.getElementById('chart-sedes')
  if(ctxS) charts['sedes']=new Chart(ctxS,{
    type:'bar',
    data:{labels:sedes.map(s=>s.replace('Sede ','')),
      datasets:[{data:sedes.map(s=>alumnos.filter(a=>a.sede===s).length),
        backgroundColor:'#185FA5',borderRadius:6}]},
    options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{stepSize:1}}}}
  })

  // Cinturones
  if(charts['cint']) charts['cint'].destroy()
  const ctxC=document.getElementById('chart-cinturones')
  const cintData=cintNames.map(c=>alumnos.filter(a=>a.cinturon===c).length)
  if(ctxC&&cintData.some(v=>v>0)) charts['cint']=new Chart(ctxC,{
    type:'doughnut',
    data:{labels:cintNames.map(c=>CINTURONES[c].label),
      datasets:[{data:cintData,backgroundColor:cintColors,borderWidth:2,borderColor:'#fff'}]},
    options:{plugins:{legend:{position:'right',labels:{font:{size:11}}}}}
  })

  // Asistencia últimas fechas
  if(charts['asist']) charts['asist'].destroy()
  const fechas=[...new Set(asistencias.map(a=>a.fecha))].sort().slice(-7)
  const ctxA=document.getElementById('chart-asist')
  if(ctxA) charts['asist']=new Chart(ctxA,{
    type:'line',
    data:{labels:fechas.length?fechas:['Sin datos'],
      datasets:[
        {label:'Presentes',data:fechas.map(f=>asistencias.filter(a=>a.fecha===f&&a.estado==='P').length),borderColor:'#15803d',backgroundColor:'rgba(21,128,61,.1)',tension:.3,fill:true},
        {label:'Ausentes', data:fechas.map(f=>asistencias.filter(a=>a.fecha===f&&a.estado==='A').length),borderColor:'#b91c1c',backgroundColor:'rgba(185,28,28,.07)',tension:.3,fill:true}
      ]},
    options:{plugins:{legend:{position:'bottom',labels:{font:{size:11}}}},scales:{y:{beginAtZero:true,ticks:{stepSize:1}}}}
  })

  // Rangos
  if(charts['rangos']) charts['rangos'].destroy()
  const rangosLabels=['Iniciando','Primer paso','Constante','Dedicado','Guerrero','Proximo Maestro', 'Ejemplo a seguir']
  const rangosData=rangosLabels.map(r=>alumnos.filter(a=>rangoAlumno(clasesAlumno(a.id)).label===r).length)
  const ctxR=document.getElementById('chart-rangos')
  if(ctxR) charts['rangos']=new Chart(ctxR,{
    type:'bar',
    data:{labels:rangosLabels,
      datasets:[{data:rangosData,backgroundColor:['#f0f0f0','#e5e7eb','#fee2e2','#dcfce7','#fef9c3','#E6F1FB'],borderRadius:6}]},
    options:{indexAxis:'y',plugins:{legend:{display:false}},scales:{x:{beginAtZero:true,ticks:{stepSize:1}}}}
  })
}

/* ══════════════════════════════════════
   MAESTROS (admin)
══════════════════════════════════════ */
function agregarMaestro(){
  const nombre=document.getElementById('m-nombre').value.trim()
  const sede=document.getElementById('m-sede').value
  const user=document.getElementById('m-user').value.trim().toLowerCase()
  const pass=document.getElementById('m-pass').value.trim()
  if(!nombre||!user||!pass){alert('Completá todos los campos.');return}
  if(MAESTROS[user]||user===ADMIN.usuario){alert('Ese usuario ya existe.');return}
  if(pass.length<4){alert('La contraseña debe tener al menos 4 caracteres.');return}
  MAESTROS[user]={pass,nombre,sede}
  document.getElementById('m-nombre').value=''
  document.getElementById('m-user').value=''
  document.getElementById('m-pass').value=''
  renderMaestros()
}

function renderMaestros(){
  const wrap=document.getElementById('tabla-maestros')
  const lista=Object.entries(MAESTROS)
  if(!lista.length){wrap.innerHTML='<div class="empty-state"><i class="ti ti-users" aria-hidden="true"></i>Sin maestros.</div>';return}
  wrap.innerHTML=`<table>
    <thead><tr><th>Maestro</th><th>Sede</th><th>Usuario</th><th>Alumnos</th><th></th></tr></thead>
    <tbody>${lista.map(([u,m])=>{
      const cant=alumnos.filter(a=>a.maestro===u).length
      return`<tr>
        <td><div style="display:flex;align-items:center;gap:8px"><div class="avatar">${ini(m.nombre)}</div><strong>${m.nombre}</strong></div></td>
        <td><span class="sede-pill">${m.sede}</span></td>
        <td style="font-size:12px;color:var(--muted)">${u}</td>
        <td style="font-weight:700">${cant}</td>
        <td><div style="display:flex;gap:6px">
          <button class="btn-edit" onclick="abrirEditMaestro('${u}')"><i class="ti ti-edit" aria-hidden="true"></i></button>
          <button class="btn-rojo" onclick="eliminarMaestro('${u}')"><i class="ti ti-trash" aria-hidden="true"></i></button>
        </div></td>
      </tr>`
    }).join('')}</tbody>
  </table>`
}

function abrirEditMaestro(u){
  const m=MAESTROS[u]
  document.getElementById('medit-usuario').value=u
  document.getElementById('medit-nombre').value=m.nombre
  document.getElementById('medit-sede').value=m.sede
  document.getElementById('medit-user').value=u
  document.getElementById('medit-pass').value=m.pass
  document.getElementById('modal-maestro-titulo').innerHTML=`<i class="ti ti-edit" style="margin-right:6px;color:var(--azul)" aria-hidden="true"></i>Editar maestro`
  document.getElementById('modal-maestro').classList.add('visible')
}

function guardarMaestro(){
  const viejoU=document.getElementById('medit-usuario').value
  const nombre=document.getElementById('medit-nombre').value.trim()
  const sede=document.getElementById('medit-sede').value
  const nuevoU=document.getElementById('medit-user').value.trim().toLowerCase()
  const pass=document.getElementById('medit-pass').value.trim()
  if(!nombre||!nuevoU||!pass){alert('Completá todos los campos.');return}
  if(pass.length<4){alert('La contraseña debe tener al menos 4 caracteres.');return}
  if(nuevoU!==viejoU){
    if(MAESTROS[nuevoU]||nuevoU===ADMIN.usuario){alert('Ese usuario ya existe.');return}
    delete MAESTROS[viejoU]
    alumnos.forEach(a=>{ if(a.maestro===viejoU)a.maestro=nuevoU })
    asistencias.forEach(a=>{ if(a.maestro===viejoU)a.maestro=nuevoU })
  }
  MAESTROS[nuevoU]={pass,nombre,sede}
  cerrarModal('modal-maestro')
  renderMaestros()
}

function eliminarMaestro(u){
  if(!confirm(`¿Eliminar al maestro ${MAESTROS[u].nombre}?`))return
  delete MAESTROS[u]
  renderMaestros()
  renderTablaAlumnos()
}

/* ══════════════════════════════════════
   ALUMNOS
══════════════════════════════════════ */
function agregarAlumno(){
  const nombre=document.getElementById('al-nombre').value.trim()
  if(!nombre){alert('Ingresá el nombre del alumno.');return}
  alumnos.push({
    id:'a'+Date.now(), nombre,
    sede:document.getElementById('al-sede').value,
    cinturon:document.getElementById('al-cinturon').value,
    fecha:document.getElementById('al-fecha').value,
    salon:document.getElementById('al-salon').value,
    maestro:usuarioActual.usuario
  })
  document.getElementById('al-nombre').value=''
  guardarEnLocalStorage()
  renderTodo()
  if(esAdmin) setTimeout(renderGraficos,50)
}

function eliminarAlumno(id){
  if(!confirm('¿Eliminar este alumno y sus asistencias?'))return
  alumnos=alumnos.filter(a=>a.id!==id)
  asistencias=asistencias.filter(a=>a.alumnoId!==id)
  guardarEnLocalStorage()
  renderTodo()
  if(esAdmin) setTimeout(renderGraficos,50)
}

function abrirEdicion(id){
  const a=alumnos.find(x=>x.id===id)
  document.getElementById('edit-id').value=id
  document.getElementById('edit-nombre').value=a.nombre
  document.getElementById('edit-sede').value=a.sede
  document.getElementById('edit-cinturon').value=a.cinturon
  document.getElementById('edit-fecha').value=a.fecha||''
  document.getElementById('edit-salon').value=a.salon
  document.getElementById('modal-alumno').classList.add('visible')
}

function guardarEdicion(){
  const id=document.getElementById('edit-id').value
  const a=alumnos.find(x=>x.id===id)
  a.nombre=document.getElementById('edit-nombre').value.trim()||a.nombre
  a.sede=document.getElementById('edit-sede').value
  a.cinturon=document.getElementById('edit-cinturon').value
  a.fecha=document.getElementById('edit-fecha').value
  a.salon=document.getElementById('edit-salon').value
  cerrarModal('modal-alumno')
  guardarEnLocalStorage()
  renderTodo()
}

function renderTablaAlumnos(){
  const filtroSede=document.getElementById('filtro-sede')?.value||''
  const filtroSalon=document.getElementById('filtro-salon')?.value||''
  let lista=alumnosVisibles()
  if(filtroSede) lista=lista.filter(a=>a.sede===filtroSede)
  if(filtroSalon) lista=lista.filter(a=>a.salon===filtroSalon)

  const wrap=document.getElementById('tabla-alumnos')
  document.getElementById('count-alumnos').textContent=lista.length+' alumno'+(lista.length!==1?'s':'')

  if(!lista.length){wrap.innerHTML='<div class="empty-state"><i class="ti ti-users" aria-hidden="true"></i>Sin alumnos.</div>';return}

  wrap.innerHTML=`<table>
    <thead><tr><th>Alumno</th><th>Sede</th><th>Cinturón</th><th>Salón</th><th>Ingreso</th><th>Clases</th><th>Rango</th><th></th></tr></thead>
    <tbody>${lista.map(a=>{
      const cl=clasesAlumno(a.id), pct=pctAlumno(a.id), rango=rangoAlumno(cl)
      return`<tr>
        <td><div style="display:flex;align-items:center;gap:8px"><div class="avatar">${ini(a.nombre)}</div><strong>${a.nombre}</strong></div></td>
        <td><span class="sede-pill">${a.sede}</span></td>
        <td>${cintaHTML(a.cinturon)}</td>
        <td style="font-size:12px;color:var(--muted)">${a.salon}</td>
        <td style="font-size:12px;color:var(--muted)">${a.fecha||'—'}</td>
        <td><div style="font-weight:700">${cl}</div><div class="prog-bar"><div class="prog-fill" style="width:${Math.min(pct,100)}%"></div></div><div class="prog-label">${pct}%</div></td>
        <td><span class="rango-pill" style="background:${rango.bg};color:${rango.color}">${rango.label}</span></td>
        <td><div style="display:flex;gap:5px">
          ${esAdmin?`<button class="btn-edit" onclick="abrirEdicion('${a.id}')"><i class="ti ti-edit" aria-hidden="true"></i></button>`:''}
          <button class="btn-rojo" onclick="eliminarAlumno('${a.id}')"><i class="ti ti-trash" aria-hidden="true"></i></button>
        </div></td>
      </tr>`
    }).join('')}</tbody>
  </table>`
}

/* ══════════════════════════════════════
   ASISTENCIA
══════════════════════════════════════ */
function renderAsistencia(){
  const salon=document.getElementById('asist-salon').value
  const lista=alumnosVisibles().filter(a=>a.salon===salon)
  const wrap=document.getElementById('lista-asistencia')
  if(!lista.length){wrap.innerHTML='<div class="empty-state"><i class="ti ti-users" aria-hidden="true"></i>Sin alumnos en este salón.</div>';renderHistorial();return}
  wrap.innerHTML=lista.map(a=>{
    const est=asistTemporal[a.id]||null
    return`<div class="asist-row">
      <div class="asist-info">
        <div class="avatar">${ini(a.nombre)}</div>
        <div><div style="font-size:14px;font-weight:600">${a.nombre}</div><div style="font-size:12px;color:var(--muted)">${cintaHTML(a.cinturon)}</div></div>
      </div>
      <div class="asist-btns">
        <button class="btn-p${est==='P'?' sel':''}" onclick="marcarAsist('${a.id}','P')" aria-label="Presente"><i class="ti ti-check" aria-hidden="true"></i></button>
        <button class="btn-a${est==='A'?' sel':''}" onclick="marcarAsist('${a.id}','A')" aria-label="Ausente"><i class="ti ti-x" aria-hidden="true"></i></button>
      </div>
    </div>`
  }).join('')
  renderHistorial()
}

function marcarAsist(id,est){
  if(asistTemporal[id]===est)delete asistTemporal[id]; else asistTemporal[id]=est
  renderAsistencia()
}

function guardarAsistencia(){
  const fecha=document.getElementById('asist-fecha').value
  const salon=document.getElementById('asist-salon').value
  if(!fecha){alert('Seleccioná una fecha.');return}
  const ids=Object.keys(asistTemporal)
  if(!ids.length){alert('Marcá al menos un alumno.');return}
  ids.forEach(id=>{
    const ex=asistencias.find(a=>a.alumnoId===id&&a.fecha===fecha&&a.salon===salon)
    if(ex)ex.estado=asistTemporal[id]
    else asistencias.push({alumnoId:id,fecha,salon,estado:asistTemporal[id],maestro:usuarioActual.usuario})
  })
  asistTemporal={}
  guardarEnLocalStorage()
  renderAsistencia(); renderTablaAlumnos(); renderLogros(); renderStats()
  if(esAdmin){ renderDashStats(); setTimeout(renderGraficos,50) }
  const al=document.getElementById('alerta-ok')
  al.classList.add('visible'); setTimeout(()=>al.classList.remove('visible'),2500)
}

function renderHistorial(){
  const salon=document.getElementById('asist-salon').value
  const scope=esAdmin?asistencias:asistencias.filter(a=>alumnosVisibles().some(al=>al.id===a.alumnoId))
  const fechas=[...new Set(scope.filter(a=>a.salon===salon).map(a=>a.fecha))].sort().reverse().slice(0,6)
  const wrap=document.getElementById('historial-asist')
  if(!fechas.length){wrap.innerHTML='<div class="empty-state"><i class="ti ti-calendar" aria-hidden="true"></i>Sin registros.</div>';return}
  wrap.innerHTML=fechas.map(f=>{
    const reg=asistencias.filter(a=>a.fecha===f&&a.salon===salon)
    return`<div class="hist-fila">
      <strong>${f}</strong>
      <div style="display:flex;gap:14px">
        <span style="color:#15803d"><i class="ti ti-check" style="font-size:13px" aria-hidden="true"></i> ${reg.filter(a=>a.estado==='P').length} presentes</span>
        <span style="color:#b91c1c"><i class="ti ti-x" style="font-size:13px" aria-hidden="true"></i> ${reg.filter(a=>a.estado==='A').length} ausentes</span>
      </div>
    </div>`
  }).join('')
}

/* ══════════════════════════════════════
   LOGROS
══════════════════════════════════════ */
function renderLogros(){
  const filtro=document.getElementById('logros-salon').value
  const lista=alumnosVisibles().filter(a=>!filtro||a.salon===filtro)
  const wrap=document.getElementById('lista-logros')
  if(!lista.length){wrap.innerHTML='<div class="empty-state"><i class="ti ti-trophy" aria-hidden="true"></i>Sin alumnos.</div>';return}
  wrap.innerHTML=lista.map(a=>{
    const cl=clasesAlumno(a.id),pct=pctAlumno(a.id),rango=rangoAlumno(cl)
    const ok=LOGROS.filter(l=>cl>=l.clases).length
    const sig=LOGROS.find(l=>cl<l.clases)
    const ps=sig?Math.round((cl/sig.clases)*100):100
    return`<div class="card">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px">
        <div style="display:flex;align-items:center;gap:12px">
          <div class="avatar" style="width:42px;height:42px;font-size:13px">${ini(a.nombre)}</div>
          <div><div style="font-size:15px;font-weight:700">${a.nombre}</div><div style="font-size:12px;color:var(--muted);margin-top:3px">${cintaHTML(a.cinturon)} &nbsp;${a.salon}</div></div>
        </div>
        <span class="rango-pill" style="background:${rango.bg};color:${rango.color}">${rango.label}</span>
      </div>
      <div style="display:flex;gap:18px;font-size:13px;margin-bottom:14px;flex-wrap:wrap">
        <span><strong>${cl}</strong> <span style="color:var(--muted)">clases</span></span>
        <span><strong>${pct}%</strong> <span style="color:var(--muted)">asistencia</span></span>
        <span><strong>${ok}/${LOGROS.length}</strong> <span style="color:var(--muted)">logros</span></span>
      </div>
      ${sig?`<div style="font-size:12px;color:var(--muted);margin-bottom:14px">Próximo logro: <strong style="color:#111">${sig.nombre}</strong> — faltan ${sig.clases-cl} clases<div class="prog-bar" style="margin-top:5px"><div class="prog-fill" style="width:${ps}%"></div></div></div>`
           :`<div style="font-size:12px;color:#15803d;font-weight:700;margin-bottom:14px">¡Todos los logros obtenidos!</div>`}
      <div>${LOGROS.map(l=>{const o=cl>=l.clases;return`<div class="logro-item">
        <div class="logro-icono ${o?'ok':'no'}"><i class="ti ${l.icono}" aria-hidden="true"></i></div>
        <div class="logro-texto"><div class="nombre">${l.nombre}</div><div class="desc">${l.desc}</div></div>
        <span class="logro-estado ${o?'ok':'no'}">${o?'Obtenido':'Pendiente'}</span>
      </div>`}).join('')}</div>
    </div>`
  }).join('')
}


 function toggleMenu() {
      document.getElementById('sidebar').classList.toggle('visible');
      document.getElementById('overlay').classList.toggle('visible');
      document.getElementById('btnHam').classList.toggle('abierto');
    }

    function cerrarMenu() {
      document.getElementById('sidebar').classList.remove('visible');
      document.getElementById('overlay').classList.remove('visible');
      document.getElementById('btnHam').classList.remove('abierto');
    }

    function ir(idSeccion, nombreSeccion, boton) {
      document.querySelectorAll('.section').forEach(s => s.classList.remove('visible'));
      document.querySelectorAll('.menu-item').forEach(b => b.classList.remove('activo'));

      const seccion = document.getElementById(idSeccion);
      seccion.classList.add('visible');
      if(boton) boton.classList.add('activo');

      // Reinicia la animación de stagger cada vez que se entra a la sección
      seccion.classList.remove('anim-stagger');
      void seccion.offsetWidth; // fuerza reflow para que el navegador "olvide" la animación anterior
      seccion.classList.add('anim-stagger');

      document.getElementById('topbarSeccion').innerText = nombreSeccion;
      cerrarMenu();
    }

    function toggleFaq(btn) {
      const item = btn.parentElement;
      item.classList.toggle('abierto');
    }

    /* ══════════════════════════════════════
       HORARIOS — datos sede → salones → clases
    ══════════════════════════════════════ */
    const SEDES_HORARIOS = [
      {
        nombre: 'Carlos Paz', emoji: '🏛️', dias: 'Lun · Mié · Vie',
        salones: [
          { nombre: 'Las Ensenadas', clases: [
            { nivel:'Infantil (5–10)', horario:'17:00 – 18:00' },
            { nivel:'Principiantes',   horario:'18:00 – 19:30' },
            { nivel:'Intermedios',     horario:'19:30 – 21:00' },
            { nivel:'Avanzados',       horario:'21:00 – 22:30' }
          ]},
          { nombre: 'Las Malvinas', clases: [
            { nivel:'Infantil (5–10)', horario:'17:00 – 18:00' },
            { nivel:'Principiantes',   horario:'18:00 – 19:30' }
          ]},
          { nombre: 'Sol y Lago', clases: [
            { nivel:'Infantil (5–10)', horario:'16:30 – 17:30' },
            { nivel:'Principiantes',   horario:'17:30 – 19:00' }
          ]},
          { nombre: 'Los Algarrobos', clases: [
            { nivel:'Infantil (5–10)', horario:'17:30 – 18:30' },
            { nivel:'Intermedios',     horario:'18:30 – 20:00' }
          ]},
          { nombre: 'Altos de San Pedro', clases: [
            { nivel:'Infantil (5–10)', horario:'17:00 – 18:00' },
            { nivel:'Principiantes',   horario:'18:00 – 19:30' }
          ]},
          { nombre: 'C.J. Edad Dorada', clases: [
            { nivel:'Adultos / Tercera edad', horario:'10:00 – 11:30' }
          ]}
        ]
      },
      {
        nombre: 'Malagueño', emoji: '🏢', dias: 'Lun · Mié · Vie',
        salones: [
          { nombre: 'Martin Ferreyra', clases: [
            { nivel:'Infantil (5–10)', horario:'16:30 – 17:30' },
            { nivel:'Principiantes',   horario:'17:30 – 19:00' },
            { nivel:'Intermedios',     horario:'19:00 – 20:30' }
          ]}
        ]
      },
      {
        nombre: 'Tanti', emoji: '🏫', dias: 'Mar · Jue · Sáb',
        salones: [
          { nombre: 'Parador Stadium', clases: [
            { nivel:'Infantil (5–10)', horario:'17:00 – 18:00' },
            { nivel:'Principiantes',   horario:'18:00 – 19:30' }
          ]},
          { nombre: 'Instituto San Jose', clases: [
            { nivel:'Intermedios', horario:'18:00 – 19:30' },
            { nivel:'Avanzados',   horario:'19:30 – 21:00' }
          ]}
        ]
      },
      {
        nombre: 'Siquiman', emoji: '🏫', dias: 'Mar · Jue · Sáb',
        salones: [
          { nombre: 'Soum', clases: [
            { nivel:'Infantil (5–10)', horario:'17:00 – 18:00' },
            { nivel:'Principiantes',   horario:'18:00 – 19:30' },
            { nivel:'Avanzados',       horario:'19:30 – 21:00' }
          ]}
        ]
      },
      {
        nombre: 'La Falda', emoji: '🏫', dias: 'Mar · Jue · Sáb',
        salones: [
          { nombre: 'Atletico La Falda', clases: [
            { nivel:'Infantil (5–10)', horario:'17:00 – 18:00' },
            { nivel:'Principiantes',   horario:'18:00 – 19:30' }
          ]},
          { nombre: 'Centro de Jubilados', clases: [
            { nivel:'Adultos / Tercera edad', horario:'19:30 – 21:00' }
          ]}
        ]
      },
      {
        nombre: 'Bialet Masse', emoji: '⛳', dias: 'Sáb · Dom',
        salones: [
          { nombre: 'Bialet Masse', clases: [
            { nivel:'Todas las edades', horario:'10:00 – 12:00' },
            { nivel:'Competición',      horario:'15:00 – 17:00' }
          ]}
        ]
      }
    ];

    function renderHorarios(){
      const cont = document.getElementById('sede-grid');
      if(!cont) return;
      cont.innerHTML = SEDES_HORARIOS.map((sede, si) => `
        <div class="sede-card" id="sede-card-${si}" style="animation-delay:${si * 0.08}s">
          <button class="sede-toggle" onclick="toggleSede(${si})">
            <div>
              <div class="sede-nombre">${sede.emoji} ${sede.nombre}</div>
              <div class="sede-sub">${sede.dias} · ${sede.salones.length} salón${sede.salones.length>1?'es':''}</div>
            </div>
            <i class="ti ti-chevron-down chev"></i>
          </button>
          <div class="sede-salones">
            ${sede.salones.map((salon, sai) => `
              <div class="salon-item" id="salon-item-${si}-${sai}">
                <button class="salon-toggle" onclick="toggleSalon(${si},${sai})">
                  <span>🥋 ${salon.nombre}<small>${salon.clases.length} clase${salon.clases.length>1?'s':''}</small></span>
                  <i class="ti ti-chevron-down chev-s"></i>
                </button>
                <div class="salon-horarios">
                  ${salon.clases.map(c => `
                    <div class="fila"><span class="muted">${c.nivel}</span><span class="strong">${c.horario}</span></div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('');
    }

    function toggleSede(idx){
      document.getElementById(`sede-card-${idx}`).classList.toggle('abierta');
    }

    function toggleSalon(si, sai){
      document.getElementById(`salon-item-${si}-${sai}`).classList.toggle('abierto');
    }

    function irALogin() {
      abrirModalLogin();
    }

    /* ══════════════════════════════════════
       INICIALIZACIÓN DEL CONTENIDO PÚBLICO
    ══════════════════════════════════════ */
    iniciarTema();
    renderHorarios();
