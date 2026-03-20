// Banco de preguntas con explicaciones
const preguntas = {
  contabilidad: {
    unidad1: [
      { 
        pregunta: "¿Cuál es el objetivo principal de la contabilidad?", 
        opciones: ["Suministrar información útil para la toma de decisiones", "Maximizar las ganancias"], 
        correcta: 0,
        explicacion: "La contabilidad busca brindar información sobre la situación financiera y patrimonial para apoyar la toma de decisiones."
      },
      { 
        pregunta: "El Patrimonio Neto se calcula como:", 
        opciones: ["Activo - Pasivo", "Pasivo - Activo"], 
        correcta: 0,
        explicacion: "El Patrimonio Neto es la diferencia entre los recursos (Activos) y las obligaciones (Pasivos)."
      },
      { 
        pregunta: "¿Qué se denomina Activo?", 
        opciones: ["Recurso con valor económico bajo control de la empresa", "Una obligación con terceros"], 
        correcta: 0,
        explicacion: "Un Activo es un recurso que tiene valor económico y está bajo control de la empresa."
      },
      { 
        pregunta: "¿Qué se denomina Pasivo?", 
        opciones: ["Obligaciones con terceros que deben pagarse en el futuro", "Recursos bajo control de la empresa"], 
        correcta: 0,
        explicacion: "El pasivo representa deudas u obligaciones que la empresa tiene con terceros."
      },
      { 
        pregunta: "¿Cuál de los siguientes es un activo corriente?", 
        opciones: ["Caja", "Maquinaria"], 
        correcta: 0,
        explicacion: "Los activos corrientes son aquellos que se espera convertir en efectivo en menos de un año."
      },
      { 
        pregunta: "¿Cuál de las siguientes es una fuente propia de financiamiento?", 
        opciones: ["Aportes de socios", "Préstamos bancarios"], 
        correcta: 0,
        explicacion: "Las fuentes propias provienen de los dueños de la empresa, mientras que las ajenas provienen de terceros."
      },
      { 
        pregunta: "La ecuación contable fundamental es:", 
        opciones: ["Activo = Pasivo + Patrimonio Neto", "Activo = Patrimonio Neto - Pasivo"], 
        correcta: 0,
        explicacion: "Esta ecuación refleja la estructura financiera de la empresa."
      }
    ],
    unidad2: [
      { 
        pregunta: "¿Cuál es el objetivo de la información contable?", 
        opciones: ["Apoyar la toma de decisiones", "Registrar únicamente las ventas"], 
        correcta: 0,
        explicacion: "La información contable debe apoyar la toma de decisiones de los usuarios internos y externos."
      },
      { 
        pregunta: "¿Qué diferencia a los usuarios internos de los externos?", 
        opciones: ["Los internos toman decisiones dentro de la empresa, los externos son terceros", "Los internos son siempre accionistas, los externos empleados"], 
        correcta: 0,
        explicacion: "Los usuarios internos son directivos, gerentes y operativos; los externos son bancos, proveedores, clientes, organismos estatales, etc."
      },
      { 
        pregunta: "¿Qué tipo de informes reciben los usuarios internos?", 
        opciones: ["Informes de gestión", "Estados financieros"], 
        correcta: 0,
        explicacion: "Los usuarios internos reciben informes de gestión, generalmente confidenciales y con frecuencia variable."
      },
      { 
        pregunta: "¿Qué tipo de informes reciben los usuarios externos?", 
        opciones: ["Estados financieros", "Notas internas de supervisión"], 
        correcta: 0,
        explicacion: "Los usuarios externos reciben estados financieros, elaborados según normativa vigente y no confidenciales."
      },
      { 
        pregunta: "¿Cuál es la relación entre el nivel jerárquico y el grado de detalle de la información?", 
        opciones: ["A mayor jerarquía, menor detalle", "A mayor jerarquía, mayor detalle"], 
        correcta: 0,
        explicacion: "El grado de detalle es inversamente proporcional al nivel jerárquico: directivos prefieren información resumida, operativos necesitan detalle."
      },
      { 
        pregunta: "¿Qué informes integran los estados financieros según la normativa vigente?", 
        opciones: ["Estado de Situación Financiera, Estado de Resultados, Estado de Cambios en el Patrimonio, Estado de Flujo de Efectivo, Notas", "Solo Estado de Resultados"], 
        correcta: 0,
        explicacion: "Los estados financieros incluyen varios informes: situación financiera, resultados, cambios en patrimonio, flujo de efectivo y notas."
      }
    ], 
    unidad3: [
  { 
    pregunta: "¿Qué diferencia existe entre un acto administrativo y un hecho económico?", 
    opciones: ["El acto administrativo no altera el patrimonio, el hecho económico sí", "Ambos modifican el patrimonio de la empresa"], 
    correcta: 0,
    explicacion: "Los actos administrativos no alteran el patrimonio, mientras que los hechos económicos generan variaciones en activos, pasivos o patrimonio."
  },
  { 
    pregunta: "¿Qué caracteriza a los hechos económicos permutativos?", 
    opciones: ["Producen variaciones cualitativas en el patrimonio", "Producen variaciones cuantitativas en el patrimonio"], 
    correcta: 0,
    explicacion: "Los hechos permutativos cambian la composición del patrimonio sin modificar su monto total."
  },
  { 
    pregunta: "¿Qué caracteriza a los hechos económicos modificativos?", 
    opciones: ["Producen variaciones cuantitativas en el patrimonio", "Solo cambian la calidad de los activos"], 
    correcta: 0,
    explicacion: "Los hechos modificativos alteran el monto del patrimonio, generando ganancias o pérdidas."
  },
  { 
    pregunta: "¿Qué documento se genera para registrar un hecho económico?", 
    opciones: ["Un comprobante", "Un memorándum interno"], 
    correcta: 0,
    explicacion: "Cada hecho económico da origen a un comprobante, que sirve como respaldo contable, jurídico e impositivo."
  },
  { 
    pregunta: "¿Cuál de las siguientes funciones cumple un comprobante?", 
    opciones: ["Contable, de control, jurídica e impositiva", "Solo contable"], 
    correcta: 0,
    explicacion: "El comprobante cumple múltiples funciones: contable, de control, jurídica e impositiva."
  },
  { 
    pregunta: "¿Qué diferencia hay entre documentos probatorios y títulos de crédito?", 
    opciones: ["Los probatorios dependen de la operación, los títulos de crédito son autónomos", "Ambos dependen de la operación que los generó"], 
    correcta: 0,
    explicacion: "Los documentos probatorios registran operaciones específicas, mientras que los títulos de crédito tienen valor autónomo."
  }
]
  }
};

