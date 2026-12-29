/* ==========================================================================
   SALA EDITORIAL — LIBRO COLECTIVO "CHILE EN LLAMAS"
   Gestión interna de los 22 artículos reales, versionado (Borrador 1 -> 2 -> Final),
   Plugin de Audiolibro (portado de Almenara), Destacados, Comentarios del Comité
   y Rúbrica de Evaluación (PAUTA 100 pts).
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'rf_libro_editorial_v1';

  // Catálogo real de los 22 artículos de la carpeta ARTÍCULOS y pestaña Contribuciones (LIBRO Chile en Llamas)
  const INITIAL_ARTICLES = [
    {
      id: 'art-01',
      num: 1,
      autor: 'Rodrigo Araneda',
      titulo: 'Concentrar la tierra es concentrar el fuego. Por qué los mega incendios del centro-sur de Chile no son un accidente',
      modulo: 'Módulo IV: Ecología Política',
      tipo: 'Divulgación científica / Ensayo',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/1pWwCCrwIOae1OnW1ZrJl9cy3sqH8nXOf/edit',
      comentariosDrive: [
        { autor: 'Silvana', texto: 'Descripción en lenguaje simple. Favorece el aprendizaje social de verdades constatadas. Mejoras: Aumentar tamaño de mapas. Sugerencia: Agregar una mini introducción en su texto.' },
        { autor: 'Rayén', texto: 'Agregar una breve introducción que hable de la investigación que antecede al presente artículo (memoria de pregrado del autor), así se puede eliminar la mención a la misma a lo largo del texto.' },
        { autor: 'Yanny', texto: 'Es una propuesta muy sólida que sintoniza de manera sobresaliente con el espíritu y los objetivos del libro. Aceptado con observaciones menores: pulir redacción final, normalizar citas en formato APA, ajustar el cierre y verificar el permiso de publicación del mapa.' }
      ],
      pendientes: ['Agrandar mapas y verificar permiso', 'Normalizar citas APA', 'Mini introducción'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 20, estilo: 20, formato: 15, grafico: 10 }
    },
    {
      id: 'art-02',
      num: 2,
      autor: 'Rayén Rivera',
      titulo: 'Monocultivos inflamables: historia crítica del modelo forestal chileno y su relación con mega-incendios',
      modulo: 'Módulo IV: Ecología Política',
      tipo: 'Científico',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/1YpTqgi6aNYLLRftP2jVnlIBCQomBdlkf/edit',
      comentariosDrive: [
        { autor: 'Yanny', texto: 'El artículo es una síntesis crítica muy sólida y bien documentada que aporta un marco histórico, ecológico y climático de gran utilidad para el libro. Se sugiere verificar la autorización de las figuras, aligerar puntualmente el tono académico en las partes donde se densifica y, de ser posible, fortalecer el cierre con orientaciones más concretas para las comunidades.' }
      ],
      pendientes: ['Verificar autorización de figuras', 'Aligerar tono académico en pasajes densos'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 25, estilo: 15, formato: 15, grafico: 10 }
    },
    {
      id: 'art-03',
      num: 3,
      autor: 'Pedro Fernández',
      titulo: 'Parque Ecológico en Talcahuano, en la interfaz urbano forestal del cerro isla y sus humedales',
      modulo: 'Módulo V: Transiciones & Restauración',
      tipo: 'Comunitario / Propositivo',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/18yO8-I9IP2HBv3mfVnYyK1tO_SGJH6Dw/edit',
      comentariosDrive: [
        { autor: 'Rayén', texto: 'No queda claro si es un ensayo o una recopilación de información para establecer la necesidad de crear un Parque Ecológico en Talcahuano. Se aleja de los objetivos del libro. Las primeras 5 páginas prácticamente no hablan de incendios. La redacción debe mejorar bastante.' },
        { autor: 'Yanny', texto: 'Aceptado con observaciones. Aporta una mirada comunitaria y propositiva muy necesaria sobre la defensa de un cerro isla y sus humedales; requiere corrección de estilo y puntuación rigurosa, referencias en formato APA, síntesis para reforzar el eje temático y reemplazo de gráficas de redes sociales por fotografías debidamente rotuladas.' }
      ],
      pendientes: ['Sintetizar primeras páginas', 'Corrección de estilo y APA', 'Reemplazar gráficas de RRSS por fotos rotuladas'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 15, rigurosidad: 15, estilo: 10, formato: 10, grafico: 0 }
    },
    {
      id: 'art-04',
      num: 4,
      autor: 'Verónica González',
      titulo: 'Nos pasó el fuego: un relato del incendio forestal en Chile',
      modulo: 'Módulo II: Relatos',
      tipo: 'Relato',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/1U7qaqxhclPDSkKA6CFwXL1KrxNhAuBbLjK33abBzFEU/edit',
      comentariosDrive: [
        { autor: 'Daniel', texto: 'Trabajo ya publicado (en boletín WRM). Consultar por los derechos de autor de la página en la que está publicado el texto. Consultar si puede entregar las fotos en mejor calidad.' }
      ],
      pendientes: ['Confirmar derechos de republicación (WRM)', 'Solicitar fotos en mejor calidad'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 20, estilo: 20, formato: 15, grafico: 10 }
    },
    {
      id: 'art-05',
      num: 5,
      autor: 'Jorge Félez',
      titulo: 'Modelo forestal y des-Ordenación del Territorio en el Borde Costero Nahuelbutano Norte: monocultivo, especulación inmobiliaria y construcción de riesgo',
      modulo: 'Módulo IV: Ecología Política',
      tipo: 'Académico',
      estado: 'Con observaciones',
      driveUrl: 'https://drive.google.com/file/d/10FDqJaR3sNycwv9JjAeu0Mzg-8aGvVqo/view',
      comentariosDrive: [
        { autor: 'Rayén', texto: 'Interesante, con argumentos bien fundamentados y buen uso de imágenes y mapas.' },
        { autor: 'Yanny', texto: 'Aporte de gran valor técnico y político. Aceptado con observaciones muy menores: reducir la extensión a un máximo de 10 páginas, incorporar las referencias en formato APA y suavizar puntualmente el vocabulario técnico.' }
      ],
      pendientes: ['Reducir extensión a máx. 10 págs.', 'Incorporar referencias APA'],
      rightsSigned: false,
      figuresOk: true,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 20, estilo: 15, formato: 10, grafico: 20 }
    },
    {
      id: 'art-06',
      num: 6,
      autor: 'Janny Figueroa Ayala',
      titulo: 'De Recurso a Ser Vivo: La Naturaleza como Sujeto de Derechos y la Sabiduría Ancestral como Vía de Sensibilización Ambiental frente al Modelo Forestal en el Biobío',
      modulo: 'Módulo V: Transiciones & Restauración',
      tipo: 'Académico (Ciencias sociales)',
      estado: 'En revisión',
      driveUrl: 'https://drive.google.com/file/d/14zAFBUOCNoe0vV1cBISceLZS-F4q2tCp/view',
      comentariosDrive: [
        { autor: 'Rayén', texto: 'Muy bien redactado, metodológicamente impecable, se alinea con los objetivos del libro.' }
      ],
      pendientes: ['Segunda revisión par'],
      rightsSigned: false,
      figuresOk: true,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 25, estilo: 20, formato: 15, grafico: 20 }
    },
    {
      id: 'art-07',
      num: 7,
      autor: 'Nicolás Salazar',
      titulo: 'No normalicemos los incendios forestales, son parte de un extractivo forestal catastrófico que debemos cambiar',
      modulo: 'Módulo II: Relatos',
      tipo: 'Relato',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/1TsTCz8K5NN0lX4KjnlNZYeyIGH0jD8516pLZ77afgqk/edit',
      comentariosDrive: [
        { autor: 'Rayén', texto: 'Valioso aporte de vivencias, reflexiones y propuestas. Agregar fotos lo haría aún más vivencial, más humano. Hay que mejorar un poco la redacción.' },
        { autor: 'Yanny', texto: 'Encarna con mucha fuerza el espíritu testimonial y político del libro. Se sugiere incorporar al menos una figura pertinente, respaldar con referencias en formato APA los estudios y hechos citados, y realizar una corrección ortotipográfica completa.' }
      ],
      pendientes: ['Agregar al menos 1 figura/foto', 'Referencias APA', 'Corrección ortotipográfica'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 15, estilo: 20, formato: 15, grafico: 0 }
    },
    {
      id: 'art-08',
      num: 8,
      autor: 'Javiera Rodríguez Olguín',
      titulo: 'Cielo negro y ocaso contaminado en el asedio forestal',
      modulo: 'Módulo III: Vulnerabilidad y Ruralidad',
      tipo: 'Ensayo / Relato',
      estado: 'Con observaciones',
      driveUrl: 'https://drive.google.com/file/d/19TMG8vL6fjmNMS9ukjv8uaTfx_PYdQ5s/view',
      comentariosDrive: [
        { autor: 'Rayén', texto: 'Habría que considerar una revisión profunda de este artículo. Es bastante redundante, no queda claro si es un ensayo o una opinión personal sobre las forestales.' },
        { autor: 'Daniel', texto: 'El trabajo es bueno en espíritu pero gotea por todos lados. Se puede mejorar la redacción para que se lean las evidencias de forma más clara. Falta tratamiento ortográfico. Revisar si este tipo de trabajos nos pone en problemas legales por el nivel de cuestionamiento y acusaciones.' }
      ],
      pendientes: ['Revisión profunda de redacción y claridad', 'Revisión legal de afirmaciones'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 15, rigurosidad: 10, estilo: 10, formato: 10, grafico: 0 }
    },
    {
      id: 'art-09',
      num: 9,
      autor: 'Daniel Santander',
      titulo: 'Ambiente, Clima y riesgo de Incendios en tiempos de Monocultivos Forestales',
      modulo: 'Módulo I: Dinámicas Ecológicas',
      tipo: 'Científico',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/1SZBk2raAWdrVAnmRRyUgLl1NvPlwabUZ6qafbj4hTTs/edit',
      comentariosDrive: [
        { autor: 'Daniel', texto: 'Faltan las referencias.' },
        { autor: 'Yanny', texto: 'El artículo ofrece un aporte científico-técnico de alto nivel que enriquece notablemente el propósito del libro. Su mayor mérito es explicar con claridad sistémica cómo los megaincendios en monocultivos son motores de retroalimentación climática, fuentes masivas de emisiones tóxicas y detonantes del colapso de servicios ecosistémicos e hídricos. Citas incompletas y referencias en borrador.' }
      ],
      pendientes: ['Completar citas en el texto', 'Formatear Referencias APA'],
      rightsSigned: false,
      figuresOk: true,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 15, estilo: 20, formato: 15, grafico: 20 }
    },
    {
      id: 'art-10',
      num: 10,
      autor: 'Roberto Trincado y Matías Reyes',
      titulo: 'Prevención de incendios forestales',
      modulo: 'Módulo I: Dinámicas Ecológicas',
      tipo: 'Científico',
      estado: 'Recibido',
      driveUrl: 'https://drive.google.com/drive/folders/14C-TGQaWzUqIRS5Rn-ru4n5zW9w4G9ts',
      comentariosDrive: [
        { autor: 'Silvana', texto: 'El autor envió una nueva versión el 5 de octubre.' }
      ],
      pendientes: ['Pendiente evaluación de 2 pares'],
      rightsSigned: false,
      figuresOk: true,
      publishedAsDraft: false,
      rubric: { relevancia: 0, rigurosidad: 0, estilo: 0, formato: 0, grafico: 20 }
    },
    {
      id: 'art-11',
      num: 11,
      autor: 'María Cristina Huerta Fuentes et al.',
      titulo: 'Ante los megaincendios del 2023 la comunidad del Biobío convoca al Tribunal Internacional por los Derechos de la Naturaleza para juzgar al modelo forestal',
      modulo: 'Módulo V: Transiciones & Restauración',
      tipo: 'Científico',
      estado: 'Recibido',
      driveUrl: 'https://docs.google.com/document/d/1MdfxRrJ5xDwp03wkjmw-E6cGQ870EwKK/edit',
      comentariosDrive: [],
      pendientes: ['Pendiente evaluación de 2 pares'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 0, rigurosidad: 0, estilo: 0, formato: 0, grafico: 0 }
    },
    {
      id: 'art-12',
      num: 12,
      autor: 'Sergio Baffoni',
      titulo: 'Planting the Fire: Industrial Plantations, Land Use and Wildfire Risk',
      modulo: 'Módulo VI: Conexión Internacional',
      tipo: 'Científico',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/115mWzMc-IEjquhwDPg2fb8oLcw3_Z46NfLsZ68RtKuI/edit',
      comentariosDrive: [
        { autor: 'Rayén', texto: 'Para un libro de carácter internacional está excelente. Las ilustraciones son muy útiles. Si se va a traducir hay que definir quién lo traduce y de qué manera se ajusta a los objetivos del libro y al contexto nacional.' },
        { autor: 'Daniel', texto: 'Se le debe pedir al autor corregir el formato de las imágenes y de las citas a APA. Requerir imágenes enviadas por separado.' }
      ],
      pendientes: ['Definir traducción y adaptación a Chile', 'Citas APA e imágenes por separado'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 20, estilo: 15, formato: 10, grafico: 10 }
    },
    {
      id: 'art-13',
      num: 13,
      autor: 'Robinson Torres y Nicolás Suazo',
      titulo: 'Paisajes inflamables y ruralidad: Una mirada socioambiental de los megaincendios forestales en Chile',
      modulo: 'Módulo III: Vulnerabilidad y Ruralidad',
      tipo: 'Académico / Socioambiental',
      estado: 'Recibido',
      driveUrl: 'https://docs.google.com/document/d/1BEqitaTzqAjIzJYQGfbpbzSydnyzHXhu/edit',
      comentariosDrive: [],
      pendientes: ['Pendiente evaluación de 2 pares'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 0, rigurosidad: 0, estilo: 0, formato: 0, grafico: 0 }
    },
    {
      id: 'art-14',
      num: 14,
      autor: 'Lucio Cuenca (OLCA)',
      titulo: 'Memoria, resistencia y restauración frente al modelo forestal',
      modulo: 'Módulo IV: Ecología Política',
      tipo: 'Académico',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/1d6h2fbzXV3Qhqk-qZ2hZ564GIDRO5s8f/edit',
      comentariosDrive: [
        { autor: 'Rayén', texto: 'Excelente, pero un poco extenso y en un lenguaje demasiado académico. Podría incorporar al menos una figura.' },
        { autor: 'Yanny', texto: 'Contribución de gran envergadura política y analítica. Aceptado con observaciones: incorporar al menos una figura pertinente, completar y normalizar el apartado de referencias en formato APA, eliminar repetición señalada y verificar ajuste a la extensión máxima.' }
      ],
      pendientes: ['Incorporar al menos 1 figura', 'Normalizar APA y ajustar extensión'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 20, estilo: 15, formato: 10, grafico: 0 }
    },
    {
      id: 'art-15',
      num: 15,
      autor: 'Verónica González y Marién González-Hidalgo',
      titulo: 'Solastalgia, memoria y resistencia en el Chile incendiado por los monocultivos forestales',
      modulo: 'Módulo III: Vulnerabilidad y Ruralidad',
      tipo: 'Académico',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/1Z6YbqrDaGTex7vgzt3i-3NgdBBGt6KFA/edit',
      comentariosDrive: [
        { autor: 'Yanny', texto: 'Aporte imprescindible y profundamente humano sobre secuelas psicosociales, corporales y de género. Aceptado con observaciones menores: depurar referencias en formato APA, suavizar algunos pasajes académicos y rotular formalmente la fotografía.' }
      ],
      pendientes: ['Depurar referencias APA', 'Rotular fotografía'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 20, estilo: 18, formato: 15, grafico: 15 }
    },
    {
      id: 'art-16',
      num: 16,
      autor: 'Daniela Mendoza y Linda González (CENSAT)',
      titulo: 'Bosques, memoria y fuego: transformación ecológica y cultural en Colombia',
      modulo: 'Módulo VI: Conexión Internacional',
      tipo: 'Académico / Comparado',
      estado: 'Con observaciones',
      driveUrl: 'https://drive.google.com/drive/folders/1o5ajQlz_a8h_jpSyZivRm2d7trRVi82K',
      comentariosDrive: [
        { autor: 'Daniel', texto: 'Excelente introducción, logra conectar con la emocionalidad que buscamos transmitir, puede servir de ejemplo. Gran uso de ejemplos e historias locales. Se puede trabajar más en la conclusión para que no termine como un simple punteo de ideas.' },
        { autor: 'Yanny', texto: 'Valiosa mirada latinoamericana comparada. Bastará con incrustar efectivamente los cuatro mapas, depurar las referencias en formato APA y pulir errores ortotipográficos.' }
      ],
      pendientes: ['Incrustar 4 mapas del archivo ZIP', 'Mejorar conclusión y APA'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 20, estilo: 20, formato: 15, grafico: 10 }
    },
    {
      id: 'art-17',
      num: 17,
      autor: 'Valeria Becerra y Felipe Mattos',
      titulo: 'Todas y todos: el fuego: un escrito hecho a cuatro manos y dos corazones',
      modulo: 'Módulo II: Relatos',
      tipo: 'Relato',
      estado: 'Recibido',
      driveUrl: 'https://drive.google.com/file/d/1wMd7LWNYN5T1U205u8fqXPRsE05nHCwp/view',
      comentariosDrive: [],
      pendientes: ['Pendiente evaluación de 2 pares'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 0, rigurosidad: 0, estilo: 0, formato: 0, grafico: 0 }
    },
    {
      id: 'art-18',
      num: 18,
      autor: 'Bárbara Jerez y Yanny Figueroa',
      titulo: 'Cuidar el territorio en tiempos de megaincendio: Contribuciones comunitarias',
      modulo: 'Módulo V: Transiciones & Restauración',
      tipo: 'Comunitario / Académico',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/1qbGjjpUY9A6GaiQtzc-gKRgq7PVYZUGC/edit',
      comentariosDrive: [
        { autor: 'Rayén', texto: 'Interesante, pertinente y propositivo. Carece de figuras / ilustraciones.' }
      ],
      pendientes: ['Incorporar figuras / ilustraciones'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 20, estilo: 20, formato: 15, grafico: 0 }
    },
    {
      id: 'art-19',
      num: 19,
      autor: 'Gary Hughes',
      titulo: 'Un espejo cargado de humo refleja la influencia de California en Chile',
      modulo: 'Módulo VI: Conexión Internacional',
      tipo: 'Ensayo',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/1JG4RSkpJ6O7Gdsxj1c_NUBH_SvTHjQmY/edit',
      comentariosDrive: [
        { autor: 'Silvana', texto: 'Aborda las relaciones ecosistémicas entre California y la zona centro sur de Chile y las condiciones ecológicas que propician el fuego. Requiere algunas mejoras en redacción. Explicar en nota al pie qué es "Estado dorado".' }
      ],
      pendientes: ['Mejoras menores de redacción', 'Nota al pie sobre "Estado dorado"'],
      rightsSigned: false,
      figuresOk: true,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 20, estilo: 15, formato: 15, grafico: 20 }
    },
    {
      id: 'art-20',
      num: 20,
      autor: 'Claudio Donoso',
      titulo: 'Monocultivos e Incendios Forestales',
      modulo: 'Módulo I: Dinámicas Ecológicas',
      tipo: 'Científico / Vivencial',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/1HF-F5SyDIJllsG0jAn_wsnS-_ogwcpcT/edit',
      comentariosDrive: [
        { autor: 'Rayén', texto: 'Interesante, pertinente y sensible. Falta indicar la autoría de las fotos.' }
      ],
      pendientes: ['Indicar autoría de las fotografías'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 25, estilo: 20, formato: 15, grafico: 10 }
    },
    {
      id: 'art-21',
      num: 21,
      autor: 'Francisca Jara Osses',
      titulo: 'Cuando la comunidad se convierte en refugio',
      modulo: 'Módulo II: Relatos',
      tipo: 'Relato Vivencial',
      estado: 'Con observaciones',
      driveUrl: 'https://docs.google.com/document/d/1jCYKN9U4FzoK5xazzv1jO922UGY5oq1D/edit',
      comentariosDrive: [
        { autor: 'Silvana', texto: 'Relato vivencial sobre la experiencia desde la perspectiva de ser voluntarios/as en contexto de la catástrofe por los incendios del 2026. Requiere algunas correcciones ortográficas menores.' }
      ],
      pendientes: ['Correcciones ortográficas menores'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 20, estilo: 20, formato: 15, grafico: 10 }
    },
    {
      id: 'art-22',
      num: 22,
      autor: 'Isaura Vega',
      titulo: 'Agua por fuego, fuego por agua',
      modulo: 'Módulo II: Relatos',
      tipo: 'Relato Vivencial',
      estado: 'En revisión',
      driveUrl: 'https://docs.google.com/document/u/0/d/1eh2LStRNSTVNCvoCOcKvUjjZKQhHGITg/edit',
      comentariosDrive: [
        { autor: 'Rayén', texto: 'Aborda la vivencia de una niña campesina que vivió el cambio del paisaje desde una zona agrícola en el Valle del Itata a la expansión forestal y los incendios de 2012, 2017, 2023 y 2026.' }
      ],
      pendientes: ['Segunda revisión par'],
      rightsSigned: false,
      figuresOk: false,
      publishedAsDraft: false,
      rubric: { relevancia: 20, rigurosidad: 20, estilo: 20, formato: 15, grafico: 10 }
    }
  ];

  const MODULE_ORDER = [
    'Módulo I: Dinámicas Ecológicas',
    'Módulo II: Relatos',
    'Módulo III: Vulnerabilidad y Ruralidad',
    'Módulo IV: Ecología Política',
    'Módulo V: Transiciones & Restauración',
    'Módulo VI: Conexión Internacional'
  ];

  const NARRATIVE_ARCS = {
    modulos: {
      label: '📚 Arco Base: Módulos I → VI',
      desc: 'Ciencia (I) → Relatos (II) → Ruralidad (III) → Ecología Política (IV) → Transiciones (V) → Internacional (VI). Orden temático clásico del borrador original.',
      order: ['Módulo I: Dinámicas Ecológicas', 'Módulo II: Relatos', 'Módulo III: Vulnerabilidad y Ruralidad', 'Módulo IV: Ecología Política', 'Módulo V: Transiciones & Restauración', 'Módulo VI: Conexión Internacional']
    },
    particular: {
      label: '🔥 Arco Particular → General + Cierre de Acción',
      desc: 'Relatos (II) → Ruralidad (III) → Ciencia (I) → Ecología Política (IV) → Internacional (VI) → Transiciones (V). Engancha desde la memoria viva del fuego y cierra arriba con esperanza y acción concreta.',
      order: ['Módulo II: Relatos', 'Módulo III: Vulnerabilidad y Ruralidad', 'Módulo I: Dinámicas Ecológicas', 'Módulo IV: Ecología Política', 'Módulo VI: Conexión Internacional', 'Módulo V: Transiciones & Restauración']
    },
    general: {
      label: '🌎 Arco General → Particular (Deductivo)',
      desc: 'Internacional (VI) → Ecología Política (IV) → Ciencia (I) → Ruralidad (III) → Relatos (II) → Transiciones (V). Va desde el patrón global del extractivismo hasta las voces en terreno y las salidas.',
      order: ['Módulo VI: Conexión Internacional', 'Módulo IV: Ecología Política', 'Módulo I: Dinámicas Ecológicas', 'Módulo III: Vulnerabilidad y Ruralidad', 'Módulo II: Relatos', 'Módulo V: Transiciones & Restauración']
    },
    polifonico: {
      label: '🎭 Arco Alternado / Polifónico',
      desc: 'Intercala los 5 relatos testimoniales (Módulo II) como bisagras emocionales entre los bloques científicos, políticos y de restauración para que el libro respire y no se sienta denso.',
      order: null
    }
  };

  // Estado persistido
  let state = loadState();
  let selectedId = state.articles[0]?.id || 'art-01';
  let activeSubtab = 'articulos'; // 'articulos' | 'monitoreo'
  let searchFilter = '';
  let statusFilter = 'todos';

  // Motor TTS (Audiolibro portado de Almenara)
  const tts = {
    voices: [],
    voiceURI: '',
    rate: 1.0,
    playing: false,
    paused: false,
    paragraphs: [],
    currentIdx: 0,
    token: 0
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.articles)) {
          // Asegurar que todos los 22 artículos existan y tengan checklist
          INITIAL_ARTICLES.forEach(base => {
            const existing = parsed.articles.find(a => a.id === base.id);
            if (!existing) {
              parsed.articles.push(normalizeArticle(base));
            } else if (!existing.checklist) {
              Object.assign(existing, normalizeArticle(existing));
            }
          });
          // Asegurar objeto cierre editorial (Fase 1)
          if (!parsed.cierre) parsed.cierre = createDefaultCierre();
          if (!parsed.cierre.orderPresetResetV1 || !Array.isArray(parsed.cierre.order) || !parsed.cierre.order.length) {
            parsed.cierre.order = getPresetOrderByModules();
            parsed.cierre.orderPresetResetV1 = true;
          }
          if (!parsed.cierre.alquimiaChecks) parsed.cierre.alquimiaChecks = createDefaultCierre().alquimiaChecks;
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error cargando estado Sala Editorial:', e);
    }
    return {
      articles: INITIAL_ARTICLES.map(normalizeArticle),
      projectChecks: {
        alquimiaForm: true,
        alquimiaPresupuesto: true,
        cartaKewimun: true,
        cartaLimache: true,
        cartaPongo: true,
        cartaDerechosModelo: false,
        entrevistas5Region: false,
        definirUnODosLibros: false
      },
      cierre: createDefaultCierre()
    };
  }

  function getOrderByArc(arcKey) {
    if (arcKey === 'polifonico') {
      const relatos = INITIAL_ARTICLES.filter(a => a.modulo === 'Módulo II: Relatos').sort((a, b) => a.num - b.num);
      const blocks = [
        INITIAL_ARTICLES.filter(a => a.modulo === 'Módulo I: Dinámicas Ecológicas'),
        INITIAL_ARTICLES.filter(a => a.modulo === 'Módulo III: Vulnerabilidad y Ruralidad'),
        INITIAL_ARTICLES.filter(a => a.modulo === 'Módulo IV: Ecología Política'),
        INITIAL_ARTICLES.filter(a => a.modulo === 'Módulo VI: Conexión Internacional'),
        INITIAL_ARTICLES.filter(a => a.modulo === 'Módulo V: Transiciones & Restauración')
      ];
      const out = [];
      blocks.forEach((blk, idx) => {
        if (relatos[idx]) out.push(relatos[idx].id);
        blk.sort((a, b) => a.num - b.num).forEach(a => out.push(a.id));
      });
      relatos.slice(blocks.length).forEach(r => out.push(r.id));
      return out;
    }
    const seq = (NARRATIVE_ARCS[arcKey] && NARRATIVE_ARCS[arcKey].order) || MODULE_ORDER;
    return [...INITIAL_ARTICLES]
      .sort((a, b) => {
        const ma = seq.indexOf(a.modulo);
        const mb = seq.indexOf(b.modulo);
        if (ma !== mb) return (ma === -1 ? 99 : ma) - (mb === -1 ? 99 : mb);
        return a.num - b.num;
      })
      .map(a => a.id);
  }

  function getPresetOrderByModules() {
    return getOrderByArc('modulos');
  }

  function createDefaultCierre() {
    return {
      order: getPresetOrderByModules(),
      orderPresetResetV1: true,
      consolidatedOrder: null,
      consolidatedAt: '',
      consolidatedNote: '',
      bridges: {
        'Módulo I: Dinámicas Ecológicas': '',
        'Módulo II: Relatos': '',
        'Módulo III: Vulnerabilidad y Ruralidad': '',
        'Módulo IV: Ecología Política': '',
        'Módulo V: Transiciones & Restauración': '',
        'Módulo VI: Conexión Internacional': ''
      },
      bios: {},
      glossary: [
        { id: 'gl-1', term: 'D.L. 701', def: 'Decreto Ley 701 de Fomento Forestal (1974), base de los subsidios estatales a la expansión de monocultivos de pino y eucalipto en Chile.' },
        { id: 'gl-2', term: 'Interfaz urbano-forestal', def: 'Zona de contacto directo entre viviendas/infraestructura comunitaria y plantaciones forestales continuas de alta inflamabilidad.' },
        { id: 'gl-3', term: 'Solastalgia', def: 'Angustia psicosocial y existencial provocada por la transformación o destrucción ambiental del propio territorio habitado.' },
        { id: 'gl-4', term: 'VPD (Déficit de Presión de Vapor)', def: 'Medida de la sequedad del aire que indica cuánta humedad extrae la atmósfera de la vegetación y el suelo, elevando el riesgo de ignición.' }
      ],
      colofon: {
        titulo: 'Chile en Llamas',
        subtitulo: 'Relatos, evidencias y acciones comunitarias frente al modelo de monocultivos forestales',
        iniciativa: 'Red por la Superación del Modelo Forestal (ReSuMoF)',
        coordinacion: 'Daniel Santander (Fase Editorial Meses 1–3) · Coordinación Territorial en Chile (Meses 4–6)',
        comite: 'Daniel Santander, Silvana Ceballos, Rayén Rivera, Yanny Figueroa',
        aliadas: 'We Kimün, Fundación Pongo, Comisión de DD.HH. de Limache, OLCA, CENSAT Agua Viva, BiofuelWatch, EPN',
        apoyo: 'Proyecto financiado con el apoyo de Fondo Alquimia (Convocatoria Iniciativas Conjuntas 2026)',
        isbn: 'En trámite (Cámara Chilena del Libro / Coedición independiente)',
        licencia: 'Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional (CC BY-NC-SA 4.0)'
      },
      alquimiaChecks: {
        acuerdoFasesEscrito: false,
        isbnIniciado: false,
        biosCompletas: false,
        figurasAltaRes: false,
        boletasGlosas: false,
        listasAsistencia: false,
        respaldoAudiovisual: false,
        analiticaWebReal: false
      }
    };
  }

  function normalizeArticle(a) {
    const hasComments = Array.isArray(a.comentariosDrive) && a.comentariosDrive.length >= 2;
    return {
      ...a,
      versions: a.versions || [], // [{ num: 1, label: 'Borrador 1', date: '...', text: '...' }]
      activeVersionNum: a.activeVersionNum || 0,
      highlights: a.highlights || [], // [{ id, versionLabel, quote, note, date }]
      myComments: a.myComments || [],  // [{ id, autor, versionLabel, texto, date }]
      checklist: a.checklist || {
        b1Recibido: true,
        revPares: hasComments,
        obsEnviadas: a.estado === 'Con observaciones' || a.estado === 'Borrador 2 recibido' || a.estado === 'Aprobado',
        b2Recibido: a.estado === 'Borrador 2 recibido' || a.estado === 'Aprobado',
        apaOk: false,
        figurasOk: Boolean(a.figuresOk),
        estiloFormatoOk: false,
        ccAutorizado: Boolean(a.rightsSigned)
      }
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Error guardando estado Sala Editorial:', e);
    }
  }

  function getArticle(id) {
    return state.articles.find(a => a.id === id) || state.articles[0];
  }

  function getActiveVersion(art) {
    if (!art.versions || !art.versions.length) return null;
    return art.versions.find(v => v.num === art.activeVersionNum) || art.versions[art.versions.length - 1];
  }

  function getRubricTotal(art) {
    const r = art.rubric || {};
    return (Number(r.relevancia) || 0) + (Number(r.rigurosidad) || 0) + (Number(r.estilo) || 0) + (Number(r.formato) || 0) + (Number(r.grafico) || 0);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==========================================================================
  // MOTOR DE AUDIOLIBRO (PORTADO DE ALMENARA · SOLO VOZ MÓNICA)
  // ==========================================================================
  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    const all = window.speechSynthesis.getVoices() || [];
    const monicaVoices = all.filter(v => /m[oó]nica/i.test(v.name || ''));
    const chosen = monicaVoices.length
      ? monicaVoices
      : all.filter(v => /^es/i.test(v.lang)).slice(0, 1);

    tts.voices = chosen;
    if (chosen.length) {
      tts.voiceURI = chosen[0].voiceURI;
    }
    const sel = document.getElementById('edTtsVoice');
    if (sel) {
      sel.innerHTML = chosen.length
        ? chosen.map(v => `<option value="${escapeHtml(v.voiceURI)}" selected>${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`).join('')
        : '<option value="">Mónica (es-ES)</option>';
    }
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function stopTts() {
    tts.token += 1;
    tts.playing = false;
    tts.paused = false;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    updateTtsUI();
  }

  function speakParagraph(idx) {
    if (!('speechSynthesis' in window)) {
      alert('Tu navegador no soporta síntesis de voz (Web Speech API).');
      return;
    }
    if (!tts.paragraphs.length) return;
    if (idx < 0) idx = 0;
    if (idx >= tts.paragraphs.length) {
      stopTts();
      return;
    }
    tts.token += 1;
    const myToken = tts.token;
    tts.currentIdx = idx;
    tts.playing = true;
    tts.paused = false;
    window.speechSynthesis.cancel();

    const text = tts.paragraphs[idx];
    const u = new SpeechSynthesisUtterance(text);
    u.rate = tts.rate;
    const voice = tts.voices.find(v => v.voiceURI === tts.voiceURI);
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    } else {
      u.lang = 'es-CL';
    }

    u.onend = () => {
      if (myToken !== tts.token) return;
      if (tts.currentIdx + 1 < tts.paragraphs.length) {
        speakParagraph(tts.currentIdx + 1);
      } else {
        stopTts();
      }
    };
    u.onerror = (ev) => {
      if (myToken !== tts.token) return;
      if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
      if (tts.currentIdx + 1 < tts.paragraphs.length) speakParagraph(tts.currentIdx + 1);
      else stopTts();
    };

    updateTtsUI();
    window.speechSynthesis.speak(u);
  }

  function updateTtsUI() {
    const btn = document.getElementById('edTtsPlayBtn');
    const prog = document.getElementById('edTtsProgress');
    if (btn) {
      btn.innerText = tts.playing ? (tts.paused ? '▶ Reanudar' : '⏸ Pausar') : '🎧 Escuchar Artículo';
    }
    if (prog) {
      prog.innerText = tts.paragraphs.length
        ? `Párrafo ${Math.min(tts.currentIdx + 1, tts.paragraphs.length)} / ${tts.paragraphs.length}`
        : 'Sin texto cargado';
    }
    document.querySelectorAll('.ed-para').forEach((el, i) => {
      el.classList.toggle('ed-para-speaking', tts.playing && i === tts.currentIdx);
      if (tts.playing && i === tts.currentIdx) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // ==========================================================================
  // RENDER PRINCIPAL DE LA SALA EDITORIAL
  // ==========================================================================
  function renderEditorialRoot() {
    const root = document.getElementById('editorialWorkspaceRoot');
    if (!root) return;

    const totalArts = state.articles.length;
    const withDraftText = state.articles.filter(a => a.versions && a.versions.length > 0).length;
    const withBorrador2 = state.articles.filter(a => a.versions && a.versions.length >= 2).length;
    const pendingEval = state.articles.filter(a => !a.comentariosDrive.length && !a.myComments.length).length;
    const publishedCount = state.articles.filter(a => a.publishedAsDraft).length;

    root.innerHTML = `
      <!-- Banner Superior Sala Editorial -->
      <div class="strategy-hero-banner" style="margin-bottom:18px;">
        <div style="max-width:68ch;">
          <span class="mod-badge" style="background:rgba(221,161,54,0.2);color:var(--admin-accent-hover);border:1px solid rgba(221,161,54,0.4);margin-bottom:8px;display:inline-block;">
            📖 SALA EDITORIAL INTERNA · ANTI-ALUCINACIONES (SOLO TEXTOS REALES)
          </span>
          <h2 style="font-family:'Archivo',sans-serif;font-size:1.5rem;color:#FFF;margin-bottom:6px;">
            Libro Colectivo «Chile en Llamas» — Gestión de Borradores, Audiolibro & Rúbrica
          </h2>
          <p style="font-size:0.88rem;color:#C9D6CE;line-height:1.5;margin:0;">
            Lee y escucha los 22 artículos reales de la carpeta <strong>ARTÍCULOS</strong>, reemplaza <strong>Borrador 1 → Borrador 2 → Versión Final</strong> conservando historial, destaca fragmentos, agrega tus comentarios y decide cuándo publicar cada borrador real en la web.
          </p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-start;">
          <a href="https://drive.google.com/drive/folders/1K33z6OTgHSWf2ME7v6qvUny8pl361d9H" target="_blank" rel="noopener" class="btn-admin btn-admin-outline" style="font-size:0.8rem;">
            📂 Carpeta ARTÍCULOS ↗
          </a>
          <a href="https://docs.google.com/document/d/1geFgwPsQQSGxWz0nyx8t9ovp7-wJbwevMsDXJkr7t7o/edit?tab=t.bcarkrrd222t" target="_blank" rel="noopener" class="btn-admin btn-admin-primary" style="font-size:0.8rem;">
            📄 Doc Maestro Libro ↗
          </a>
        </div>
      </div>

      <!-- KPIs Rápidos -->
      <div class="kpi-row" style="margin-bottom:18px;">
        <div class="kpi-box">
          <span class="kpi-box-title">Artículos en Catálogo</span>
          <span class="kpi-box-value">${totalArts}</span>
          <small style="color:var(--admin-text-muted);font-size:0.74rem;">${withDraftText} cargados en lector · ${withBorrador2} en Borrador 2+</small>
        </div>
        <div class="kpi-box pending">
          <span class="kpi-box-title">Sin Evaluación Aún</span>
          <span class="kpi-box-value">${pendingEval}</span>
          <small style="color:var(--admin-text-muted);font-size:0.74rem;">Requieren revisión de 2 pares</small>
        </div>
        <div class="kpi-box">
          <span class="kpi-box-title">Publicados en Web</span>
          <span class="kpi-box-value">${publishedCount}</span>
          <small style="color:var(--admin-text-muted);font-size:0.74rem;">Borradores reales visibles</small>
        </div>
        <div class="kpi-box">
          <span class="kpi-box-title">Derechos CC BY-NC-SA</span>
          <span class="kpi-box-value">${state.articles.filter(a => a.rightsSigned).length}/${totalArts}</span>
          <small style="color:var(--admin-text-muted);font-size:0.74rem;">Cartas de autorización firmadas</small>
        </div>
      </div>

      <!-- Sub-navegación Sala Editorial -->
      <div class="strategy-subnav" style="margin-bottom:18px;">
        <button type="button" class="strategy-subtab-btn ${activeSubtab === 'articulos' ? 'active' : ''}" onclick="window.edSwitchSubtab('articulos')">
          📚 1. Lector, Audiolibro & Versiones (22 Artículos)
        </button>
        <button type="button" class="strategy-subtab-btn ${activeSubtab === 'cierre' ? 'active' : ''}" onclick="window.edSwitchSubtab('cierre')">
          🏛️ 2. Cierre Editorial, Esqueleto, Colofón & Alquimia
        </button>
        <button type="button" class="strategy-subtab-btn ${activeSubtab === 'gira' ? 'active' : ''}" onclick="window.edSwitchSubtab('gira')">
          🎤 3. Gira, QR Proyectable & Kit de Ponencia
        </button>
        <button type="button" class="strategy-subtab-btn ${activeSubtab === 'monitoreo' ? 'active' : ''}" onclick="window.edSwitchSubtab('monitoreo')">
          📊 4. Monitoreo Drive & Alertas
        </button>
      </div>

      <div id="edSubtabBody"></div>
    `;

    if (activeSubtab === 'articulos') {
      renderArticlesWorkspace();
    } else if (activeSubtab === 'cierre') {
      renderCierreEditorial();
    } else if (activeSubtab === 'gira') {
      renderGiraYKit();
    } else {
      renderProjectMonitor();
    }
  }

  function renderArticlesWorkspace() {
    const body = document.getElementById('edSubtabBody');
    if (!body) return;

    const filtered = state.articles.filter(a => {
      const q = searchFilter.toLowerCase();
      const matchQ = !q || a.titulo.toLowerCase().includes(q) || a.autor.toLowerCase().includes(q) || a.modulo.toLowerCase().includes(q);
      const matchSt = statusFilter === 'todos'
        || (statusFilter === 'sin-eval' && !a.comentariosDrive.length && !a.myComments.length)
        || (statusFilter === 'publicados' && a.publishedAsDraft)
        || a.estado === statusFilter;
      return matchQ && matchSt;
    });

    const art = getArticle(selectedId);
    const activeVer = getActiveVersion(art);
    const rubricTotal = getRubricTotal(art);

    // Preparar párrafos para el lector y TTS (soporta doble salto o salto simple largo)
    tts.paragraphs = activeVer && activeVer.text
      ? activeVer.text.split(/\n{2,}|\r\n\r\n/).flatMap(block => {
          const b = block.trim();
          if (!b) return [];
          return b.length > 900 ? b.split(/\n/).map(x => x.trim()).filter(Boolean) : [b];
        })
      : [];

    body.innerHTML = `
      <div class="ed-split-layout">
        <!-- COLUMNA IZQUIERDA: LISTA DE 22 ARTÍCULOS -->
        <div class="admin-card ed-list-pane" style="padding:14px;margin:0;">
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
            <input type="text" class="form-control-admin" placeholder="🔍 Filtrar por autor, título o módulo..." value="${escapeHtml(searchFilter)}" oninput="window.edSetSearch(this.value)" style="font-size:0.82rem;padding:8px 10px;">
            <select class="form-control-admin" onchange="window.edSetStatusFilter(this.value)" style="font-size:0.8rem;padding:6px 10px;">
              <option value="todos" ${statusFilter === 'todos' ? 'selected' : ''}>Todos los estados (${state.articles.length})</option>
              <option value="sin-eval" ${statusFilter === 'sin-eval' ? 'selected' : ''}>⚠️ Sin evaluación aún</option>
              <option value="Recibido" ${statusFilter === 'Recibido' ? 'selected' : ''}>Recibido</option>
              <option value="En revisión" ${statusFilter === 'En revisión' ? 'selected' : ''}>En revisión</option>
              <option value="Con observaciones" ${statusFilter === 'Con observaciones' ? 'selected' : ''}>Con observaciones</option>
              <option value="Borrador 2 recibido" ${statusFilter === 'Borrador 2 recibido' ? 'selected' : ''}>Borrador 2 recibido</option>
              <option value="Aprobado" ${statusFilter === 'Aprobado' ? 'selected' : ''}>Aprobado</option>
              <option value="publicados" ${statusFilter === 'publicados' ? 'selected' : ''}>🌐 Publicados en Web</option>
            </select>
          </div>

          <div class="ed-article-list">
            ${filtered.map(a => {
              const v = getActiveVersion(a);
              const isSelected = a.id === art.id;
              const noEval = !a.comentariosDrive.length && !a.myComments.length;
              return `
                <button type="button" class="ed-article-item ${isSelected ? 'active' : ''}" onclick="window.edSelectArticle('${a.id}')">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                    <span class="ed-num-pill">#${String(a.num).padStart(2, '0')} · ${escapeHtml(a.estado)}</span>
                    <span style="font-size:0.7rem;color:var(--admin-accent-hover);font-family:'IBM Plex Mono',monospace;">
                      ${v ? escapeHtml(v.label) : 'Sin texto'} ${a.publishedAsDraft ? '· 🌐' : ''} ${noEval ? '· ⚠️' : ''}
                    </span>
                  </div>
                  <div class="ed-item-title">${escapeHtml(a.titulo)}</div>
                  <div class="ed-item-meta">${escapeHtml(a.autor)} · ${escapeHtml(a.modulo)}</div>
                </button>
              `;
            }).join('') || '<p style="font-size:0.84rem;color:var(--admin-text-muted);text-align:center;padding:20px;">Sin resultados.</p>'}
          </div>
        </div>

        <!-- COLUMNA DERECHA: VISOR, AUDIOLIBRO, VERSIONADO, DESTACADOS Y RÚBRICA -->
        <div class="ed-detail-pane">
          <!-- Cabecera del Artículo -->
          <div class="admin-card" style="margin-bottom:14px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;margin-bottom:12px;">
              <div style="flex:1;min-width:260px;">
                <span style="font-family:'IBM Plex Mono',monospace;font-size:0.74rem;color:var(--admin-accent-hover);">
                  ARTÍCULO #${String(art.num).padStart(2, '0')} · ${escapeHtml(art.modulo.toUpperCase())} · ${escapeHtml(art.tipo)}
                </span>
                <h3 style="font-size:1.25rem;color:#FFF;margin:4px 0 6px;line-height:1.25;">${escapeHtml(art.titulo)}</h3>
                <div style="font-size:0.86rem;color:#C9D6CE;">✍️ Autoría: <strong>${escapeHtml(art.autor)}</strong></div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <a href="${escapeHtml(art.driveUrl)}" target="_blank" rel="noopener" class="btn-admin btn-admin-outline" style="font-size:0.78rem;">
                  📂 Abrir Original en Drive ↗
                </a>
                <button type="button" class="btn-admin btn-admin-primary" style="font-size:0.78rem;" onclick="window.edExportReport('${art.id}')">
                  📋 Copiar Dictamen (.md)
                </button>
              </div>
            </div>

            <!-- Controles de Estado, Versiones y Publicación Web -->
            <div class="ed-controls-bar">
              <div>
                <label style="font-size:0.72rem;color:var(--admin-text-muted);display:block;margin-bottom:3px;">Estado Editorial</label>
                <select class="form-control-admin" style="padding:6px 10px;font-size:0.8rem;" onchange="window.edUpdateStatus('${art.id}', this.value)">
                  ${['Recibido', 'En revisión', 'Con observaciones', 'Borrador 2 recibido', 'Aprobado'].map(st =>
                    `<option value="${st}" ${art.estado === st ? 'selected' : ''}>${st}</option>`
                  ).join('')}
                </select>
              </div>

              <div>
                <label style="font-size:0.72rem;color:var(--admin-text-muted);display:block;margin-bottom:3px;">Versión Activa (${art.versions.length} guardadas)</label>
                <div style="display:flex;gap:6px;align-items:center;">
                  <select class="form-control-admin" style="padding:6px 10px;font-size:0.8rem;" onchange="window.edSelectVersion('${art.id}', Number(this.value))" ${art.versions.length ? '' : 'disabled'}>
                    ${art.versions.length
                      ? art.versions.map(v => `<option value="${v.num}" ${v.num === (activeVer ? activeVer.num : 0) ? 'selected' : ''}>${escapeHtml(v.label)} (${escapeHtml(v.date)})</option>`).join('')
                      : '<option value="0">Sin borrador cargado aún</option>'
                    }
                  </select>
                  <button type="button" class="btn-admin btn-admin-outline" style="font-size:0.76rem;padding:6px 10px;white-space:nowrap;" onclick="window.edToggleUploadBox()">
                    ⬆ Cargar ${art.versions.length === 0 ? 'Borrador 1' : 'Borrador ' + (art.versions.length + 1)}
                  </button>
                </div>
              </div>

              <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding-top:14px;">
                <label style="display:flex;align-items:center;gap:6px;font-size:0.8rem;cursor:pointer;">
                  <input type="checkbox" ${art.rightsSigned ? 'checked' : ''} onchange="window.edToggleFlag('${art.id}', 'rightsSigned', this.checked)">
                  <span>Carta CC BY-NC-SA</span>
                </label>
                <label style="display:flex;align-items:center;gap:6px;font-size:0.8rem;cursor:pointer;">
                  <input type="checkbox" ${art.figuresOk ? 'checked' : ''} onchange="window.edToggleFlag('${art.id}', 'figuresOk', this.checked)">
                  <span>Figuras OK</span>
                </label>
                <label style="display:flex;align-items:center;gap:6px;font-size:0.8rem;cursor:pointer;color:var(--admin-accent-hover);font-weight:600;">
                  <input type="checkbox" ${art.publishedAsDraft ? 'checked' : ''} onchange="window.edTogglePublish('${art.id}', this.checked)">
                  <span>🌐 Publicar Borrador en Web</span>
                </label>
                <button type="button" class="btn-admin btn-admin-outline" style="font-size:0.74rem;padding:4px 10px;" onclick="window.edCopyCcLetter('${art.id}')">
                  📋 Copiar Carta CC BY-NC-SA
                </button>
              </div>
            </div>

            <!-- Checklist Editorial por Artículo -->
            ${(() => {
              const cl = art.checklist || {};
              const items = [
                ['b1Recibido', 'Borrador 1 recibido'],
                ['revPares', 'Revisión de 2 pares'],
                ['obsEnviadas', 'Observaciones enviadas'],
                ['b2Recibido', 'Borrador 2 recibido'],
                ['apaOk', 'Referencias APA OK'],
                ['figurasOk', 'Figuras y permisos OK'],
                ['estiloFormatoOk', 'Estilo y formato (3–10 págs.)'],
                ['ccAutorizado', 'Autorización CC BY-NC-SA 4.0']
              ];
              const done = items.filter(([k]) => cl[k]).length;
              const pct = Math.round((done / items.length) * 100);
              return `
                <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--admin-card-border);">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                    <span style="font-family:'IBM Plex Mono',monospace;font-size:0.74rem;color:var(--admin-accent-hover);font-weight:700;">
                      ✅ CHECKLIST EDITORIAL DEL ARTÍCULO (${done}/${items.length} · ${pct}%)
                    </span>
                    <div class="progress-bar-outer" style="width:160px;height:7px;">
                      <div class="progress-bar-inner" style="width:${pct}%;"></div>
                    </div>
                  </div>
                  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(195px, 1fr));gap:6px 12px;font-size:0.79rem;">
                    ${items.map(([k, label]) => `
                      <label style="display:flex;align-items:center;gap:6px;cursor:pointer;color:${cl[k] ? '#8CF0BA' : '#C9D6CE'};">
                        <input type="checkbox" ${cl[k] ? 'checked' : ''} onchange="window.edToggleChecklist('${art.id}', '${k}', this.checked)">
                        <span>${label}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>
              `;
            })()}

            <!-- Caja colapsable para Cargar/Reemplazar Borrador 1 -> Borrador 2 -> Versión Final -->
            <div id="edUploadVersionBox" style="display:none;margin-top:14px;padding:14px;background:rgba(0,0,0,0.3);border:1px dashed var(--admin-accent);border-radius:8px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
                <strong style="font-size:0.88rem;color:var(--admin-accent-hover);">
                  ⬆ Cargar texto literal real (crea ${art.versions.length === 0 ? 'Borrador 1' : 'Borrador ' + (art.versions.length + 1)} y reemplaza la versión activa)
                </strong>
                <label class="btn-admin btn-admin-outline" style="font-size:0.75rem;padding:4px 10px;cursor:pointer;margin:0;">
                  📄 Importar archivo .txt / .md
                  <input type="file" accept=".txt,.md,.text" style="display:none;" onchange="window.edReadLocalFile(this)">
                </label>
              </div>
              <div style="display:grid;grid-template-columns:1fr 2fr;gap:10px;margin-bottom:10px;">
                <input type="text" id="edNewVersionLabel" class="form-control-admin" value="${art.versions.length === 0 ? 'Borrador 1' : 'Borrador ' + (art.versions.length + 1)}" placeholder="Ej. Borrador 2 (post-observaciones)">
                <input type="text" id="edNewVersionNote" class="form-control-admin" placeholder="Nota de versión (ej. Incorpora citas APA y nueva introducción)">
              </div>
              <textarea id="edNewVersionText" class="form-control-admin" rows="6" placeholder="Pega aquí el texto literal del artículo (párrafos separados por línea en blanco). No se modifica ni resume nada."></textarea>
              <label style="display:flex;align-items:flex-start;gap:8px;margin-top:10px;font-size:0.8rem;color:#E2EAE5;cursor:pointer;background:rgba(78,130,98,0.16);padding:8px 10px;border-radius:6px;border:1px solid rgba(78,130,98,0.35);">
                <input type="checkbox" id="edNewVersionCcCheck" ${art.rightsSigned ? 'checked' : ''} style="margin-top:2px;">
                <span><strong>Autorización Creative Commons (CC BY-NC-SA 4.0):</strong> Confirmo que el/la autor/a autoriza la publicación abierta no comercial del texto (y eventual distribución física a precio justo para la Red por la Superación del Modelo Forestal), manteniendo su autoría original.</span>
              </label>
              <div style="display:flex;gap:8px;margin-top:10px;">
                <button type="button" class="btn-admin btn-admin-primary" style="font-size:0.8rem;" onclick="window.edSaveNewVersion('${art.id}')">
                  💾 Guardar Nueva Versión
                </button>
                <button type="button" class="btn-admin btn-admin-outline" style="font-size:0.8rem;" onclick="window.edToggleUploadBox()">
                  Cancelar
                </button>
              </div>
            </div>
          </div>

          <!-- BARRA DE AUDIOLIBRO (PORTADA DE ALMENARA) -->
          <div class="admin-card ed-tts-bar" style="margin-bottom:14px;padding:12px 16px;">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:space-between;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <button type="button" id="edTtsPlayBtn" class="btn-admin btn-admin-primary" style="font-size:0.8rem;padding:6px 12px;" onclick="window.edTtsToggle()">
                  🎧 Escuchar Artículo
                </button>
                <button type="button" class="btn-admin btn-admin-outline" style="font-size:0.78rem;padding:6px 10px;" onclick="window.edTtsPrev()" title="Párrafo anterior">⏮</button>
                <button type="button" class="btn-admin btn-admin-outline" style="font-size:0.78rem;padding:6px 10px;" onclick="window.edTtsNext()" title="Párrafo siguiente">⏭</button>
                <button type="button" class="btn-admin btn-admin-outline" style="font-size:0.78rem;padding:6px 10px;" onclick="window.edTtsStop()" title="Detener">⏹</button>
                <span id="edTtsProgress" style="font-family:'IBM Plex Mono',monospace;font-size:0.76rem;color:var(--admin-accent-hover);">
                  ${tts.paragraphs.length ? `Párrafo 1 / ${tts.paragraphs.length}` : 'Sin texto cargado'}
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <select id="edTtsRate" class="form-control-admin" style="width:auto;padding:4px 8px;font-size:0.76rem;" onchange="window.edTtsSetRate(Number(this.value))">
                  ${[0.8, 1.0, 1.2, 1.5, 1.8, 2.0].map(r => `<option value="${r}" ${tts.rate === r ? 'selected' : ''}>${r}x</option>`).join('')}
                </select>
                <select id="edTtsVoice" class="form-control-admin" style="max-width:210px;padding:4px 8px;font-size:0.76rem;" onchange="window.edTtsSetVoice(this.value)">
                  ${tts.voices.length
                    ? tts.voices.map(v => `<option value="${escapeHtml(v.voiceURI)}" selected>${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`).join('')
                    : '<option value="">Mónica (es-ES)</option>'
                  }
                </select>
              </div>
            </div>
          </div>

          <!-- LECTOR DE TEXTO LITERAL + DESTACADOS -->
          <div class="admin-card" style="margin-bottom:14px;">
            <div class="admin-card-header" style="margin-bottom:12px;">
              <div>
                <h4 style="margin:0;font-size:1rem;color:#FFF;">
                  📄 Texto Literal ${activeVer ? `— ${escapeHtml(activeVer.label)}` : '(Pendiente de carga local)'}
                </h4>
                <small style="color:var(--admin-text-muted);font-size:0.76rem;">
                  ${activeVer ? `Cargado el ${escapeHtml(activeVer.date)}${activeVer.note ? ' · ' + escapeHtml(activeVer.note) : ''} · Haz clic en un párrafo para escucharlo o selecciona texto para destacarlo.` : 'Abre el archivo en Drive y pega el texto literal en "Cargar Borrador 1" para leerlo, escucharlo en audiolibro y destacar fragmentos aquí.'}
                </small>
              </div>
              <button type="button" class="btn-admin btn-admin-outline" style="font-size:0.78rem;" onclick="window.edHighlightSelection('${art.id}')">
                ✨ Destacar Selección
              </button>
            </div>

            <div class="ed-reader-body" id="edReaderBody">
              ${tts.paragraphs.length
                ? tts.paragraphs.map((p, i) => `<p class="ed-para" onclick="window.edTtsSpeakFrom(${i})" title="Clic para escuchar desde este párrafo">${escapeHtml(p)}</p>`).join('')
                : `<div style="padding:26px;text-align:center;color:var(--admin-text-muted);background:rgba(0,0,0,0.2);border-radius:8px;">
                     <p style="margin-bottom:12px;">Aún no has cargado el texto literal de <strong>${escapeHtml(art.autor)}</strong> en el lector local.</p>
                     <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                       <a href="${escapeHtml(art.driveUrl)}" target="_blank" rel="noopener" class="btn-admin btn-admin-outline" style="font-size:0.8rem;">📂 Ver documento en Google Drive ↗</a>
                       <button type="button" class="btn-admin btn-admin-primary" style="font-size:0.8rem;" onclick="window.edToggleUploadBox()">⬆ Cargar Borrador 1 (Texto Literal)</button>
                     </div>
                   </div>`
              }
            </div>

            ${art.highlights.length ? `
              <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--admin-card-border);">
                <h5 style="font-size:0.86rem;color:var(--admin-accent-hover);margin-bottom:8px;">✨ Fragmentos Destacados (${art.highlights.length})</h5>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${art.highlights.map(h => `
                    <div style="background:rgba(221,161,54,0.12);border-left:3px solid var(--admin-accent);padding:8px 12px;border-radius:4px;font-size:0.82rem;">
                      <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;">
                        <span style="font-family:'IBM Plex Mono',monospace;font-size:0.7rem;color:var(--admin-accent-hover);">${escapeHtml(h.versionLabel)} · ${escapeHtml(h.date)}</span>
                        <button type="button" style="color:#FFA8A8;font-size:0.74rem;cursor:pointer;" onclick="window.edDeleteHighlight('${art.id}', '${h.id}')">✕</button>
                      </div>
                      <blockquote style="margin:0 0 4px;color:#FFF;font-style:italic;">«${escapeHtml(h.quote)}»</blockquote>
                      ${h.note ? `<div style="color:#C9D6CE;">📝 ${escapeHtml(h.note)}</div>` : ''}
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          <!-- COMENTARIOS DEL COMITÉ EDITORIAL (DRIVE) + COMENTARIOS PROPIOS + RÚBRICA PAUTA -->
          <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:14px;" class="ed-bottom-grid">
            <!-- Comentarios -->
            <div class="admin-card" style="margin:0;">
              <h4 style="font-size:0.98rem;color:#FFF;margin-bottom:10px;">💬 Observaciones del Comité Editorial (LIBRO Chile en Llamas)</h4>
              <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
                ${art.comentariosDrive.length
                  ? art.comentariosDrive.map(c => `
                      <div style="background:rgba(0,0,0,0.28);border-left:3px solid #4E8262;padding:10px 12px;border-radius:6px;font-size:0.83rem;">
                        <strong style="color:#8CF0BA;display:block;margin-bottom:3px;">${escapeHtml(c.autor)} (Drive · Contribuciones):</strong>
                        <span style="color:#E2EAE5;line-height:1.45;">${escapeHtml(c.texto)}</span>
                      </div>
                    `).join('')
                  : '<div style="padding:10px 12px;background:rgba(194,75,42,0.16);border-left:3px solid #D64020;border-radius:6px;font-size:0.82rem;color:#FFC7BA;">⚠️ Sin comentarios registrados aún en la pestaña Contribuciones del Drive.</div>'
                }
                ${art.myComments.map(c => `
                  <div style="background:rgba(221,161,54,0.1);border-left:3px solid var(--admin-accent);padding:10px 12px;border-radius:6px;font-size:0.83rem;">
                    <div style="display:flex;justify-content:space-between;margin-bottom:3px;">
                      <strong style="color:var(--admin-accent-hover);">${escapeHtml(c.autor)} · ${escapeHtml(c.versionLabel)} (${escapeHtml(c.date)})</strong>
                      <button type="button" style="color:#FFA8A8;font-size:0.72rem;" onclick="window.edDeleteComment('${art.id}', '${c.id}')">✕</button>
                    </div>
                    <span style="color:#F5F7F6;line-height:1.45;">${escapeHtml(c.texto)}</span>
                  </div>
                `).join('')}
              </div>

              <form onsubmit="window.edAddComment(event, '${art.id}')" style="display:flex;flex-direction:column;gap:8px;padding-top:10px;border-top:1px solid var(--admin-card-border);">
                <input type="text" id="edCommAuthor" class="form-control-admin" value="Daniel Santander" placeholder="Tu nombre" style="font-size:0.8rem;padding:6px 10px;">
                <textarea id="edCommText" class="form-control-admin" rows="2" required placeholder="Escribe tu comentario o indicación para Borrador 2..."></textarea>
                <button type="submit" class="btn-admin btn-admin-primary" style="font-size:0.8rem;align-self:flex-start;">+ Guardar Comentario</button>
              </form>
            </div>

            <!-- Rúbrica PAUTA 100 pts -->
            <div class="admin-card" style="margin:0;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <h4 style="font-size:0.98rem;color:#FFF;margin:0;">📏 Rúbrica PAUTA</h4>
                <span style="font-family:'IBM Plex Mono',monospace;font-size:0.95rem;font-weight:700;color:var(--admin-accent-hover);">${rubricTotal} / 100 pts</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:8px;font-size:0.8rem;">
                ${[
                  ['relevancia', '1. Relevancia Temática y Enfoque Político', 20],
                  ['rigurosidad', '2. Rigurosidad / APA o Impacto Comunicacional', 25],
                  ['estilo', '3. Estilo Cercano y Accesibilidad', 20],
                  ['formato', '4. Requisitos Técnicos (3–10 págs. Arial)', 15],
                  ['grafico', '5. Material Gráfico con Autoría/Permiso', 20]
                ].map(([key, label, max]) => `
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <label style="color:#C9D6CE;flex:1;">${label} (máx ${max})</label>
                    <input type="number" min="0" max="${max}" value="${art.rubric[key] || 0}" class="form-control-admin" style="width:68px;padding:4px 8px;text-align:center;" onchange="window.edUpdateRubric('${art.id}', '${key}', Number(this.value), ${max})">
                  </div>
                `).join('')}
              </div>

              ${art.pendientes && art.pendientes.length ? `
                <div style="margin-top:14px;padding-top:10px;border-top:1px solid var(--admin-card-border);">
                  <strong style="font-size:0.78rem;color:#FFA8A8;display:block;margin-bottom:6px;">Pendientes detectados:</strong>
                  <ul style="margin:0 0 0 16px;font-size:0.78rem;color:#D6DFDA;display:flex;flex-direction:column;gap:4px;">
                    ${art.pendientes.map(p => `<li>${escapeHtml(p)}</li>`).join('')}
                  </ul>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderCierreEditorial() {
    const body = document.getElementById('edSubtabBody');
    if (!body) return;
    const c = state.cierre || createDefaultCierre();
    const col = c.colofon || {};
    const alq = c.alquimiaChecks || {};
    const modules = Object.keys(c.bridges || {});

    const orderedArticles = c.order
      .map(id => state.articles.find(a => a.id === id))
      .filter(Boolean);

    body.innerHTML = `
      <!-- BLOQUE 1: ESQUELETO DEL LIBRO (BOTONES REORDENABLES POR TÍTULO) -->
      <div class="admin-card" style="margin-bottom:16px;">
        <div class="admin-card-header" style="margin-bottom:12px;flex-wrap:wrap;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:1.1rem;color:#FFF;">🦴 1. Esqueleto del Libro — Orden de Capítulos (Borradores)</h3>
            <small style="color:var(--admin-text-muted);font-size:0.78rem;">
              Mueve los capítulos con ↑ / ↓ para definir el hilo narrativo. Usa los presets o consolida el orden definitivo tras la discusión del equipo.
            </small>
            ${c.consolidatedAt ? `
              <div style="margin-top:6px;font-family:'IBM Plex Mono',monospace;font-size:0.72rem;color:#8CF0BA;">
                🔒 Orden consolidado guardado el ${escapeHtml(c.consolidatedAt)}${c.consolidatedNote ? ' · ' + escapeHtml(c.consolidatedNote) : ''}
              </div>
            ` : ''}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <select id="edOrderPresetSelect" class="form-control-admin" style="width:auto;font-size:0.76rem;padding:5px 8px;" onchange="if(this.value){window.edApplyOrderPreset(this.value);this.value='';}">
              <option value="">↕️ Aplicar Preset de Orden…</option>
              <option value="modulos">📚 Arco Base: Módulos I → VI</option>
              <option value="particular">🔥 Arco Particular → General + Acción</option>
              <option value="general">🌎 Arco General → Particular (Deductivo)</option>
              <option value="polifonico">🎭 Arco Alternado / Polifónico</option>
              <option value="drive">📄 Preset Original Drive (#01 → #22)</option>
              <option value="autor">🔤 Alfabético por Autor/a (A → Z)</option>
              ${c.consolidatedOrder ? '<option value="consolidado">🔒 Restaurar Orden Consolidado</option>' : ''}
            </select>
            <button type="button" class="btn-admin btn-admin-primary" style="font-size:0.76rem;background:#2F5946;border-color:#4E8262;" onclick="window.edConsolidateOrder()">
              🔒 Consolidar Orden
            </button>
            <button type="button" class="btn-admin btn-admin-outline" style="font-size:0.76rem;" onclick="window.edCopySkeleton()">
              📋 Copiar Índice
            </button>
          </div>
        </div>

        <!-- Guía rápida de los 4 Arcos Narrativos -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:8px;margin-bottom:12px;">
          ${Object.entries(NARRATIVE_ARCS).map(([key, arc]) => {
            const isActive = (c.activeArc || 'modulos') === key;
            return `
              <button type="button" onclick="window.edApplyOrderPreset('${key}')" style="text-align:left;padding:9px 11px;border-radius:7px;cursor:pointer;background:${isActive ? 'rgba(221,161,54,0.16)' : 'rgba(0,0,0,0.22)'};border:1px solid ${isActive ? 'var(--admin-accent)' : 'var(--admin-card-border)'};color:#E6ECE8;">
                <div style="font-size:0.78rem;font-weight:700;color:${isActive ? 'var(--admin-accent-hover)' : '#FFF'};margin-bottom:3px;">${arc.label}</div>
                <div style="font-size:0.72rem;color:#B9C8C0;line-height:1.38;">${arc.desc}</div>
              </button>
            `;
          }).join('')}
        </div>

        <div style="display:flex;flex-direction:column;gap:6px;max-height:420px;overflow-y:auto;padding-right:4px;">
          ${orderedArticles.map((art, idx) => `
            <div style="display:flex;align-items:center;gap:8px;background:rgba(0,0,0,0.28);border:1px solid var(--admin-card-border);border-radius:7px;padding:8px 10px;">
              <div style="display:flex;flex-direction:column;gap:2px;">
                <button type="button" class="btn-admin btn-admin-outline" style="padding:1px 7px;font-size:0.7rem;" onclick="window.edMoveOrder(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} title="Subir">↑</button>
                <button type="button" class="btn-admin btn-admin-outline" style="padding:1px 7px;font-size:0.7rem;" onclick="window.edMoveOrder(${idx}, 1)" ${idx === orderedArticles.length - 1 ? 'disabled' : ''} title="Bajar">↓</button>
              </div>
              <span style="font-family:'IBM Plex Mono',monospace;font-size:0.78rem;color:var(--admin-accent-hover);min-width:28px;font-weight:700;">${String(idx + 1).padStart(2, '0')}.</span>
              <button type="button" onclick="window.edJumpToArticle('${art.id}')" style="flex:1;text-align:left;background:none;border:none;color:#FFF;cursor:pointer;padding:0;">
                <div style="font-size:0.86rem;font-weight:600;line-height:1.3;">${escapeHtml(art.titulo)}</div>
                <div style="font-size:0.74rem;color:var(--admin-text-muted);">${escapeHtml(art.autor)} · <span style="color:#8CF0BA;">${escapeHtml(art.modulo)}</span> · ${escapeHtml(art.estado)}</div>
              </button>
              <input type="text" class="form-control-admin" style="width:240px;font-size:0.74rem;padding:5px 8px;" placeholder="Biografía breve (2–3 líneas)..." value="${escapeHtml((c.bios && c.bios[art.id]) || '')}" onchange="window.edSaveBio('${art.id}', this.value)">
            </div>
          `).join('')}
        </div>
      </div>

      <!-- BLOQUE 2: PIEZAS PUENTE POR MÓDULO + GLOSARIO COLABORATIVO -->
      <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:16px;margin-bottom:16px;" class="ed-bottom-grid">
        <div class="admin-card" style="margin:0;">
          <h3 style="font-size:1.05rem;color:#FFF;margin-bottom:8px;">🌉 2. Párrafos Puente por Módulo</h3>
          <p style="font-size:0.8rem;color:var(--admin-text-muted);margin-bottom:12px;">
            Breve presentación (1 párrafo) al inicio de cada bloque para conectar la ciencia, la geografía y los testimonios.
          </p>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${modules.map(mod => `
              <div>
                <label style="font-size:0.76rem;color:var(--admin-accent-hover);font-weight:600;display:block;margin-bottom:4px;">${escapeHtml(mod)}</label>
                <textarea class="form-control-admin" rows="2" placeholder="Escribe aquí el párrafo puente introductorio para ${escapeHtml(mod)}..." onchange="window.edSaveBridge('${escapeHtml(mod)}', this.value)">${escapeHtml((c.bridges && c.bridges[mod]) || '')}</textarea>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="admin-card" style="margin:0;">
          <h3 style="font-size:1.05rem;color:#FFF;margin-bottom:8px;">📘 3. Glosario de Conceptos Clave</h3>
          <p style="font-size:0.8rem;color:var(--admin-text-muted);margin-bottom:12px;">
            Términos breves para que dirigentes vecinales y estudiantes lean el libro con la misma fluidez.
          </p>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:260px;overflow-y:auto;margin-bottom:12px;">
            ${(c.glossary || []).map(g => `
              <div style="background:rgba(0,0,0,0.25);border-left:3px solid var(--admin-accent);padding:8px 10px;border-radius:4px;font-size:0.8rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="color:var(--admin-accent-hover);">${escapeHtml(g.term)}</strong>
                  <button type="button" style="color:#FFA8A8;font-size:0.72rem;" onclick="window.edDeleteGlossary('${g.id}')">✕</button>
                </div>
                <div style="color:#DCE4DF;margin-top:2px;">${escapeHtml(g.def)}</div>
              </div>
            `).join('')}
          </div>
          <form onsubmit="window.edAddGlossary(event)" style="display:flex;flex-direction:column;gap:6px;padding-top:10px;border-top:1px solid var(--admin-card-border);">
            <input type="text" id="edGlTerm" class="form-control-admin" required placeholder="Concepto (ej. Carbono negro / Black carbon)" style="font-size:0.8rem;padding:6px 10px;">
            <input type="text" id="edGlDef" class="form-control-admin" required placeholder="Definición breve y cercana..." style="font-size:0.8rem;padding:6px 10px;">
            <button type="submit" class="btn-admin btn-admin-outline" style="font-size:0.78rem;align-self:flex-start;">+ Agregar al Glosario</button>
          </form>
        </div>
      </div>

      <!-- BLOQUE 3: FICHA MAESTRA DE COLOFÓN / ISBN + FASES Y RENDICIÓN FONDO ALQUIMIA -->
      <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:16px;" class="ed-bottom-grid">
        <div class="admin-card" style="margin:0;">
          <div class="admin-card-header" style="margin-bottom:10px;">
            <h3 style="margin:0;font-size:1.05rem;color:#FFF;">⚖️ 4. Ficha Maestra de Colofón, Créditos e ISBN</h3>
            <button type="button" class="btn-admin btn-admin-primary" style="font-size:0.76rem;" onclick="window.edCopyColofon()">
              📋 Copiar Colofón
            </button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:0.8rem;">
            ${[
              ['titulo', 'Título definitivo'],
              ['subtitulo', 'Subtítulo'],
              ['iniciativa', 'Iniciativa / Organización editora'],
              ['coordinacion', 'Coordinación General y Fases'],
              ['comite', 'Comité Editorial'],
              ['aliadas', 'Organizaciones Aliadas'],
              ['apoyo', 'Reconocimiento Financiamiento'],
              ['isbn', 'ISBN (Cámara Chilena del Libro / Coedición)'],
              ['licencia', 'Licencia Abierta']
            ].map(([field, label]) => `
              <div>
                <label style="font-size:0.72rem;color:var(--admin-text-muted);display:block;margin-bottom:2px;">${label}</label>
                <input type="text" class="form-control-admin" style="font-size:0.8rem;padding:6px 10px;" value="${escapeHtml(col[field] || '')}" onchange="window.edSaveColofon('${field}', this.value)">
              </div>
            `).join('')}
          </div>
        </div>

        <div class="admin-card" style="margin:0;">
          <h3 style="font-size:1.05rem;color:#FFF;margin-bottom:8px;">💰 5. Fases & Rendición Fondo Alquimia ($5.000.000 CLP)</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
            <div style="background:rgba(78,130,98,0.16);border:1px solid rgba(78,130,98,0.35);padding:10px;border-radius:6px;font-size:0.78rem;">
              <strong style="color:#8CF0BA;display:block;margin-bottom:4px;">MESES 1–3 · FASE EDITORIAL</strong>
              Cierre editorial, revisión de 22 artículos, diagramación, colofón, ISBN y maqueta digital.
            </div>
            <div style="background:rgba(221,161,54,0.14);border:1px solid rgba(221,161,54,0.35);padding:10px;border-radius:6px;font-size:0.78rem;">
              <strong style="color:var(--admin-accent-hover);display:block;margin-bottom:4px;">MESES 4–6 · FASE TERRITORIAL</strong>
              Traspaso a coordinación en Chile: retiro de imprenta, logística de gira (Biobío/Valparaíso) y rendiciones locales.
            </div>
          </div>

          <strong style="font-size:0.78rem;color:var(--admin-accent-hover);display:block;margin-bottom:8px;">Checklist de Cierre y Respaldos Día 1:</strong>
          <div style="display:flex;flex-direction:column;gap:7px;font-size:0.8rem;">
            ${[
              ['acuerdoFasesEscrito', 'Acuerdo interno por escrito de fases (Meses 1–3 vs. Meses 4–6)'],
              ['isbnIniciado', 'Trámite de ISBN iniciado (Cámara Chilena del Libro / coedición)'],
              ['biosCompletas', 'Biografías cortas (2–3 líneas) de los 22 autores unificadas'],
              ['figurasAltaRes', 'Figuras y mapas en alta resolución verificados para imprenta'],
              ['boletasGlosas', 'Carpeta de boletas por glosa (traslados, alimentación, materiales, impresión)'],
              ['listasAsistencia', 'Plantilla de listas de asistencia para encuentros de gira'],
              ['respaldoAudiovisual', 'Respaldo fotográfico/audiovisual + disco duro de archivo'],
              ['analiticaWebReal', 'Analítica web real (GoatCounter/Cloudflare) para rendir descargas y visitas']
            ].map(([k, label]) => `
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;color:${alq[k] ? '#8CF0BA' : '#DCE4DF'};">
                <input type="checkbox" ${alq[k] ? 'checked' : ''} onchange="window.edToggleAlquimiaCheck('${k}', this.checked)">
                <span>${label}</span>
              </label>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderGiraYKit() {
    const body = document.getElementById('edSubtabBody');
    if (!body) return;

    const qrTargetUrl = 'https://danisantanderurrutia-coder.github.io/Superar-el-Modelo-Forestal/incendios.html#libro-chile-en-llamas';
    const qrImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=10&data=${encodeURIComponent(qrTargetUrl)}`;

    body.innerHTML = `
      <!-- BLOQUE 1: CALENDARIO DE GIRA + QR ÚNICO PROYECTABLE -->
      <div style="display:grid;grid-template-columns:1.35fr 1fr;gap:16px;margin-bottom:16px;" class="ed-bottom-grid">
        <div class="admin-card" style="margin:0;">
          <div class="admin-card-header" style="margin-bottom:10px;">
            <div>
              <h3 style="margin:0;font-size:1.08rem;color:#FFF;">📍 1. Calendario de Gira & Encuentros (Fase Territorial)</h3>
              <small style="color:var(--admin-text-muted);font-size:0.78rem;">
                Coordinación de fechas, sedes, organizaciones convocantes y enlace a Google Form de inscripción (cupos, alimentación y materiales).
              </small>
            </div>
            <a href="../incendios.html#gira-encuentros" target="_blank" class="btn-admin btn-admin-outline" style="font-size:0.76rem;">
              Ver Público ↗
            </a>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;font-size:0.83rem;">
            <div style="background:rgba(0,0,0,0.28);border-left:3px solid var(--admin-accent);padding:10px 12px;border-radius:6px;">
              <strong style="color:var(--admin-accent-hover);">Encuentro 01 · Concepción (Universidad de Concepción — UdeC)</strong>
              <div style="color:#DCE4DF;margin-top:3px;">Enfoque: Ciencia climática, carbono negro, dioxinas, hidrología, concentración de la tierra y Nahuelbuta.</div>
              <div style="color:var(--admin-text-muted);font-size:0.75rem;margin-top:4px;">Convocan: ReSuMoF · We Kimün · Fundación Pongo · Estudiantes/AIFBN</div>
            </div>

            <div style="background:rgba(0,0,0,0.28);border-left:3px solid #D64020;padding:10px 12px;border-radius:6px;">
              <strong style="color:#FFA8A8;">Encuentro 02 · Talcahuano (Territorial Comunitario)</strong>
              <div style="color:#DCE4DF;margin-top:3px;">Enfoque: Interfaz urbano-forestal, Parque Ecológico Cerro Isla y humedales, Tribunal DD.NN. Biobío y Solastalgia.</div>
              <div style="color:var(--admin-text-muted);font-size:0.75rem;margin-top:4px;">Convocan: ReSuMoF · Organizaciones de Talcahuano · Juntas de Vecinos</div>
            </div>

            <div style="background:rgba(0,0,0,0.28);border-left:3px solid #4E8262;padding:10px 12px;border-radius:6px;">
              <strong style="color:#8CF0BA;">Encuentro 03 · Valparaíso / Limache (Zona Central)</strong>
              <div style="color:#DCE4DF;margin-top:3px;">Enfoque: Testimonios en terreno 5ª Región, memoria post-incendios y prevención comunitaria.</div>
              <div style="color:var(--admin-text-muted);font-size:0.75rem;margin-top:4px;">Convocan: ReSuMoF · Comisión de DD.HH. de Limache · Colectivos 5ª Región</div>
            </div>
          </div>

          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--admin-card-border);">
            <label style="font-size:0.74rem;color:var(--admin-accent-hover);display:block;margin-bottom:4px;">🔗 Enlace a Google Form de Inscripción (para estimar cupos y logística):</label>
            <div style="display:flex;gap:8px;">
              <input type="url" id="edGiraFormUrl" class="form-control-admin" placeholder="https://docs.google.com/forms/d/e/..." value="${escapeHtml((state.cierre && state.cierre.giraFormUrl) || '')}" onchange="window.edSaveGiraFormUrl(this.value)" style="font-size:0.8rem;">
              <button type="button" class="btn-admin btn-admin-outline" style="font-size:0.76rem;white-space:nowrap;" onclick="window.edCopyGiraInvite()">📋 Copiar Convocatoria</button>
            </div>
          </div>
        </div>

        <!-- QR ÚNICO PROYECTABLE -->
        <div class="admin-card" style="margin:0;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
          <div>
            <h3 style="font-size:1.05rem;color:#FFF;margin-bottom:6px;">📱 2. QR Único Proyectable para Charlas</h3>
            <p style="font-size:0.8rem;color:var(--admin-text-muted);margin-bottom:14px;">
              Proyecta este QR al final de cada presentación para que los asistentes accedan directo al libro, calendario y descarga gratuita del PDF.
            </p>
            <div style="background:#FFF;padding:12px;border-radius:10px;display:inline-block;box-shadow:0 10px 26px rgba(0,0,0,0.4);">
              <img src="${qrImgUrl}" alt="QR Libro Chile en Llamas" width="210" height="210" style="display:block;">
            </div>
            <div style="font-family:'IBM Plex Mono',monospace;font-size:0.7rem;color:var(--admin-accent-hover);margin-top:10px;word-break:break-all;">
              ${qrTargetUrl}
            </div>
          </div>
          <div style="display:flex;gap:8px;margin-top:14px;width:100%;justify-content:center;flex-wrap:wrap;">
            <a href="${qrImgUrl}" target="_blank" download="QR-Libro-Chile-en-Llamas.png" class="btn-admin btn-admin-primary" style="font-size:0.78rem;">
              ⬇ Abrir / Guardar QR (PNG)
            </a>
            <button type="button" class="btn-admin btn-admin-outline" style="font-size:0.78rem;" onclick="navigator.clipboard.writeText('${qrTargetUrl}').then(() => alert('Enlace del libro copiado.'))">
              📋 Copiar Enlace
            </button>
          </div>
        </div>
      </div>

      <!-- BLOQUE 2: KIT DE PONENCIA DESCENTRALIZADA (GUION 20-30 MIN + PREGUNTAS DETONANTES) -->
      <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:16px;" class="ed-bottom-grid">
        <div class="admin-card" style="margin:0;">
          <div class="admin-card-header" style="margin-bottom:10px;">
            <div>
              <h3 style="margin:0;font-size:1.05rem;color:#FFF;">🎙️ 3. Kit de Ponencia — Guion Base (20–30 min)</h3>
              <small style="color:var(--admin-text-muted);font-size:0.76rem;">
                Diseñado para que cualquier integrante de la Red o autor/a local pueda presentar el libro en asambleas o foros.
              </small>
            </div>
            <button type="button" class="btn-admin btn-admin-primary" style="font-size:0.76rem;" onclick="window.edCopyPonenciaKit()">
              📋 Copiar Kit Completo
            </button>
          </div>

          <ol style="margin:0 0 0 18px;font-size:0.83rem;color:#E2EAE5;display:flex;flex-direction:column;gap:8px;line-height:1.5;">
            <li><strong>Apertura (3 min) — Por qué «Chile en Llamas»:</strong> Presentar la Red por la Superación del Modelo Forestal y el sentido político del libro: unir ciencia, memoria territorial y herramientas prácticas de acción.</li>
            <li><strong>Bloque 1 (6 min) — Ciencia y Combustible Continuo:</strong> Mostrar por qué no son «incendios naturales» sino tormentas de fuego alimentadas por monocultivos de pino y eucalipto (sequedad de cuencas, carbono negro en glaciares, dioxinas e hidrofobicidad del suelo).</li>
            <li><strong>Bloque 2 (6 min) — Historia, Concentración de Tierra y Despojo:</strong> El legado del D.L. 701, la interfaz urbano-forestal y la especulación inmobiliaria (Nahuelbuta, Itata, Biobío, 5ª Región).</li>
            <li><strong>Bloque 3 (6 min) — Voces, Solastalgia y Resistencia Comunitaria:</strong> Leer un fragmento breve de un relato territorial del libro sobre salud mental, pérdidas y organización vecinal.</li>
            <li><strong>Bloque 4 (5 min) — Transiciones y Propuestas Concretas:</strong> Ley «1.000 Metros de Vida», restauración con bosque nativo, Derechos de la Naturaleza y defensa de humedales/cerros isla (ej. Talcahuano).</li>
            <li><strong>Cierre (3 min) — Proyección de QR y Debate:</strong> Proyectar el QR único para acceso digital, circular lista de asistencia (Fondo Alquimia) y abrir ronda de preguntas detonantes.</li>
          </ol>
        </div>

        <div class="admin-card" style="margin:0;">
          <h3 style="font-size:1.05rem;color:#FFF;margin-bottom:8px;">💬 4. Hoja de Preguntas Detonantes para Asambleas</h3>
          <p style="font-size:0.8rem;color:var(--admin-text-muted);margin-bottom:12px;">
            Preguntas abiertas para activar la conversación territorial al cerrar la exposición:
          </p>
          <ul style="margin:0 0 0 18px;font-size:0.83rem;color:#E2EAE5;display:flex;flex-direction:column;gap:9px;line-height:1.5;">
            <li><em>«¿A cuántos metros están las plantaciones forestales o matorrales sin manejo de las casas, escuelas o postas de este territorio?»</em></li>
            <li><em>«¿Qué ha pasado con el agua de los esteros, pozos o APR de nuestra comuna en los últimos 15 años?»</em></li>
            <li><em>«¿Cómo se vivió la emergencia en el último incendio y qué funcionó realmente desde la organización vecinal?»</em></li>
            <li><em>«¿Qué tendría que existir en esa franja de 1.000 metros alrededor de nuestro pueblo en lugar de pino y eucalipto?»</em></li>
            <li><em>«¿Qué acción concreta podemos acordar hoy como comunidad usando este libro como respaldo técnico y político?»</em></li>
          </ul>
        </div>
      </div>
    `;
  }

  function renderProjectMonitor() {
    const body = document.getElementById('edSubtabBody');
    if (!body) return;

    const sinEval = state.articles.filter(a => !a.comentariosDrive.length && !a.myComments.length);
    const sinFiguras = state.articles.filter(a => !a.figuresOk);
    const chk = state.projectChecks || {};

    body.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;" class="ed-bottom-grid">
        <!-- Alertas de Pendientes Editoriales -->
        <div class="admin-card" style="margin:0;">
          <h3 style="font-size:1.05rem;color:#FFF;margin-bottom:10px;">⚠️ Alertas Reales de Revisión (Drive)</h3>
          <p style="font-size:0.84rem;color:var(--admin-text-muted);margin-bottom:12px;">
            Artículos que requieren acción prioritaria del Comité Editorial según la tabla <em>Contribuciones</em>:
          </p>
          <div style="margin-bottom:14px;">
            <strong style="font-size:0.82rem;color:#FFA8A8;">Sin evaluación de pares (${sinEval.length}):</strong>
            <ul style="margin:6px 0 0 18px;font-size:0.82rem;color:#E2EAE5;">
              ${sinEval.map(a => `<li><a href="#" style="color:var(--admin-accent-hover);" onclick="window.edJumpToArticle('${a.id}');return false;">#${a.num} ${escapeHtml(a.autor)} — ${escapeHtml(a.titulo.slice(0, 55))}…</a></li>`).join('') || '<li>Todos tienen al menos una evaluación.</li>'}
            </ul>
          </div>
          <div>
            <strong style="font-size:0.82rem;color:var(--admin-accent-hover);">Figuras / permisos por verificar (${sinFiguras.length}):</strong>
            <div style="font-size:0.8rem;color:#C9D6CE;margin-top:4px;">
              ${sinFiguras.map(a => `#${a.num} ${escapeHtml(a.autor)}`).join(' · ')}
            </div>
          </div>
        </div>

        <!-- Gestión de Fondos, Formalidades y Entrevistas -->
        <div class="admin-card" style="margin:0;">
          <h3 style="font-size:1.05rem;color:#FFF;margin-bottom:10px;">🗂️ Monitoreo General — Carpeta Proyecto</h3>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:0.84rem;margin-bottom:14px;">
            ${[
              ['alquimiaForm', 'Postulación Fondo Alquimia 2026: Formulario Iniciativas Conjuntas'],
              ['alquimiaPresupuesto', 'Postulación Fondo Alquimia: Presupuesto y planificación'],
              ['cartaKewimun', 'Carta de Alianza: Kewimun (PDF en Drive)'],
              ['cartaLimache', 'Carta de Alianza: Limache (PDF en Drive)'],
              ['cartaPongo', 'Carta de Alianza: Fundación Pongo (PDF en Drive)'],
              ['cartaDerechosModelo', 'Modelo de Carta de Autorización de Autores (CC BY-NC-SA)'],
              ['entrevistas5Region', 'Entrevistas en terreno 5ª Región (Silvana, Juan y Matías)'],
              ['definirUnODosLibros', 'Definición editorial: 1 solo libro o 2 publicaciones']
            ].map(([k, label]) => `
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;color:#E2EAE5;">
                <input type="checkbox" ${chk[k] ? 'checked' : ''} onchange="window.edToggleProjectCheck('${k}', this.checked)">
                <span>${label}</span>
              </label>
            `).join('')}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--admin-card-border);">
            <a href="https://drive.google.com/drive/folders/10JjKI-mCM70bT0eoM2KrsOjJxPs8biCs" target="_blank" rel="noopener" class="btn-admin btn-admin-outline" style="font-size:0.76rem;">📂 Carpeta Proyecto ↗</a>
            <a href="https://docs.google.com/document/d/1Pp-EOXiU8o2J9fyYvFiNN-69xiA2QQ3QjRGXfgJvWWE/edit" target="_blank" rel="noopener" class="btn-admin btn-admin-outline" style="font-size:0.76rem;">📝 Acta Reuniones ↗</a>
            <a href="https://docs.google.com/spreadsheets/d/18BxtxNNPHgNtbVsIW0Ykh6MYjQhqcPh0w4l7TlWAaLw/edit" target="_blank" rel="noopener" class="btn-admin btn-admin-outline" style="font-size:0.76rem;">💰 Fondos Concursables ↗</a>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // ACCIONES GLOBALES EXPUESTAS AL DOM
  // ==========================================================================
  window.edSwitchSubtab = (tab) => { activeSubtab = tab; stopTts(); renderEditorialRoot(); };
  window.edSetSearch = (val) => { searchFilter = val; renderArticlesWorkspace(); };
  window.edSetStatusFilter = (val) => { statusFilter = val; renderArticlesWorkspace(); };
  window.edSelectArticle = (id) => { selectedId = id; stopTts(); renderArticlesWorkspace(); };
  window.edJumpToArticle = (id) => { selectedId = id; activeSubtab = 'articulos'; stopTts(); renderEditorialRoot(); };

  window.edToggleUploadBox = () => {
    const box = document.getElementById('edUploadVersionBox');
    if (!box) return;
    const willOpen = box.style.display === 'none' || !box.style.display;
    box.style.display = willOpen ? 'block' : 'none';
    if (willOpen) {
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => {
        document.getElementById('edNewVersionText')?.focus();
      }, 250);
    }
  };

  window.edReadLocalFile = (input) => {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const ta = document.getElementById('edNewVersionText');
      if (ta) ta.value = e.target.result || '';
    };
    reader.readAsText(file, 'UTF-8');
  };

  window.edSaveNewVersion = (artId) => {
    const art = getArticle(artId);
    const label = (document.getElementById('edNewVersionLabel')?.value || '').trim() || `Borrador ${art.versions.length + 1}`;
    const note = (document.getElementById('edNewVersionNote')?.value || '').trim();
    const text = (document.getElementById('edNewVersionText')?.value || '').trim();
    if (!text) {
      alert('Pega o importa el texto literal del borrador antes de guardar.');
      return;
    }
    const nextNum = art.versions.length ? Math.max(...art.versions.map(v => v.num)) + 1 : 1;
    const ccChecked = Boolean(document.getElementById('edNewVersionCcCheck')?.checked);
    art.versions.push({
      num: nextNum,
      label,
      note,
      date: new Date().toLocaleDateString('es-CL'),
      text
    });
    art.activeVersionNum = nextNum;
    if (art.checklist) {
      art.checklist.b1Recibido = true;
      if (nextNum >= 2) art.checklist.b2Recibido = true;
      if (ccChecked) art.checklist.ccAutorizado = true;
    }
    if (ccChecked) art.rightsSigned = true;
    if (nextNum >= 2 && art.estado === 'Con observaciones') {
      art.estado = 'Borrador 2 recibido';
    }
    saveState();
    syncPublishedDraftToBlog(art);
    renderEditorialRoot();
  };

  window.edSelectVersion = (artId, verNum) => {
    const art = getArticle(artId);
    art.activeVersionNum = verNum;
    saveState();
    stopTts();
    renderArticlesWorkspace();
  };

  window.edUpdateStatus = (artId, val) => {
    const art = getArticle(artId);
    art.estado = val;
    saveState();
    renderEditorialRoot();
  };

  window.edToggleFlag = (artId, field, checked) => {
    const art = getArticle(artId);
    art[field] = checked;
    if (art.checklist) {
      if (field === 'rightsSigned') art.checklist.ccAutorizado = checked;
      if (field === 'figuresOk') art.checklist.figurasOk = checked;
    }
    saveState();
    renderEditorialRoot();
  };

  window.edToggleChecklist = (artId, key, checked) => {
    const art = getArticle(artId);
    if (!art.checklist) art.checklist = {};
    art.checklist[key] = checked;
    if (key === 'ccAutorizado') art.rightsSigned = checked;
    if (key === 'figurasOk') art.figuresOk = checked;
    saveState();
    renderEditorialRoot();
  };

  window.edCopyCcLetter = (artId) => {
    const art = getArticle(artId);
    const letter = [
      `AUTORIZACIÓN DE PUBLICACIÓN — LIBRO COLECTIVO «CHILE EN LLAMAS»`,
      `Red por la Superación del Modelo Forestal (ReSuMoF)`,
      ``,
      `Yo, ${art.autor}, autor/a del artículo titulado «${art.titulo}», autorizo de forma no exclusiva a la Red por la Superación del Modelo Forestal a editar en formato y publicar total o parcialmente mi contribución en el libro colectivo «Chile en Llamas» (versión digital abierta y edición impresa).`,
      ``,
      `La obra se difundirá bajo licencia Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional (CC BY-NC-SA 4.0), manteniendo siempre mi autoría moral. Los eventuales ingresos por distribución de ejemplares físicos a precio justo se destinarán exclusivamente a cubrir costos de impresión, logística y actividades de defensa territorial de la Red.`,
      ``,
      `Confirmo asimismo que cuento con la autoría o los permisos correspondientes de las figuras/imágenes incluidas en mi texto.`,
      ``,
      `Firma / Confirmación por correo: ${art.autor}`,
      `Fecha: ${new Date().toLocaleDateString('es-CL')}`
    ].join('\n');
    navigator.clipboard.writeText(letter).then(() => {
      alert('Carta de autorización CC BY-NC-SA 4.0 copiada al portapapeles.');
    }).catch(() => {
      prompt('Copia la carta de autorización:', letter);
    });
  };

  window.edToggleProjectCheck = (key, checked) => {
    state.projectChecks[key] = checked;
    saveState();
  };

  window.edMoveOrder = (idx, delta) => {
    const ord = state.cierre.order;
    const target = idx + delta;
    if (target < 0 || target >= ord.length) return;
    const tmp = ord[idx];
    ord[idx] = ord[target];
    ord[target] = tmp;
    saveState();
    renderCierreEditorial();
  };

  window.edApplyOrderPreset = (preset) => {
    if (NARRATIVE_ARCS[preset]) {
      state.cierre.order = getOrderByArc(preset);
      state.cierre.activeArc = preset;
    } else if (preset === 'drive') {
      state.cierre.order = INITIAL_ARTICLES.map(a => a.id);
      state.cierre.activeArc = 'drive';
    } else if (preset === 'autor') {
      state.cierre.order = [...state.articles]
        .sort((a, b) => a.autor.localeCompare(b.autor, 'es'))
        .map(a => a.id);
      state.cierre.activeArc = 'autor';
    } else if (preset === 'consolidado' && Array.isArray(state.cierre.consolidatedOrder)) {
      state.cierre.order = [...state.cierre.consolidatedOrder];
      state.cierre.activeArc = 'consolidado';
    }
    saveState();
    renderCierreEditorial();
  };

  window.edConsolidateOrder = () => {
    const note = prompt('Nota breve para este orden consolidado (ej. Acuerdo reunión Comité Editorial):', state.cierre.consolidatedNote || '');
    if (note === null) return;
    state.cierre.consolidatedOrder = [...state.cierre.order];
    state.cierre.consolidatedAt = new Date().toLocaleString('es-CL', { dateStyle: 'short', timeStyle: 'short' });
    state.cierre.consolidatedNote = note.trim();
    saveState();
    renderCierreEditorial();
    alert('🔒 Orden consolidado guardado. Ahora puedes restaurarlo en cualquier momento desde el selector de presets.');
  };

  window.edSaveBio = (artId, val) => {
    if (!state.cierre.bios) state.cierre.bios = {};
    state.cierre.bios[artId] = val.trim();
    saveState();
  };

  window.edSaveBridge = (mod, val) => {
    if (!state.cierre.bridges) state.cierre.bridges = {};
    state.cierre.bridges[mod] = val.trim();
    saveState();
  };

  window.edAddGlossary = (e) => {
    e.preventDefault();
    const term = (document.getElementById('edGlTerm')?.value || '').trim();
    const def = (document.getElementById('edGlDef')?.value || '').trim();
    if (!term || !def) return;
    state.cierre.glossary.push({ id: 'gl-' + Date.now(), term, def });
    saveState();
    renderCierreEditorial();
  };

  window.edDeleteGlossary = (id) => {
    state.cierre.glossary = (state.cierre.glossary || []).filter(g => g.id !== id);
    saveState();
    renderCierreEditorial();
  };

  window.edSaveColofon = (field, val) => {
    if (!state.cierre.colofon) state.cierre.colofon = {};
    state.cierre.colofon[field] = val.trim();
    saveState();
  };

  window.edToggleAlquimiaCheck = (key, checked) => {
    if (!state.cierre.alquimiaChecks) state.cierre.alquimiaChecks = {};
    state.cierre.alquimiaChecks[key] = checked;
    saveState();
    renderCierreEditorial();
  };

  window.edCopySkeleton = () => {
    const ordered = state.cierre.order.map(id => state.articles.find(a => a.id === id)).filter(Boolean);
    const lines = [
      '# ESQUELETO DEL LIBRO — CHILE EN LLAMAS',
      '',
      ...ordered.map((a, i) => `${i + 1}. **${a.titulo}** — *${a.autor}* (${a.modulo})`)
    ];
    navigator.clipboard.writeText(lines.join('\n')).then(() => alert('Índice ordenado copiado al portapapeles.'));
  };

  window.edCopyColofon = () => {
    const col = state.cierre.colofon || {};
    const autores = state.cierre.order
      .map(id => state.articles.find(a => a.id === id))
      .filter(Boolean)
      .map(a => a.autor)
      .join(', ');
    const text = [
      `${col.titulo || ''}: ${col.subtitulo || ''}`,
      `Iniciativa: ${col.iniciativa || ''}`,
      `Coordinación General: ${col.coordinacion || ''}`,
      `Comité Editorial: ${col.comite || ''}`,
      `Autorías: ${autores}`,
      `Organizaciones Aliadas: ${col.aliadas || ''}`,
      `Financiamiento: ${col.apoyo || ''}`,
      `ISBN: ${col.isbn || ''}`,
      `Licencia: ${col.licencia || ''}`
    ].join('\n');
    navigator.clipboard.writeText(text).then(() => alert('Ficha maestra de Colofón copiada al portapapeles.'));
  };

  window.edSaveGiraFormUrl = (val) => {
    if (!state.cierre) state.cierre = createDefaultCierre();
    state.cierre.giraFormUrl = val.trim();
    saveState();
  };

  window.edCopyGiraInvite = () => {
    const formUrl = (state.cierre && state.cierre.giraFormUrl) || 'https://danisantanderurrutia-coder.github.io/Superar-el-Modelo-Forestal/incendios.html#gira-encuentros';
    const msg = [
      `🔥 INVITACIÓN — PRESENTACIÓN DEL LIBRO COLECTIVO «CHILE EN LLAMAS»`,
      `Relatos, evidencias y acciones comunitarias frente al modelo de monocultivos forestales.`,
      ``,
      `📍 Próximos encuentros territoriales: Concepción (UdeC), Talcahuano y Valparaíso/Limache.`,
      `📚 22 capítulos de comunidades, ciencia independiente y organizaciones aliadas.`,
      `🔗 Inscripción gratuita y ficha del libro: ${formUrl}`
    ].join('\n');
    navigator.clipboard.writeText(msg).then(() => alert('Texto de convocatoria copiado al portapapeles.'));
  };

  window.edCopyPonenciaKit = () => {
    const kit = [
      `KIT DE PONENCIA — LIBRO COLECTIVO «CHILE EN LLAMAS» (20–30 MIN)`,
      `1. Apertura (3 min): Qué es la Red por la Superación del Modelo Forestal y por qué este libro.`,
      `2. Ciencia y Combustible Continuo (6 min): Monocultivos, carbono negro, dioxinas, hidrofobicidad y crisis hídrica.`,
      `3. Ecología Política (6 min): D.L. 701, concentración de la tierra, interfaz urbano-forestal y especulación.`,
      `4. Voces y Solastalgia (6 min): Lectura de fragmento testimonial real y salud mental comunitaria.`,
      `5. Transiciones y Acción (5 min): 1.000 Metros de Vida, bosque nativo, Derechos de la Naturaleza y humedales.`,
      `6. Cierre (3 min): Proyectar QR único (https://danisantanderurrutia-coder.github.io/Superar-el-Modelo-Forestal/incendios.html#libro-chile-en-llamas), lista de asistencia y debate.`,
      ``,
      `PREGUNTAS DETONANTES:`,
      `- ¿A cuántos metros están las plantaciones de nuestras casas, escuelas o APR?`,
      `- ¿Qué ha pasado con el agua de nuestra cuenca en los últimos 15 años?`,
      `- ¿Qué debería existir en los 1.000 metros alrededor de nuestro pueblo en lugar de monocultivo?`,
      `- ¿Qué acción concreta podemos acordar hoy usando este libro como respaldo?`
    ].join('\n');
    navigator.clipboard.writeText(kit).then(() => alert('Kit de Ponencia completo copiado al portapapeles.'));
  };

  window.edUpdateRubric = (artId, key, val, max) => {
    const art = getArticle(artId);
    art.rubric[key] = Math.max(0, Math.min(max, isNaN(val) ? 0 : val));
    saveState();
    renderArticlesWorkspace();
  };

  // Publicar o despublicar borrador REAL en el blog (solo si tiene texto literal cargado)
  function syncPublishedDraftToBlog(art) {
    const postId = `libro-${art.id}`;
    let posts = [];
    try { posts = JSON.parse(localStorage.getItem('rf_blog_posts') || '[]'); } catch (e) { posts = []; }
    if (!Array.isArray(posts)) posts = [];

    const idx = posts.findIndex(p => p.id === postId);
    const activeVer = getActiveVersion(art);

    if (art.publishedAsDraft && activeVer && activeVer.text) {
      const htmlContent = activeVer.text.split(/\n\s*\n/).map(p => `<p>${escapeHtml(p.trim())}</p>`).join('');
      const postObj = {
        id: postId,
        cat: 'Borradores',
        isDraft: true,
        titulo: `[${activeVer.label.toUpperCase()} · LIBRO] ${art.titulo}`,
        fecha: `${activeVer.label} · ${activeVer.date}`,
        autor: art.autor,
        territorio: art.modulo,
        img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
        resumen: `Texto literal en revisión (${activeVer.label}) del libro colectivo «Chile en Llamas».`,
        contenido: htmlContent,
        comentarios: idx >= 0 ? (posts[idx].comentarios || []) : []
      };
      if (idx >= 0) posts[idx] = postObj;
      else posts.unshift(postObj);
      localStorage.setItem('rf_blog_posts', JSON.stringify(posts));
    } else if (idx >= 0) {
      posts.splice(idx, 1);
      localStorage.setItem('rf_blog_posts', JSON.stringify(posts));
    }
  }

  window.edTogglePublish = (artId, checked) => {
    const art = getArticle(artId);
    const activeVer = getActiveVersion(art);
    if (checked && (!activeVer || !activeVer.text)) {
      alert('Primero debes cargar el texto literal real (Borrador 1 o Borrador 2) para poder publicarlo en la web.');
      renderArticlesWorkspace();
      return;
    }
    art.publishedAsDraft = checked;
    saveState();
    syncPublishedDraftToBlog(art);
    renderEditorialRoot();
  };

  window.edHighlightSelection = (artId) => {
    const sel = window.getSelection();
    const quote = sel ? sel.toString().trim() : '';
    if (!quote) {
      alert('Selecciona primero un fragmento del texto literal con el mouse para destacarlo.');
      return;
    }
    const note = prompt('Nota opcional para este destacado:', '') || '';
    const art = getArticle(artId);
    const v = getActiveVersion(art);
    art.highlights.unshift({
      id: 'hl-' + Date.now(),
      versionLabel: v ? v.label : 'Sin versión',
      quote,
      note: note.trim(),
      date: new Date().toLocaleDateString('es-CL')
    });
    saveState();
    renderArticlesWorkspace();
  };

  window.edDeleteHighlight = (artId, hlId) => {
    const art = getArticle(artId);
    art.highlights = art.highlights.filter(h => h.id !== hlId);
    saveState();
    renderArticlesWorkspace();
  };

  window.edAddComment = (e, artId) => {
    e.preventDefault();
    const autor = (document.getElementById('edCommAuthor')?.value || 'Evaluador').trim();
    const texto = (document.getElementById('edCommText')?.value || '').trim();
    if (!texto) return;
    const art = getArticle(artId);
    const v = getActiveVersion(art);
    art.myComments.push({
      id: 'cm-' + Date.now(),
      autor,
      versionLabel: v ? v.label : 'Revisión',
      texto,
      date: new Date().toLocaleDateString('es-CL')
    });
    saveState();
    renderArticlesWorkspace();
  };

  window.edDeleteComment = (artId, cmId) => {
    const art = getArticle(artId);
    art.myComments = art.myComments.filter(c => c.id !== cmId);
    saveState();
    renderArticlesWorkspace();
  };

  window.edExportReport = (artId) => {
    const art = getArticle(artId);
    const v = getActiveVersion(art);
    const lines = [
      `# Dictamen Editorial — #${art.num} ${art.titulo}`,
      `- **Autoría:** ${art.autor}`,
      `- **Módulo:** ${art.modulo}`,
      `- **Estado:** ${art.estado} | **Versión:** ${v ? v.label : 'Sin cargar'} | **Puntaje PAUTA:** ${getRubricTotal(art)}/100`,
      `- **Drive:** ${art.driveUrl}`,
      '',
      '## Comentarios',
      ...art.comentariosDrive.map(c => `- **${c.autor} (Drive):** ${c.texto}`),
      ...art.myComments.map(c => `- **${c.autor} (${c.versionLabel}):** ${c.texto}`),
      '',
      '## Destacados',
      ...art.highlights.map(h => `- (${h.versionLabel}) «${h.quote}» ${h.note ? '→ ' + h.note : ''}`)
    ];
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      alert('Dictamen copiado en Markdown al portapapeles.');
    }).catch(() => {
      prompt('Copia el dictamen:', lines.join('\n'));
    });
  };

  // Controles TTS
  window.edTtsToggle = () => {
    if (!tts.paragraphs.length) {
      alert('Carga primero el texto literal del artículo para escucharlo.');
      return;
    }
    if (!tts.playing) {
      speakParagraph(tts.currentIdx || 0);
    } else if (tts.paused) {
      tts.paused = false;
      window.speechSynthesis.resume();
      updateTtsUI();
    } else {
      tts.paused = true;
      window.speechSynthesis.pause();
      updateTtsUI();
    }
  };
  window.edTtsStop = stopTts;
  window.edTtsPrev = () => speakParagraph(tts.currentIdx - 1);
  window.edTtsNext = () => speakParagraph(tts.currentIdx + 1);
  window.edTtsSpeakFrom = (idx) => speakParagraph(idx);
  window.edTtsSetRate = (r) => { tts.rate = r; if (tts.playing && !tts.paused) speakParagraph(tts.currentIdx); };
  window.edTtsSetVoice = (uri) => { tts.voiceURI = uri; if (tts.playing && !tts.paused) speakParagraph(tts.currentIdx); };

  // Precarga automática de los textos literales reales (Borrador 1) desde data/libro-borradores-v1.json
  async function preloadRealDraftsFromJson() {
    try {
      const resp = await fetch('../data/libro-borradores-v1.json?v=20261229');
      if (!resp.ok) return;
      const map = await resp.json();
      let changed = false;
      state.articles.forEach(art => {
        const rawText = map[art.id];
        if (rawText && rawText.trim().length > 0 && (!art.versions || art.versions.length === 0)) {
          art.versions = [{
            num: 1,
            label: 'Borrador 1',
            note: 'Texto literal extraído directamente de Google Drive (carpeta ARTÍCULOS)',
            date: 'Drive (v1)',
            text: rawText.trim()
          }];
          art.activeVersionNum = 1;
          changed = true;
        }
      });
      if (changed) {
        saveState();
        renderEditorialRoot();
      }
    } catch (e) {
      console.warn('No se pudo precargar data/libro-borradores-v1.json:', e);
    }
  }

  // Inicializar al cargar el DOM
  document.addEventListener('DOMContentLoaded', () => {
    renderEditorialRoot();
    preloadRealDraftsFromJson();
  });
})();
