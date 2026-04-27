/* ============================================================================
   SCRIPT.JS - FUNCIONES JAVASCRIPT INTERACTIVAS
   ============================================================================
   Propósito: Demostrar manipulación del DOM y manejo de eventos en JavaScript
   vanilla (sin frameworks como React, Vue o jQuery).
   
   ÍNDICE DE FUNCIONES:
   1. Mensaje de Bienvenida (showWelcomeDialog)
   2. Toggle de Panel (togglePanelVisibility)
   3. Cambiar Texto de Párrafo (toggleParagraphText)
   4. Video Play/Pause con Botón Overlay (toggleVideoPlayback)
   5. Menú de Navegación Móvil (toggleMobileNav)
   6. Carrusel de Imágenes (carouselNavigation)
   
   CONCEPTOS CLAVE EXPLICADOS:
   - DOM (Document Object Model): árbol de objetos que representa el HTML.
   - Event Listeners: funciones que esperan y responden a interacciones del usuario.
   - querySelector: método para obtener elementos del DOM usando selectores CSS.
   - classList: API para manipular clases CSS de un elemento.
   - textContent: propiedad para leer/modificar el texto de un elemento.
   ============================================================================ */


// ============================================================================
// EJECUCIÓN AL CARGAR EL DOM
// ============================================================================
/*
 * DOMContentLoaded es un evento que se dispara cuando el HTML ha sido
 * completamente parseado y cargado, SIN esperar a que carguen imágenes,
 * videos u otros recursos externos.
 * 
 * Esto garantiza que el JavaScript no intente acceder a elementos del DOM
 * que aún no existen, evitando errores de "null reference".
 * 
 * Alternativa moderna: colocar <script> al final del <body> (como hicimos
 * en el HTML), lo que logra el mismo efecto sin necesidad de este evento.
 * Usamos ambas técnicas como doble protección.
 * ============================================================================ */