// Mostrar materias
function mostrarMateria(materia) {
  const contenido = document.getElementById('contenido');
  contenido.innerHTML = `
    <h2>${materia.toUpperCase()}</h2>
    <p>Selecciona una unidad:</p>
    <button onclick="mostrarUnidad('${materia}', 'unidad1')">Unidad 1</button>
    <button onclick="mostrarUnidad('${materia}', 'unidad2')">Unidad 2</button>
    <button onclick="mostrarUnidad('${materia}', 'unidad3')">Unidad 3</button>
    <br><br>
    <button onclick="volverInicio()">⬅ Volver al inicio</button>
  `;
}

// Mostrar preguntas de una unidad
function mostrarUnidad(materia, unidad) {
  const contenido = document.getElementById('contenido');
  const listaPreguntas = preguntas[materia][unidad];
  let html = `<h3>${materia.toUpperCase()} - ${unidad}</h3>`;
  
  listaPreguntas.forEach((q, i) => {
    html += `<div class="pregunta">
      <p>${q.pregunta}</p>
      ${q.opciones.map((op, j) => 
        `<button onclick="verificarRespuesta('${materia}','${unidad}',${i},${j})">${op}</button>`
      ).join('')}
      <p id="explicacion-${i}" style="display:none; margin-top:0.5rem; color:#555;"></p>
    </div>`;
  });

  // Botones de ejercicios prácticos según la unidad
  if (unidad === "unidad1") {
    html += `
      <br><button onclick="ejercicioCalculo()">Ejercicio: Calcular Patrimonio Neto</button>
      <br><button onclick="ejercicioClasificacion()">Ejercicio: Clasificar Recursos</button>
      <br><button onclick="ejercicioFuentes()">Ejercicio: Identificar Fuentes</button>
      <br><button onclick="ejercicioComplejo()">Ejercicio: Caso Complejo</button>
    `;
  } else if (unidad === "unidad2") {
    html += `
      <br><button onclick="ejercicioUnidad2()">Ejercicio: Clasificar Usuarios e Informes</button>
      <br><button onclick="ejercicioEstadosFinancieros()">Ejercicio: Componentes de los Estados Financieros</button>
      <br><button onclick="ejercicioJerarquiaDetalle()">Ejercicio: Nivel Jerárquico vs Grado de Detalle</button>
    `;
  }
else if (unidad === "unidad3") {
  html += `
    <br><button onclick="ejercicioUnidad3()">Ejercicio: Clasificar Hechos Económicos</button>
    <br><button onclick="ejercicioComprobantes()">Ejercicio: Identificar Comprobantes</button>
    <br><button onclick="ejercicioCasoIntegrado()">Ejercicio: Caso Integrado de Variaciones Patrimoniales</button>
  `;
}
  html += `<br><button onclick="mostrarMateria('${materia}')">⬅ Volver a unidades</button>`;
  contenido.innerHTML = html;
  
}

// Verificar respuesta y mostrar explicación
function verificarRespuesta(materia, unidad, i, j) {
  const pregunta = preguntas[materia][unidad][i];
  const botones = document.querySelectorAll(".pregunta")[i].querySelectorAll("button");
  
  botones.forEach((btn, index) => {
    if (index === pregunta.correcta) {
      btn.style.backgroundColor = "#1abc9c"; // Correcto
    } else {
      btn.style.backgroundColor = "#e74c3c"; // Incorrecto
    }
    btn.disabled = true;
  });

  const explicacion = document.getElementById(`explicacion-${i}`);
  explicacion.innerText = pregunta.explicacion;
  explicacion.style.display = "block";
}

/* ---------------- Ejercicios Unidad 1 ---------------- */
function ejercicioCalculo() { /* ... ya lo tenés definido ... */ }

/* ---------------- Ejercicios Unidad 2 ---------------- */
function ejercicioUnidad2() { /* Clasificar Usuarios e Informes */ }
function verificarEjercicioUnidad2() { /* lógica de verificación */ }

function ejercicioEstadosFinancieros() { /* Selección de componentes */ }
function verificarEstadosFinancieros() { /* lógica de verificación */ }

