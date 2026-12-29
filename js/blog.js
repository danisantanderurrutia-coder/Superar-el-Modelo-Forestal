/* ==========================================================================
   BLOG Y NOTICIAS - ARTÍCULOS, BORRADORES Y CAJA DE COMENTARIOS
   ========================================================================== */

const initialBlogPosts = [
  {
    id: 'post-libro-prelanzamiento',
    cat: 'Campañas',
    isDraft: false,
    titulo: 'Prelanzamiento del Libro Colectivo «Chile en Llamas»: 22 capítulos y encuentros en UdeC y Talcahuano',
    fecha: 'Noviembre, 2026',
    autor: 'Comité Editorial ReSuMoF (D. Santander, S. Ceballos, R. Rivera, Y. Figueroa)',
    territorio: 'Concepción (UdeC) / Talcahuano / Centro-Sur',
    img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    resumen: 'Presentamos la arquitectura de 6 módulos y 22 capítulos del libro colectivo de la Red contra los megaincendios agravados por monocultivos forestales, rumbo a sus dos hitos de presentación en el Biobío.',
    contenido: `
      <p>La <strong>Red por la Superación del Modelo Forestal</strong> inicia la fase de prelanzamiento de su libro colectivo <strong>«Chile en Llamas: Relatos, evidencias y acciones frente al modelo forestal»</strong>, una obra concebida como herramienta política, de educación ambiental popular y de articulación territorial para las comunidades del centro-sur de Chile.</p>
      <p>El libro reúne <strong>22 contribuciones</strong> organizadas en <strong>6 módulos temáticos</strong>: Dinámicas ecológicas; Relatos; Vulnerabilidad y ruralidad; Ecología política; Transiciones y restauración; y Conexión internacional.</p>
      <h4 style="color:var(--bosque-profundo);margin:18px 0 8px;">📍 Dos Encuentros de Presentación Pública en la Región del Biobío</h4>
      <p>El lanzamiento del libro contempla dos encuentros presenciales en el Gran Concepción: <strong>Universidad de Concepción (UdeC)</strong> y <strong>Talcahuano</strong>.</p>
      <p>A medida que las y los autores autoricen la difusión de sus textos en edición, los borradores reales se publicarán íntegramente en esta plataforma.</p>
    `,
    comentarios: []
  },
  {
    id: 'post-1',
    cat: 'Borradores',
    isDraft: true,
    titulo: '[BORRADOR] Rechazo ciudadano a nueva ampliación industrial en el Biobío',
    fecha: 'Borrador en edición',
    autor: 'Mesa Coordinadora de la Red',
    territorio: 'Golfo de Arauco / Concepción',
    img: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80',
    resumen: 'Borrador de declaración territorial sobre proyectos de ampliación industrial en el Golfo de Arauco.',
    contenido: `
      <p><strong>BORRADOR DE TRABAJO</strong> — Espacio reservado para la versión definitiva del comunicado oficial de la Red sobre proyectos industriales en el Golfo de Arauco.</p>
    `,
    comentarios: []
  },
  {
    id: 'post-2',
    cat: 'Borradores',
    isDraft: true,
    titulo: '[BORRADOR] Catastro: Agua en camiones aljibe y comunas forestales',
    fecha: 'Borrador en edición',
    autor: 'Equipo Técnico & SIG de la Red',
    territorio: 'Regiones de Maule a La Araucanía',
    img: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    resumen: 'Borrador de nota técnica sobre gasto público en camiones aljibe y superficie forestal comunal.',
    contenido: `
      <p><strong>BORRADOR DE TRABAJO</strong> — Espacio reservado para cargar los datos verificados y el texto definitivo del catastro hídrico.</p>
    `,
    comentarios: []
  },
  {
    id: 'post-3',
    cat: 'Borradores',
    isDraft: true,
    titulo: '[BORRADOR] Campaña "1.000 Metros de Vida": Cortafuegos obligatorios',
    fecha: 'Borrador en edición',
    autor: 'Comité de Prevención Territorial',
    territorio: 'Santa Juana / Purén / Tomé',
    img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    resumen: 'Borrador de campaña ciudadana por franjas de amortiguación libres de monocultivos alrededor de áreas pobladas.',
    contenido: `
      <p><strong>BORRADOR DE TRABAJO</strong> — Espacio reservado para el texto final y convocatoria de la campaña ciudadana "1.000 Metros de Vida".</p>
    `,
    comentarios: []
  },
  {
    id: 'post-4',
    cat: 'Borradores',
    isDraft: true,
    titulo: '[BORRADOR] Protocolo Vecinal: Auditoría de fajas cortafuego',
    fecha: 'Borrador en edición',
    autor: 'Comisión de Emergencia & Defensa Civil',
    territorio: 'Secano Interior y Cordillera de la Costa',
    img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    resumen: 'Borrador de guía vecinal para medir y denunciar falta de fajas preventivas en predios colindantes.',
    contenido: `
      <p><strong>BORRADOR DE TRABAJO</strong> — Espacio reservado para la versión final del protocolo vecinal de auditoría de cortafuegos.</p>
    `,
    comentarios: []
  },
  {
    id: 'post-5',
    cat: 'Borradores',
    isDraft: true,
    titulo: '[BORRADOR] Estudio de Humedad: Bosque Nativo vs Eucaliptal',
    fecha: 'Borrador en edición',
    autor: 'Grupo de Ecología y Restauración Aplicada',
    territorio: 'Cordillera de la Costa (Maule y Biobío)',
    img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    resumen: 'Borrador de nota técnica sobre humedad de suelo bajo dosel nativo versus plantaciones exóticas.',
    contenido: `
      <p><strong>BORRADOR DE TRABAJO</strong> — Espacio reservado para publicar los resultados validados del monitoreo de humedad de suelo.</p>
    `,
    comentarios: []
  },
  {
    id: 'post-6',
    cat: 'Borradores',
    isDraft: true,
    titulo: '[BORRADOR] Minuta Política: Posición ante Ley de Fomento Forestal',
    fecha: 'Borrador en edición',
    autor: 'Equipo Jurídico & Político de la Red',
    territorio: 'Nivel Nacional / Congreso',
    img: 'https://images.unsplash.com/photo-1494825514961-674db1ac2700?auto=format&fit=crop&w=800&q=80',
    resumen: 'Borrador de minuta legislativa sobre subsidios forestales, restauración hidrológica y responsabilidad civil.',
    contenido: `
      <p><strong>BORRADOR DE TRABAJO</strong> — Espacio reservado para la minuta política definitiva consensuada por la Red.</p>
    `,
    comentarios: []
  }
];