document.addEventListener('DOMContentLoaded', function() {

  // ==========================================================================
  // 1. MENSAJE DE BIENVENIDA AL ENTRAR A LA PÁGINA
  // ==========================================================================
  /*
   * FUNCIONALIDAD: Mostrar un diálogo modal automáticamente cuando el usuario
   * entra a la página por primera vez.
   * 
   * ELEMENTO UTILIZADO: <dialog> nativo de HTML5.
   * - showModal(): abre el diálogo como modal (bloquea interacción con el fondo)
   * - close(): cierra el diálogo
   * 
   * VENTAJA DE <dialog>:
   * No requiere librerías ni hacks de z-index. El navegador maneja automáticamente:
   * - El foco del teclado se queda dentro del modal.
   * - Al cerrar, el foco vuelve al elemento que lo abrió.
   * - Escaneadores de pantalla anuncian correctamente el diálogo.
   * ========================================================================== */
  function showWelcomeDialog() {
    const dialog = document.getElementById('welcomeDialog');
    const closeBtn = document.getElementById('closeDialogBtn');
    
    // Verificamos que ambos elementos existan para evitar errores
    if (dialog && closeBtn) {
      // Mostramos el modal automáticamente al cargar la página
      dialog.showModal();
      
      // Evento para cerrar el diálogo al hacer clic en el botón
      closeBtn.addEventListener('click', function() {
        dialog.close();
      });
      
      /* 
       * También cerramos si el usuario hace clic fuera del diálogo (en el backdrop).
       * event.target === dialog detecta que el clic fue en el fondo oscuro,
       * no dentro del contenido del diálogo.
       */
      dialog.addEventListener('click', function(event) {
        if (event.target === dialog) {
          dialog.close();
        }
      });
    }
  }
  
  // Ejecutamos la función de bienvenida inmediatamente
  showWelcomeDialog();


  // ==========================================================================
  // 2. BOTÓN QUE OCULTA Y MUESTRA CONTENIDO (TOGGLE)
  // ==========================================================================
  /*
   * FUNCIONALIDAD: Alternar la visibilidad de un elemento al hacer clic
   * en un botón.
   * 
   * TÉCNICA: classList.toggle('hidden')
   * - Si el elemento tiene la clase 'hidden', la quita (muestra el elemento).
   * - Si NO la tiene, la añade (oculta el elemento).
   * 
   * CSS ASOCIADO:
   * .hidden { max-height: 0; opacity: 0; padding: 0; }
   * Esto permite una animación suave de altura y opacidad, en lugar de
   * display:none que es instantáneo y no animable.
   * ========================================================================== */
  function setupTogglePanel() {
    const toggleBtn = document.getElementById('toggleBtn');
    const togglePanel = document.getElementById('togglePanel');
    
    if (toggleBtn && togglePanel) {
      /* 
       * Añadimos un "escuchador de eventos" (event listener) al botón.
       * 'click' es el tipo de evento. Cuando el usuario clica, ejecutamos
       * la función proporcionada.
       */
      toggleBtn.addEventListener('click', function() {
        /* 
         * classList.toggle('hidden'):
         * Es el método moderno y más limpio para alternar una clase.
         * Reemplaza al antiguo patrón de verificar className con indexOf.
         */
        togglePanel.classList.toggle('hidden');
        
        /* 
         * OPCIONAL: cambiar el texto del botón según el estado.
         * contains('hidden') verifica si la clase está presente.
         */
        if (togglePanel.classList.contains('hidden')) {
          toggleBtn.textContent = 'Mostrar Info';
        } else {
          toggleBtn.textContent = 'Ocultar Info';
        }
      });
    }
  }
  
  setupTogglePanel();


  // ==========================================================================
  // 3. BOTÓN QUE CAMBIA EL CONTENIDO DE UN PÁRRAFO
  // ==========================================================================
  /*
   * FUNCIONALIDAD: Modificar el texto de un párrafo al hacer clic en un botón.
   * 
   * TÉCNICA: element.textContent = "nuevo texto"
   * - textContent: propiedad que lee o escribe el texto dentro de un elemento.
   * - Diferencia con innerHTML: textContent ignora etiquetas HTML (más seguro).
   * - Diferencia con innerText: textContent incluye texto oculto; innerText no.
   * 
   * PERSISTENCIA DE ESTADO:
   * Usamos una variable booleana (textoOriginal) para saber en qué estado
   * estamos y alternar entre los dos textos.
   * ========================================================================== */
  function setupTextChanger() {
    const changeBtn = document.getElementById('changeTextBtn');
    const aboutText = document.getElementById('aboutText');
    
    if (changeBtn && aboutText) {
      // Guardamos el texto original para poder volver a él
      const textoOriginal = aboutText.textContent;
      
      // Texto alternativo que mostraremos
      const textoAlternativo = '¡El DOM ha sido manipulado exitosamente! Este texto demuestra que JavaScript puede acceder a cualquier elemento de la página mediante su ID, modificar su contenido, estilos y atributos en tiempo real sin necesidad de recargar la página. El método textContent es la forma más segura de cambiar texto porque previene inyección de código HTML malicioso.';
      
      // Variable de estado: true = mostrando original, false = mostrando alternativo
      let mostrandoOriginal = true;
      
      changeBtn.addEventListener('click', function() {
        if (mostrandoOriginal) {
          // Cambiamos al texto alternativo
          aboutText.textContent = textoAlternativo;
          aboutText.style.color = '#7c3aed';  // Cambiamos el color a púrpura
          aboutText.style.fontWeight = '500';
          changeBtn.textContent = 'Restaurar Texto Original';
        } else {
          // Restauramos el texto original
          aboutText.textContent = textoOriginal;
          aboutText.style.color = '';         // Vaciamos para que vuelva al CSS
          aboutText.style.fontWeight = '';
          changeBtn.textContent = 'Cambiar Contenido del Párrafo';
        }
        
        // Invertimos el estado para la próxima vez
        mostrandoOriginal = !mostrandoOriginal;
      });
    }
  }
  
  setupTextChanger();


  // ==========================================================================
  // 4. BOTÓN SOBRE VIDEO: PLAY/PAUSE + VISIBILIDAD DEL BOTÓN
  // ==========================================================================
  /*
   * FUNCIONALIDAD: Un botón overlay sobre el video que:
   * - Al hacer clic: reproduce el video y el botón DESAPARECE (opacity 0).
   * - Al hacer clic en el video (cuando está reproduciendo): pausa y el botón
   *   VUELVE A APARECER.
   * 
   * API DE VIDEO DE HTML5 UTILIZADA:
   * - video.play(): inicia la reproducción.
   * - video.pause(): detiene la reproducción.
   * - video.paused (propiedad booleana): true si el video está pausado.
   * 
   * CSS ASOCIADO:
   * .video-play-btn.playing { opacity: 0; pointer-events: none; }
   * pointer-events: none es crucial: hace que el botón invisible no interfiera
   * con clics en el video que está debajo.
   * ========================================================================== */
  function setupVideoControls() {
    const video = document.getElementById('demoVideo');
    const playBtn = document.getElementById('videoPlayBtn');
    
    if (video && playBtn) {
      
      /* --- Evento 1: Clic en el botón de play overlay --- */
      playBtn.addEventListener('click', function() {
        /* 
         * video.paused es una propiedad de solo lectura.
         * Es true si el video está pausado o no ha empezado.
         */
        if (video.paused) {
          // Iniciamos reproducción
          video.play();
          /* 
           * Añadimos la clase 'playing' que en CSS establece:
           * opacity: 0; pointer-events: none;
           * El botón se vuelve invisible y deja de capturar eventos del ratón,
           * permitiendo que el clic "pase" al video debajo.
           */
          playBtn.classList.add('playing');
        }
      });
      
      /* --- Evento 2: Clic directamente en el video (para pausar) --- */
      video.addEventListener('click', function() {
        if (!video.paused) {
          // Pausamos el video
          video.pause();
          /* 
           * Removemos la clase 'playing', haciendo visible el botón nuevamente.
           * En CSS, sin la clase .playing, opacity vuelve a 1 y
           * pointer-events vuelve a auto.
           */
          playBtn.classList.remove('playing');
        }
      });
      
      /* 
       * Evento adicional: cuando el video termina (si no es loop),
       * mostramos el botón de nuevo. Nuestro video tiene loop, pero
       * esta función es útil como fallback.
       */
      video.addEventListener('ended', function() {
        playBtn.classList.remove('playing');
      });
    }
  }
  
  setupVideoControls();


  // ==========================================================================
  // 5. BOTÓN DE NAVEGACIÓN MÓVIL (HAMBURGUESA)
  // ==========================================================================
  /*
   * FUNCIONALIDAD: En pantallas pequeñas (móvil), el menú de navegación
   * está oculto. Al hacer clic en el botón hamburguesa, se muestra/oculta.
   * 
   * TÉCNICA: Alternar la clase 'active' en la lista de navegación.
   * En CSS (media query móvil):
   * .nav-list { display: none; }
   * .nav-list.active { display: flex !important; }
   * ========================================================================== */
  function setupMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const navList = document.getElementById('navList');
    
    if (navToggle && navList) {
      navToggle.addEventListener('click', function() {
        /* 
         * classList.toggle('active') alterna la clase que controla
         * la visibilidad en CSS móvil. En desktop esta clase no tiene
         * efecto porque .nav-list ya tiene display: flex fuera del media query.
         */
        navList.classList.toggle('active');
        
        /* 
         * ARIA (Accesibilidad): actualizamos el atributo aria-label
         * para que lectores de pantalla anuncien el cambio de estado.
         */
        const isExpanded = navList.classList.contains('active');
        navToggle.setAttribute('aria-expanded', isExpanded);
        navToggle.setAttribute(
          'aria-label',
          isExpanded ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
        );
        
        /* 
         * Animación visual de la hamburguesa transformándose en X.
         * Añadimos una clase al toggle para que CSS anime las barras.
         */
        navToggle.classList.toggle('active');
      });
      
      /* 
       * Cerrar el menú al hacer clic en un enlace (mejor UX en móvil).
       * Seleccionamos todos los enlaces dentro de la nav-list.
       */
      const navLinks = navList.querySelectorAll('a');
      navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
          // Solo cerramos si estamos en vista móvil (menú colapsable)
          if (window.innerWidth <= 480) {
            navList.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
          }
        });
      });
    }
  }
  
  setupMobileNav();


  // ==========================================================================
  // 6. NAVEGACIÓN DEL CARRUSEL (Anterior / Siguiente)
  // ==========================================================================
  /*
   * FUNCIONALIDAD: Botones que desplazan el carrusel a la diapositiva
   * anterior o siguiente usando scroll nativo del navegador.
   * 
   * TÉCNICA: scrollBy()
   * - Desplaza el contenedor scrollable una cantidad de píxeles.
   * - behavior: 'smooth' activa la animación de scroll suave.
   * 
   * El carrusel usa CSS scroll-snap, así que al soltar el scroll,
   * el navegador "enciende" automáticamente a la diapositiva más cercana.
   * ========================================================================== */
  function setupCarousel() {
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    
    if (track && prevBtn && nextBtn) {
      /* 
       * Calculamos el ancho de cada diapositiva + gap.
       * En nuestro CSS: flex: 0 0 80%, gap: var(--space-md).
       * Pero es más fiable obtener el ancho real del primer slide.
       */
      const getSlideWidth = function() {
        const slide = track.querySelector('.carousel-slide');
        if (slide) {
          // getBoundingClientRect() devuelve las dimensiones reales en píxeles
          const style = window.getComputedStyle(track);
          const gap = parseFloat(style.gap) || 16;
          return slide.getBoundingClientRect().width + gap;
        }
        return 300; // fallback seguro
      };
      
      /* --- Botón ANTERIOR --- */
      prevBtn.addEventListener('click', function() {
        const slideWidth = getSlideWidth();
        track.scrollBy({
          left: -slideWidth,        /* Desplazamiento negativo = izquierda */
          behavior: 'smooth'        /* Animación suave nativa del navegador */
        });
      });
      
      /* --- Botón SIGUIENTE --- */
      nextBtn.addEventListener('click', function() {
        const slideWidth = getSlideWidth();
        track.scrollBy({
          left: slideWidth,         /* Desplazamiento positivo = derecha */
          behavior: 'smooth'
        });
      });
      
      /* 
       * Soporte para gestos táctiles (swipe).
       * El CSS scroll-snap ya maneja el swipe nativo en móviles,
       * pero estos eventos aseguran compatibilidad universal.
       */
      let touchStartX = 0;
      let touchEndX = 0;
      
      track.addEventListener('touchstart', function(event) {
        touchStartX = event.changedTouches[0].screenX;
      }, { passive: true });
      
      track.addEventListener('touchend', function(event) {
        touchEndX = event.changedTouches[0].screenX;
        handleSwipe();
      }, { passive: true });
      
      function handleSwipe() {
        const threshold = 50;     /* Píxeles mínimos para considerar un swipe */
        const slideWidth = getSlideWidth();
        
        if (touchStartX - touchEndX > threshold) {
          // Swipe izquierda → siguiente diapositiva
          track.scrollBy({ left: slideWidth, behavior: 'smooth' });
        }
        if (touchEndX - touchStartX > threshold) {
          // Swipe derecha → diapositiva anterior
          track.scrollBy({ left: -slideWidth, behavior: 'smooth' });
        }
      }
    }
  }
  
  setupCarousel();


  // ==========================================================================
  // CONSOLA: MENSAJE INFORMATIVO PARA DESARROLLADORES
  // ==========================================================================
  console.log('%c🎓 Landing Page Educativa', 'font-size: 20px; font-weight: bold; color: #2563eb;');
  console.log('%c4 funciones JavaScript activas:', 'font-size: 14px; color: #7c3aed;');
  console.log('  1. Dialog de bienvenida (HTMLDialogElement)');
  console.log('  2. Toggle de panel (classList.toggle)');
  console.log('  3. Cambio de texto (textContent + estado)');
  console.log('  4. Video play/pause (HTMLMediaElement API)');
  console.log('%c¡Buena suerte en tu examen!', 'font-size: 14px; color: #06b6d4; font-weight: bold;');

}); // Fin del DOMContentLoaded