function ejercicioJerarquiaDetalle() { /* Relación jerarquía-detalle */ }
function verificarJerarquiaDetalle() { /* lógica de verificación */ }
// Ejercicio 2: Clasificar Recursos (avanzado con checkboxes)
function ejercicioClasificacion() {
  const contenido = document.getElementById('contenido');
  contenido.innerHTML = `
    <h3>Ejercicio: Clasificar Recursos</h3>
    <p>La empresa "Servicios del Sur" posee los siguientes recursos. Selecciona todas las categorías que correspondan para cada uno:</p>
    
    <div>
      <p>Vehículos para reparto</p>
      <label><input type="checkbox" id="vehiculo-material"> Material</label>
      <label><input type="checkbox" id="vehiculo-inmaterial"> Inmaterial</label>
      <label><input type="checkbox" id="vehiculo-humano"> Humano</label>
      <label><input type="checkbox" id="vehiculo-financiero"> Financiero</label>
    </div>
    
    <div>
      <p>Software de gestión</p>
      <label><input type="checkbox" id="software-material"> Material</label>
      <label><input type="checkbox" id="software-inmaterial"> Inmaterial</label>
      <label><input type="checkbox" id="software-humano"> Humano</label>
      <label><input type="checkbox" id="software-financiero"> Financiero</label>
    </div>
    
    <div>
      <p>Equipo de empleados administrativos</p>
      <label><input type="checkbox" id="empleados-material"> Material</label>
      <label><input type="checkbox" id="empleados-inmaterial"> Inmaterial</label>
      <label><input type="checkbox" id="empleados-humano"> Humano</label>
      <label><input type="checkbox" id="empleados-financiero"> Financiero</label>
    </div>
    
    <div>
      <p>Capital aportado por los socios</p>
      <label><input type="checkbox" id="capital-material"> Material</label>
      <label><input type="checkbox" id="capital-inmaterial"> Inmaterial</label>
      <label><input type="checkbox" id="capital-humano"> Humano</label>
      <label><input type="checkbox" id="capital-financiero"> Financiero</label>
    </div>
    
    <button onclick="verificarClasificacionAvanzada()">Verificar</button>
    <p id="resultadoClasificacion"></p>
    <br><button onclick="mostrarUnidad('contabilidad','unidad1')">⬅ Volver a preguntas</button>
  `;
}

function verificarClasificacionAvanzada() {
  let resultado = "";
  let conteo = {material:0, inmaterial:0, humano:0, financiero:0};

  const correctas = {
    vehiculo: ["material"],
    software: ["inmaterial","financiero"], // dos categorías válidas
    empleados: ["humano"],
    capital: ["financiero"]
  };

  function seleccionados(prefix) {
    const tipos = [];
    if (document.getElementById(prefix+"-material").checked) tipos.push("material");
    if (document.getElementById(prefix+"-inmaterial").checked) tipos.push("inmaterial");
    if (document.getElementById(prefix+"-humano").checked) tipos.push("humano");
    if (document.getElementById(prefix+"-financiero").checked) tipos.push("financiero");
    return tipos;
  }

  function comparar(nombre, seleccion, esperado) {
    const contieneTodos = esperado.every(cat => seleccion.includes(cat));
    if (contieneTodos) {
      esperado.forEach(cat => conteo[cat]++);
      return `✅ ${nombre}: Correcto (categorías esperadas: ${esperado.join(", ")})<br>`;
    } else {
      return `❌ ${nombre}: Incorrecto. Debe incluir ${esperado.join(", ")}.<br>`;
    }
  }

  resultado += comparar("Vehículos", seleccionados("vehiculo"), correctas.vehiculo);
  resultado += comparar("Software", seleccionados("software"), correctas.software);
  resultado += comparar("Empleados", seleccionados("empleados"), correctas.empleados);
  resultado += comparar("Capital", seleccionados("capital"), correctas.capital);

  resultado += `<hr><strong>Resumen de clasificaciones correctas:</strong><br>`;
  resultado += `Materiales: ${conteo.material}<br>`;
  resultado += `Inmateriales: ${conteo.inmaterial}<br>`;
  resultado += `Humanos: ${conteo.humano}<br>`;
  resultado += `Financieros: ${conteo.financiero}<br>`;

  document.getElementById('resultadoClasificacion').innerHTML = resultado;
}
// Ejercicio 3: Identificar Fuentes (avanzado con checkboxes)
function ejercicioFuentes() {
  const contenido = document.getElementById('contenido');
  contenido.innerHTML = `
    <h3>Ejercicio: Identificar Fuentes</h3>
    <p>La empresa "Industrias del Este" obtuvo los siguientes recursos. Selecciona si provienen de fuente propia o ajena (puede haber más de una opción correcta):</p>
    
    <div>
      <p>Préstamo bancario de $100,000</p>
      <label><input type="checkbox" id="prestamo-propia"> Propia</label>
      <label><input type="checkbox" id="prestamo-ajena"> Ajena</label>
    </div>
    
    <div>
      <p>Ganancias acumuladas de $40,000</p>
      <label><input type="checkbox" id="ganancias-propia"> Propia</label>
      <label><input type="checkbox" id="ganancias-ajena"> Ajena</label>
    </div>
    
    <div>
      <p>Aportes adicionales de socios por $60,000</p>
      <label><input type="checkbox" id="aportes-propia"> Propia</label>
      <label><input type="checkbox" id="aportes-ajena"> Ajena</label>
    </div>
    
    <div>
      <p>Deuda con proveedores por $25,000</p>
      <label><input type="checkbox" id="proveedores-propia"> Propia</label>
      <label><input type="checkbox" id="proveedores-ajena"> Ajena</label>
    </div>
    
    <div>
      <p>Emisión de acciones por $50,000</p>
      <label><input type="checkbox" id="acciones-propia"> Propia</label>
      <label><input type="checkbox" id="acciones-ajena"> Ajena</label>
    </div>
    
    <button onclick="verificarFuentesAvanzado()">Verificar</button>
    <p id="resultadoFuentes"></p>
    <br><button onclick="mostrarUnidad('contabilidad','unidad1')">⬅ Volver a preguntas</button>
  `;
}