// Gestión de artículos en memoria y localStorage (sincronizando nuevos artículos base)
function getBlogPosts() {
  const local = localStorage.getItem('rf_blog_posts');
  if (local) {
    try {
      let parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) {
        let changed = false;
        // Limpiar borradores sintetizados que no corresponden a textos literales
        const removedIds = ['post-libro-clima', 'post-libro-territorios'];
        const filtered = parsed.filter(p => !removedIds.includes(p.id));
        if (filtered.length !== parsed.length) {
          parsed = filtered;
          changed = true;
        }
        // Actualizar o incorporar artículos base
        for (let i = initialBlogPosts.length - 1; i >= 0; i--) {
          const basePost = initialBlogPosts[i];
          const existingIdx = parsed.findIndex(p => p.id === basePost.id);
          if (existingIdx === -1) {
            parsed.unshift(basePost);
            changed = true;
          } else if (basePost.id === 'post-libro-prelanzamiento' || /^post-[1-6]$/.test(basePost.id)) {
            parsed[existingIdx] = basePost;
            changed = true;
          }
        }
        parsed.forEach(p => {
          if (p.img && p.img.includes('1511497584788')) {
            p.img = 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80';
            changed = true;
          }
        });
        if (changed) saveBlogPosts(parsed);
        return parsed;
      }
    } catch (e) {
      console.error(e);
    }
  }
  return initialBlogPosts;
}