function verificarFuentesAvanzado() {
  let resultado = "";

  const correctas = {
    prestamo: ["ajena"],
    ganancias: ["propia"],
    aportes: ["propia"],
    proveedores: ["ajena"],
    acciones: ["propia"] // emisión de acciones = fuente propia
  };

  function seleccionados(prefix) {
    const tipos = [];
    if (document.getElementById(prefix+"-propia").checked) tipos.push("propia");
    if (document.getElementById(prefix+"-ajena").checked) tipos.push("ajena");
    return tipos;
  }

  function comparar(nombre, seleccion, esperado) {
    const contieneTodos = esperado.every(cat => seleccion.includes(cat));
    if (contieneTodos && seleccion.length === esperado.length) {
      return `✅ ${nombre}: Correcto (${esperado.join(", ")})<br>`;
    } else {
      return `❌ ${nombre}: Incorrecto. Debe ser ${esperado.join(", ")}.<br>`;
    }
  }

  resultado += comparar("Préstamo bancario", seleccionados("prestamo"), correctas.prestamo);
  resultado += comparar("Ganancias acumuladas", seleccionados("ganancias"), correctas.ganancias);
  resultado += comparar("Aportes de socios", seleccionados("aportes"), correctas.aportes);
  resultado += comparar("Deuda con proveedores", seleccionados("proveedores"), correctas.proveedores);
  resultado += comparar("Emisión de acciones", seleccionados("acciones"), correctas.acciones);

  document.getElementById('resultadoFuentes').innerHTML = resultado;
}
// Ejercicio 4: Caso Complejo (integrador con valores variados)
function ejercicioComplejo() {
  const contenido = document.getElementById('contenido');
  contenido.innerHTML = `
    <h3>Ejercicio: Caso Complejo</h3>
    <p>La empresa "Servicios del Sur" presenta la siguiente situación:</p>
    <ul>
      <li>Vehículos para reparto: $52,350</li>
      <li>Software de gestión: $28,740</li>
      <li>Equipo de empleados administrativos</li>
      <li>Capital aportado por los socios: $73,920</li>
      <li>Préstamo bancario: $41,580</li>
      <li>Deuda con proveedores: $19,865</li>
      <li>Maquinaria: $82,430</li>
    </ul>

    <p>1️⃣ Clasifica cada recurso según corresponda:</p>
    <!-- Recursos -->
    <div>
      <p>Vehículos</p>
      <label><input type="checkbox" id="vehiculo-material"> Material</label>
      <label><input type="checkbox" id="vehiculo-inmaterial"> Inmaterial</label>
      <label><input type="checkbox" id="vehiculo-humano"> Humano</label>
      <label><input type="checkbox" id="vehiculo-financiero"> Financiero</label>
    </div>

    <div>
      <p>Software</p>
      <label><input type="checkbox" id="software-material"> Material</label>
      <label><input type="checkbox" id="software-inmaterial"> Inmaterial</label>
      <label><input type="checkbox" id="software-humano"> Humano</label>
      <label><input type="checkbox" id="software-financiero"> Financiero</label>
    </div>

    <div>
      <p>Empleados</p>
      <label><input type="checkbox" id="empleados-material"> Material</label>
      <label><input type="checkbox" id="empleados-inmaterial"> Inmaterial</label>
      <label><input type="checkbox" id="empleados-humano"> Humano</label>
      <label><input type="checkbox" id="empleados-financiero"> Financiero</label>
    </div>

    <!-- Fuentes -->
    <div>
      <p>Capital socios</p>
      <label><input type="checkbox" id="capital-propia"> Propia</label>
      <label><input type="checkbox" id="capital-ajena"> Ajena</label>
    </div>

    <div>
      <p>Préstamo bancario</p>
      <label><input type="checkbox" id="prestamo-propia"> Propia</label>
      <label><input type="checkbox" id="prestamo-ajena"> Ajena</label>
    </div>

    <div>
      <p>Deuda con proveedores</p>
      <label><input type="checkbox" id="proveedores-propia"> Propia</label>
      <label><input type="checkbox" id="proveedores-ajena"> Ajena</label>
    </div>

    <div>
      <p>Maquinaria</p>
      <label><input type="checkbox" id="maquinaria-material"> Material</label>
      <label><input type="checkbox" id="maquinaria-inmaterial"> Inmaterial</label>
      <label><input type="checkbox" id="maquinaria-humano"> Humano</label>
      <label><input type="checkbox" id="maquinaria-financiero"> Financiero</label>
    </div>

    <p>2️⃣ Calcula:</p>
    <ul>
      <li>Total Activos → <input type="number" id="activos"></li>
      <li>Total Pasivos → <input type="number" id="pasivos"></li>
      <li>Patrimonio Neto → <input type="number" id="patrimonio"></li>
    </ul>

    <button onclick="verificarCasoComplejo()">Verificar</button>
    <p id="resultadoComplejo"></p>
    <br><button onclick="mostrarUnidad('contabilidad','unidad1')">⬅ Volver a preguntas</button>
  `;
}

function verificarCasoComplejo() {
  let resultado = "";

  // Valores correctos
  const activosCorrectos = 52350 + 28740 + 82430; // Vehículos + Software + Maquinaria = 163,520
  const pasivosCorrectos = 41580 + 19865;         // Préstamo + Proveedores = 61,445
  const patrimonioCorrecto = activosCorrectos - pasivosCorrectos + 73920; // 175,995

  // Verificación de cálculos
  const activos = parseInt(document.getElementById('activos').value);
  const pasivos = parseInt(document.getElementById('pasivos').value);
  const patrimonio = parseInt(document.getElementById('patrimonio').value);

  if (activos === activosCorrectos && pasivos === pasivosCorrectos && patrimonio === patrimonioCorrecto) {
    resultado += "✅ Correcto: Activos = 163,520, Pasivos = 61,445, Patrimonio Neto = 175,995.<br>";
  } else {
    resultado += "❌ Revisa tus cálculos. Recuerda sumar correctamente cada grupo.<br>";
  }

  document.getElementById('resultadoComplejo').innerHTML = resultado;
}


// Ejercicio Unidad 2: Clasificar Usuarios e Informes
function ejercicioUnidad2() {
  const contenido = document.getElementById('contenido');
  contenido.innerHTML = `
    <h3>Ejercicio: Clasificar Usuarios e Informes</h3>
    <p>Clasifica cada caso como Usuario Interno o Externo, y el tipo de informe que recibe:</p>
    
    <div>
      <p>Un gerente de área</p>
      <label><input type="checkbox" id="gerente-interno"> Interno</label>
      <label><input type="checkbox" id="gerente-externo"> Externo</label>
      <label><input type="checkbox" id="gerente-gestion"> Informe de Gestión</label>
      <label><input type="checkbox" id="gerente-financiero"> Estado Financiero</label>
    </div>
    
    <div>
      <p>Un banco que evalúa otorgar un préstamo</p>
      <label><input type="checkbox" id="banco-interno"> Interno</label>
      <label><input type="checkbox" id="banco-externo"> Externo</label>
      <label><input type="checkbox" id="banco-gestion"> Informe de Gestión</label>
      <label><input type="checkbox" id="banco-financiero"> Estado Financiero</label>
    </div>
    
    <div>
      <p>Un supervisor de planta</p>
      <label><input type="checkbox" id="supervisor-interno"> Interno</label>
      <label><input type="checkbox" id="supervisor-externo"> Externo</label>
      <label><input type="checkbox" id="supervisor-gestion"> Informe de Gestión</label>
      <label><input type="checkbox" id="supervisor-financiero"> Estado Financiero</label>
    </div>
    
    <div>
      <p>La Dirección General Impositiva (DGI)</p>
      <label><input type="checkbox" id="dgi-interno"> Interno</label>
      <label><input type="checkbox" id="dgi-externo"> Externo</label>
      <label><input type="checkbox" id="dgi-gestion"> Informe de Gestión</label>
      <label><input type="checkbox" id="dgi-financiero"> Estado Financiero</label>
    </div>
    
    <button onclick="verificarEjercicioUnidad2()">Verificar</button>
    <p id="resultadoUnidad2"></p>
    <br><button onclick="mostrarUnidad('contabilidad','unidad2')">⬅ Volver a preguntas</button>
  `;
}