function saveBlogPosts(posts) {
  try {
    localStorage.setItem('rf_blog_posts', JSON.stringify(posts));
  } catch (e) {
    console.error(e);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const blogContainer = document.getElementById('blogPostsContainer');
  if (!blogContainer) return;

  let currentCategory = 'todos';
  let posts = getBlogPosts();

  function renderBlog(cat) {
    posts = getBlogPosts();
    let filtered = posts;

    if (cat === 'Borradores') {
      filtered = posts.filter(p => p.isDraft);
    } else if (cat !== 'todos') {
      filtered = posts.filter(p => p.cat === cat);
    }

    blogContainer.innerHTML = filtered.map(post => {
      const commentCount = post.comentarios ? post.comentarios.length : 0;
      return `
        <article class="post-card ${post.isDraft ? 'draft-post' : ''}" id="${post.id}">
          <div class="post-image-wrapper">
            <img src="${post.img}" alt="${post.titulo}" loading="lazy">
            <span class="post-category-tag">${post.cat}</span>
          </div>
          <div class="post-body">
            ${post.isDraft ? '<span class="post-draft-badge">📝 BORRADOR EN REVISIÓN</span>' : ''}
            <span class="post-date">📅 ${post.fecha} · 💬 ${commentCount} comentarios</span>
            <h3 style="font-size:1.22rem;line-height:1.25;margin:6px 0 10px;">${post.titulo}</h3>
            <p style="font-size:0.92rem;color:#565C58;margin-bottom:14px;">${post.resumen}</p>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;border-top:1px solid #EFECE4;padding-top:12px;">
              <span style="font-size:0.78rem;font-family:'IBM Plex Mono',monospace;color:#2F5946;">📍 ${post.territorio}</span>
              <button class="btn btn-outline-dark" style="padding:6px 12px;font-size:0.82rem;" onclick="openArticleModal('${post.id}')">
                Leer & Comentar →
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Filtrado de pestañas
  document.querySelectorAll('.blog-pill').forEach(pill => {
    pill.addEventListener('click', function() {
      document.querySelectorAll('.blog-pill').forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      currentCategory = this.dataset.cat;
      renderBlog(currentCategory);
    });
  });

  renderBlog('todos');

  // Deep-linking por hash (ej. blog.html#post-libro-clima o blog.html#borradores)
  function handleBlogHash() {
    const rawHash = (window.location.hash || '').replace(/^#/, '');
    if (!rawHash) return;
    if (rawHash.toLowerCase() === 'borradores') {
      const draftPill = document.querySelector('.blog-pill[data-cat="Borradores"]');
      if (draftPill) draftPill.click();
      return;
    }
    const allPosts = getBlogPosts();
    if (allPosts.some(p => p.id === rawHash)) {
      setTimeout(() => {
        if (typeof window.openArticleModal === 'function') {
          window.openArticleModal(rawHash);
        }
      }, 120);
    }
  }
  window.addEventListener('hashchange', handleBlogHash);
  setTimeout(handleBlogHash, 150);

  // MODAL DETALLADO DE LECTURA Y CAJA DE COMENTARIOS
  window.openArticleModal = function(postId) {
    posts = getBlogPosts();
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    let modal = document.getElementById('articleReaderModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'modal-overlay';
      modal.id = 'articleReaderModal';
      modal.innerHTML = `
        <div class="modal-card" style="max-width:760px;max-height:90vh;overflow-y:auto;">
          <button class="modal-close-btn" id="closeArticleModalBtn" aria-label="Cerrar modal">×</button>
          <div id="articleModalInnerContent"></div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.querySelector('#closeArticleModalBtn').addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    const modalContent = document.getElementById('articleModalInnerContent');
    const commentCount = post.comentarios ? post.comentarios.length : 0;

    const commentsListHtml = (post.comentarios || []).map(c => `
      <div class="comment-card">
        <div class="comment-top">
          <div>
            <span class="comment-author">${c.autor}</span>
            <span class="comment-territory">📍 ${c.territorio}</span>
          </div>
          <span class="comment-time">${c.fecha}</span>
        </div>
        <p class="comment-text">${c.texto}</p>
      </div>
    `).join('');

    modalContent.innerHTML = `
      <div style="margin-bottom:14px;">
        <span class="mono-badge ${post.isDraft ? 'badge-amber' : ''}">${post.cat}</span>
        ${post.isDraft ? '<span class="post-draft-badge" style="margin-left:8px;">BORRADOR DE DISCUSIÓN</span>' : ''}
      </div>
      <h2 style="font-size:1.75rem;line-height:1.2;color:var(--bosque-profundo);margin-bottom:10px;">${post.titulo}</h2>
      <div style="font-family:'IBM Plex Mono',monospace;font-size:0.82rem;color:var(--gris-ceniza);margin-bottom:20px;border-bottom:1px solid #EFECE4;padding-bottom:12px;">
        ✍️ Por: <strong>${post.autor}</strong> · 📍 ${post.territorio} · 📅 ${post.fecha}
      </div>
      <div style="font-size:1rem;line-height:1.65;color:#2A2F2C;margin-bottom:30px;">
        ${post.contenido}
      </div>

      <!-- SECCIÓN INTERACTIVA DE COMENTARIOS -->
      <section class="comments-section" id="commentsSection">
        <div class="comments-header">
          <h4 style="font-size:1.25rem;color:var(--bosque-profundo);margin:0;">Comentarios & Testimonios</h4>
          <span class="comments-count-pill" id="currentCommentsCount">💬 ${commentCount} opiniones</span>
        </div>

        <div class="comments-list" id="modalCommentsList">
          ${commentsListHtml.length > 0 ? commentsListHtml : '<p style="font-size:0.9rem;color:#8D948F;font-style:italic;">Aún no hay comentarios en este artículo. ¡Sé el primero en compartir tu testimonio o aporte!</p>'}
        </div>

        <!-- FORMULARIO DE COMENTARIO -->
        <div class="add-comment-box">
          <h5>Dejar un comentario o aporte territorial</h5>
          <form id="articleCommentForm" data-post-id="${post.id}">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px;">
              <div class="form-group" style="margin-bottom:0;">
                <label style="font-size:0.8rem;color:#565C58;display:block;margin-bottom:4px;">Tu Nombre o Colectivo</label>
                <input type="text" id="commAuthor" required placeholder="Ej. Camila Morales" style="width:100%;padding:8px 12px;border:1px solid #DDD;border-radius:4px;">
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label style="font-size:0.8rem;color:#565C58;display:block;margin-bottom:4px;">Comuna o Territorio</label>
                <input type="text" id="commTerritory" required placeholder="Ej. Santa Juana, Biobío" style="width:100%;padding:8px 12px;border:1px solid #DDD;border-radius:4px;">
              </div>
            </div>
            <div class="form-group" style="margin-bottom:14px;">
              <label style="font-size:0.8rem;color:#565C58;display:block;margin-bottom:4px;">Comentario / Observación al borrador</label>
              <textarea id="commText" required placeholder="Escribe aquí tu aporte, propuesta de cambio o testimonio del territorio..." style="width:100%;min-height:80px;padding:8px 12px;border:1px solid #DDD;border-radius:4px;font-family:inherit;"></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="padding:8px 18px;font-size:0.88rem;">
              Publicar Comentario
            </button>
          </form>
        </div>
      </section>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Manejar envío del formulario de comentarios (SISTEMA DE MODERACIÓN PREVIA)
    const form = document.getElementById('articleCommentForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('commAuthor').value.trim();
      const territory = document.getElementById('commTerritory').value.trim();
      const text = document.getElementById('commText').value.trim();

      if (!author || !territory || !text) return;

      const pendingComment = {
        id: 'comm-' + Date.now(),
        postId: post.id,
        postTitle: post.titulo,
        autor: author,
        territorio: territory,
        fecha: new Date().toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' }),
        texto: text,
        status: 'pending',
        submittedAt: new Date().toISOString()
      };

      // Guardar en cola de moderación de comentarios pendientes
      let pendingList = [];
      try {
        pendingList = JSON.parse(localStorage.getItem('rf_pending_comments') || '[]');
      } catch (err) {
        pendingList = [];
      }
      pendingList.unshift(pendingComment);
      localStorage.setItem('rf_pending_comments', JSON.stringify(pendingList));

      // Limpiar formulario y mostrar aviso de moderación pendiente
      form.reset();

      // Mostrar banner de confirmación de moderación
      let noticeBox = document.getElementById('commentPendingNotice');
      if (!noticeBox) {
        noticeBox = document.createElement('div');
        noticeBox.id = 'commentPendingNotice';
        form.parentNode.insertBefore(noticeBox, form.nextSibling);
      }
      noticeBox.innerHTML = `
        <div style="background:#FFF9EB;border:1px solid #EBD5A0;color:#785A14;padding:14px 18px;border-radius:6px;margin-top:16px;font-size:0.88rem;line-height:1.5;animation:fadeIn 0.3s ease;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <span style="font-size:1.2rem;">⏳</span>
            <strong style="color:#5C4309;">Comentario en espera de autorización</strong>
          </div>
          <p style="margin:0;">
            Gracias <strong>${author}</strong> (${territory}). Tu aporte ha ingresado a la cola de moderación para evitar spam y comentarios ofensivos. Será publicado en este artículo una vez autorizado por el equipo administrador (<a href="mailto:superacionmodeloforestal@gmail.com" style="color:#5C4309;font-weight:600;text-decoration:underline;">superacionmodeloforestal@gmail.com</a>).
          </p>
        </div>
      `;

      alert('¡Comentario enviado! Por seguridad comunitaria, está en espera de autorización del administrador antes de publicarse.');
    });
  };
});