function verificarEjercicioUnidad2() {
  let resultado = "";
  let aciertos = 0;

  const correctas = {
    gerente: ["interno","gestion"],
    banco: ["externo","financiero"],
    supervisor: ["interno","gestion"],
    dgi: ["externo","financiero"]
  };

  function seleccionados(prefix) {
    const tipos = [];
    if (document.getElementById(prefix+"-interno")?.checked) tipos.push("interno");
    if (document.getElementById(prefix+"-externo")?.checked) tipos.push("externo");
    if (document.getElementById(prefix+"-gestion")?.checked) tipos.push("gestion");
    if (document.getElementById(prefix+"-financiero")?.checked) tipos.push("financiero");
    return tipos;
  }

  function comparar(nombre, seleccion, esperado) {
    const contieneTodos = esperado.every(cat => seleccion.includes(cat));
    if (contieneTodos && seleccion.length === esperado.length) {
      aciertos++;
      return `✅ ${nombre}: Correcto (${esperado.join(", ")})<br>`;
    } else {
      return `❌ ${nombre}: Incorrecto. Debe ser ${esperado.join(", ")}.<br>`;
    }
  }

  resultado += comparar("Gerente", seleccionados("gerente"), correctas.gerente);
  resultado += comparar("Banco", seleccionados("banco"), correctas.banco);
  resultado += comparar("Supervisor", seleccionados("supervisor"), correctas.supervisor);
  resultado += comparar("DGI", seleccionados("dgi"), correctas.dgi);

  resultado += `<br><strong>Resumen:</strong> Clasificaste correctamente ${aciertos} de 4 casos.`;

  document.getElementById('resultadoUnidad2').innerHTML = resultado;
}
// Ejercicio Unidad 2: Clasificar Usuarios e Informes
function ejercicioUnidad2() {
  const contenido = document.getElementById('contenido');
  contenido.innerHTML = `
    <h3>Ejercicio: Clasificar Usuarios e Informes</h3>
    <p>Clasifica cada caso como Usuario Interno o Externo, y el tipo de informe que recibe:</p>
    
    <div>
      <p>Un gerente de área</p>
      <label><input type="checkbox" id="gerente-interno"> Interno</label>
      <label><input type="checkbox" id="gerente-externo"> Externo</label>
      <label><input type="checkbox" id="gerente-gestion"> Informe de Gestión</label>
      <label><input type="checkbox" id="gerente-financiero"> Estado Financiero</label>
    </div>
    
    <div>
      <p>Un banco que evalúa otorgar un préstamo</p>
      <label><input type="checkbox" id="banco-interno"> Interno</label>
      <label><input type="checkbox" id="banco-externo"> Externo</label>
      <label><input type="checkbox" id="banco-gestion"> Informe de Gestión</label>
      <label><input type="checkbox" id="banco-financiero"> Estado Financiero</label>
    </div>
    
    <div>
      <p>Un supervisor de planta</p>
      <label><input type="checkbox" id="supervisor-interno"> Interno</label>
      <label><input type="checkbox" id="supervisor-externo"> Externo</label>
      <label><input type="checkbox" id="supervisor-gestion"> Informe de Gestión</label>
      <label><input type="checkbox" id="supervisor-financiero"> Estado Financiero</label>
    </div>
    
    <div>
      <p>La Dirección General Impositiva (DGI)</p>
      <label><input type="checkbox" id="dgi-interno"> Interno</label>
      <label><input type="checkbox" id="dgi-externo"> Externo</label>
      <label><input type="checkbox" id="dgi-gestion"> Informe de Gestión</label>
      <label><input type="checkbox" id="dgi-financiero"> Estado Financiero</label>
    </div>
    
    <button onclick="verificarEjercicioUnidad2()">Verificar</button>
    <p id="resultadoUnidad2"></p>
    <br><button onclick="mostrarUnidad('contabilidad','unidad2')">⬅ Volver a preguntas</button>
  `;
}

function verificarEjercicioUnidad2() {
  let resultado = "";
  let aciertos = 0;

  const correctas = {
    gerente: ["interno","gestion"],
    banco: ["externo","financiero"],
    supervisor: ["interno","gestion"],
    dgi: ["externo","financiero"]
  };

  function seleccionados(prefix) {
    const tipos = [];
    if (document.getElementById(prefix+"-interno")?.checked) tipos.push("interno");
    if (document.getElementById(prefix+"-externo")?.checked) tipos.push("externo");
    if (document.getElementById(prefix+"-gestion")?.checked) tipos.push("gestion");
    if (document.getElementById(prefix+"-financiero")?.checked) tipos.push("financiero");
    return tipos;
  }

  function comparar(nombre, seleccion, esperado) {
    const contieneTodos = esperado.every(cat => seleccion.includes(cat));
    if (contieneTodos && seleccion.length === esperado.length) {
      aciertos++;
      return `✅ ${nombre}: Correcto (${esperado.join(", ")})<br>`;
    } else {
      return `❌ ${nombre}: Incorrecto. Debe ser ${esperado.join(", ")}.<br>`;
    }
  }

  resultado += comparar("Gerente", seleccionados("gerente"), correctas.gerente);
  resultado += comparar("Banco", seleccionados("banco"), correctas.banco);
  resultado += comparar("Supervisor", seleccionados("supervisor"), correctas.supervisor);
  resultado += comparar("DGI", seleccionados("dgi"), correctas.dgi);

  resultado += `<br><strong>Resumen:</strong> Clasificaste correctamente ${aciertos} de 4 casos.`;

  document.getElementById('resultadoUnidad2').innerHTML = resultado;
}

// Ejercicio Unidad 2: Componentes de los Estados Financieros
function ejercicioEstadosFinancieros() {
  const contenido = document.getElementById('contenido');
  contenido.innerHTML = `
    <h3>Ejercicio: Componentes de los Estados Financieros</h3>
    <p>Selecciona cuáles integran los estados financieros según la normativa vigente:</p>
    
    <label><input type="checkbox" id="estado-situacion"> Estado de Situación Financiera</label><br>
    <label><input type="checkbox" id="estado-resultados"> Estado de Resultados</label><br>
    <label><input type="checkbox" id="estado-cambios"> Estado de Cambios en el Patrimonio</label><br>
    <label><input type="checkbox" id="estado-flujo"> Estado de Flujo de Efectivo</label><br>
    <label><input type="checkbox" id="notas"> Notas</label><br>
    <label><input type="checkbox" id="inventarios"> Informe de Inventarios</label><br>
    <label><input type="checkbox" id="supervision"> Nota interna de supervisión</label><br>
    
    <button onclick="verificarEstadosFinancieros()">Verificar</button>
    <p id="resultadoEstados"></p>
    <br><button onclick="mostrarUnidad('contabilidad','unidad2')">⬅ Volver a preguntas</button>
  `;
}

function verificarEstadosFinancieros() {
  let aciertos = 0;
  const correctas = ["estado-situacion","estado-resultados","estado-cambios","estado-flujo","notas"];
  const incorrectas = ["inventarios","supervision"];

  // Contar aciertos
  correctas.forEach(id => {
    if (document.getElementById(id).checked) aciertos++;
  });

  // Contar errores
  let errores = incorrectas.filter(id => document.getElementById(id).checked).length;

  const resultado = document.getElementById('resultadoEstados');
  if (aciertos === correctas.length && errores === 0) {
    resultado.innerHTML = "✅ Correcto: seleccionaste todos los componentes válidos.";
    resultado.style.color = "#1abc9c";
  } else {
    resultado.innerHTML = "❌ Revisa tu selección. Los estados financieros incluyen: Estado de Situación Financiera, Estado de Resultados, Estado de Cambios en el Patrimonio, Estado de Flujo de Efectivo y Notas.";
    resultado.style.color = "#e74c3c";
  }
}
/* ---------------- Ejercicios Unidad 3 ---------------- */

// Ejercicio 1: Clasificar Hechos Económicos
function ejercicioUnidad3() {
  const contenido = document.getElementById('contenido');
  contenido.innerHTML = `
    <h3>Ejercicio: Clasificar Hechos Económicos</h3>
    <p>Indica si cada caso corresponde a un hecho PERMUTATIVO o MODIFICATIVO:</p>
    
    <div>
      <p>Compra de mercaderías al contado</p>
      <select id="caso1">
        <option value="">Selecciona...</option>
        <option value="permutativo">Permutativo</option>
        <option value="modificativo">Modificativo</option>
      </select>
    </div>
    
    <div>
      <p>Cobro de alquileres al contado</p>
      <select id="caso2">
        <option value="">Selecciona...</option>
        <option value="permutativo">Permutativo</option>
        <option value="modificativo">Modificativo</option>
      </select>
    </div>
    
    <div>
      <p>Pago de una deuda</p>
      <select id="caso3">
        <option value="">Selecciona...</option>
        <option value="permutativo">Permutativo</option>
        <option value="modificativo">Modificativo</option>
      </select>
    </div>
    
    <div>
      <p>Venta con utilidad</p>
      <select id="caso4">
        <option value="">Selecciona...</option>
        <option value="permutativo">Permutativo</option>
        <option value="modificativo">Modificativo</option>
      </select>
    </div>
    
    <button onclick="verificarEjercicioUnidad3()">Verificar</button>
    <p id="resultadoUnidad3"></p>
    <br><button onclick="mostrarUnidad('contabilidad','unidad3')">⬅ Volver a preguntas</button>
  `;
}

function verificarEjercicioUnidad3() {
  const respuestas = {
    caso1: "permutativo",
    caso2: "modificativo",
    caso3: "permutativo",
    caso4: "modificativo"
  };

  let aciertos = 0;
  let resultado = "";

  for (let caso in respuestas) {
    const seleccion = document.getElementById(caso).value;
    if (seleccion === respuestas[caso]) {
      aciertos++;
      resultado += `✅ ${caso}: Correcto (${seleccion})<br>`;
    } else {
      resultado += `❌ ${caso}: Incorrecto. Debe ser ${respuestas[caso]}<br>`;
    }
  }

  resultado += `<br><strong>Resumen:</strong> Clasificaste correctamente ${aciertos} de 4 casos.`;
  document.getElementById('resultadoUnidad3').innerHTML = resultado;
}

// Ejercicio 2: Identificar Comprobantes
function ejercicioComprobantes() {
  const contenido = document.getElementById('contenido');
  contenido.innerHTML = `
    <h3>Ejercicio: Identificar Comprobantes</h3>
    <p>Indica si cada documento es un <strong>Documento Probatorio</strong> o un <strong>Título de Crédito</strong>:</p>
    
    <div>
      <p>Factura</p>
      <select id="doc1">
        <option value="">Selecciona...</option>
        <option value="probatorio">Documento Probatorio</option>
        <option value="credito">Título de Crédito</option>
      </select>
    </div>
    
    <div>
      <p>Cheque</p>
      <select id="doc2">
        <option value="">Selecciona...</option>
        <option value="probatorio">Documento Probatorio</option>
        <option value="credito">Título de Crédito</option>
      </select>
    </div>
    
    <div>
      <p>Recibo común</p>
      <select id="doc3">
        <option value="">Selecciona...</option>
        <option value="probatorio">Documento Probatorio</option>
        <option value="credito">Título de Crédito</option>
      </select>
    </div>
    
    <div>
      <p>Vale</p>
      <select id="doc4">
        <option value="">Selecciona...</option>
        <option value="probatorio">Documento Probatorio</option>
        <option value="credito">Título de Crédito</option>
      </select>
    </div>
    
    <button onclick="verificarComprobantes()">Verificar</button>
    <p id="resultadoComprobantes"></p>
    <br><button onclick="mostrarUnidad('contabilidad','unidad3')">⬅ Volver a preguntas</button>
  `;
}

function verificarComprobantes() {
  const respuestas = {
    doc1: "probatorio",
    doc2: "credito",
    doc3: "probatorio",
    doc4: "credito"
  };

  let aciertos = 0;
  let resultado = "";

  for (let doc in respuestas) {
    const seleccion = document.getElementById(doc).value;
    if (seleccion === respuestas[doc]) {
      aciertos++;
      resultado += `✅ ${doc}: Correcto (${seleccion})<br>`;
    } else {
      resultado += `❌ ${doc}: Incorrecto. Debe ser ${respuestas[doc]}<br>`;
    }
  }

  resultado += `<br><strong>Resumen:</strong> Clasificaste correctamente ${aciertos} de 4 documentos.`;
  document.getElementById('resultadoComprobantes').innerHTML = resultado;
}

// Ejercicio Unidad 3: Caso Integrado
function ejercicioCasoIntegrado() {
  const contenido = document.getElementById('contenido');
  contenido.innerHTML = `
    <h3>Ejercicio: Caso Integrado de Variaciones Patrimoniales</h3>
    <p>Analiza cada situación y responde:</p>
    
    <div>
      <p>1. La empresa compra mercaderías al contado y recibe una factura.</p>
      <label>Clasificación del hecho:
        <select id="caso1-hecho">
          <option value="">Selecciona...</option>
          <option value="permutativo">Permutativo</option>
          <option value="modificativo">Modificativo</option>
        </select>
      </label>
      <label>Comprobante:
        <select id="caso1-doc">
          <option value="">Selecciona...</option>
          <option value="probatorio">Documento Probatorio</option>
          <option value="credito">Título de Crédito</option>
        </select>
      </label>
    </div>
    
    <div>
      <p>2. La empresa cobra alquileres al contado y emite un recibo común.</p>
      <label>Clasificación del hecho:
        <select id="caso2-hecho">
          <option value="">Selecciona...</option>
          <option value="permutativo">Permutativo</option>
          <option value="modificativo">Modificativo</option>
        </select>
      </label>
      <label>Comprobante:
        <select id="caso2-doc">
          <option value="">Selecciona...</option>
          <option value="probatorio">Documento Probatorio</option>
          <option value="credito">Título de Crédito</option>
        </select>
      </label>
    </div>
    
    <div>
      <p>3. La empresa firma un cheque diferido para pagar una deuda.</p>
      <label>Clasificación del hecho:
        <select id="caso3-hecho">
          <option value="">Selecciona...</option>
          <option value="permutativo">Permutativo</option>
          <option value="modificativo">Modificativo</option>
        </select>
      </label>
      <label>Comprobante:
        <select id="caso3-doc">
          <option value="">Selecciona...</option>
          <option value="probatorio">Documento Probatorio</option>
          <option value="credito">Título de Crédito</option>
        </select>
      </label>
    </div>
    
    <button onclick="verificarCasoIntegrado()">Verificar</button>
    <p id="resultadoCasoIntegrado"></p>
    <br><button onclick="mostrarUnidad('contabilidad','unidad3')">⬅ Volver a preguntas</button>
  `;
}

function verificarCasoIntegrado() {
  const respuestas = {
    caso1: { hecho: "permutativo", doc: "probatorio" },
    caso2: { hecho: "modificativo", doc: "probatorio" },
    caso3: { hecho: "permutativo", doc: "credito" }
  };

  let aciertos = 0;
  let resultado = "";

  for (let i = 1; i <= 3; i++) {
    const hecho = document.getElementById(`caso${i}-hecho`).value;
    const doc = document.getElementById(`caso${i}-doc`).value;
    if (hecho === respuestas[`caso${i}`].hecho && doc === respuestas[`caso${i}`].doc) {
      aciertos++;
      resultado += `✅ Caso ${i}: Correcto<br>`;
    } else {
      resultado += `❌ Caso ${i}: Incorrecto. Debe ser ${respuestas[`caso${i}`].hecho} y ${respuestas[`caso${i}`].doc}.<br>`;
    }
  }

  resultado += `<br><strong>Resumen:</strong> Resolviste correctamente ${aciertos} de 3 casos.`;
  document.getElementById('resultadoCasoIntegrado').innerHTML = resultado;
}

/* ---------------- Ejercicio Unidad 1 ---------------- */
function ejercicioCalculo() {
  const contenido = document.getElementById('contenido');
  contenido.innerHTML = `
    <h3>Ejercicio: Calcular Patrimonio Neto</h3>
    <p>Una empresa presenta los siguientes valores:</p>
    <ul>
      <li>Caja: $20.000</li>
      <li>Mercaderías: $35.000</li>
      <li>Maquinaria: $65.000</li>
      <li>Deudas con proveedores: $30.000</li>
      <li>Préstamo bancario: $25.000</li>
    </ul>
    <p>Calcula el Patrimonio Neto (Activo - Pasivo).</p>
    <input type="number" id="respuestaPN" placeholder="Ingresa el valor">
    <button onclick="verificarCalculo()">Verificar</button>
    <p id="resultadoPN"></p>
    <br><button onclick="mostrarUnidad('contabilidad','unidad1')">⬅ Volver a preguntas</button>
  `;
}

function verificarCalculo() {
  // Activos: Caja + Mercaderías + Maquinaria
  const activos = 20000 + 35000 + 65000; // = 120000
  // Pasivos: Deudas + Préstamo
  const pasivos = 30000 + 25000; // = 55000
  const patrimonioNeto = activos - pasivos; // = 65000

  const respuesta = document.getElementById('respuestaPN').value;
  const resultado = document.getElementById('resultadoPN');

  if (parseInt(respuesta) === patrimonioNeto) {
    resultado.innerHTML = `✅ Correcto. El Patrimonio Neto es $${patrimonioNeto}. (Activos $${activos} - Pasivos $${pasivos})`;
    resultado.style.color = "green";
  } else {
    resultado.innerHTML = `❌ Incorrecto. El Patrimonio Neto correcto es $${patrimonioNeto}. (Activos $${activos} - Pasivos $${pasivos})`;
    resultado.style.color = "red";
  }
}