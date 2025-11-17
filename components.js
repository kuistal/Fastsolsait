// Загрузить шапку и подвал на все страницы
function loadComponents() {
  // Загрузка хэдера
  const headerElement = document.querySelector('header');
  if (headerElement) {
    fetch('header.html')
      .then(response => {
        if (!response.ok) throw new Error('Header not found');
        return response.text();
      })
      .then(data => {
        headerElement.innerHTML = data;
        setupHeaderHandlers();
      })
      .catch(err => console.error('Ошибка загрузки header:', err));
  }

  // Загрузка подвала
  const footerElement = document.querySelector('footer');
  if (footerElement) {
    fetch('footer.html')
      .then(response => {
        if (!response.ok) throw new Error('Footer not found');
        return response.text();
      })
      .then(data => {
        footerElement.innerHTML = data;
      })
      .catch(err => console.error('Ошибка загрузки footer:', err));
  }
}

// Загружаем компоненты сразу когда DOM готов
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadComponents);
} else {
  loadComponents();
}

// Обработчики для навигации в хэдере
function setupHeaderHandlers() {
  // Небольшая задержка для уверенности, что DOM обновлен
  setTimeout(function() {
    const navLinks = document.querySelectorAll('header .nav-link');
    navLinks.forEach(link => {
      // Если это якорь на текущей странице
      if (link.getAttribute('href').startsWith('#')) {
        link.addEventListener('click', function(e) {
          e.preventDefault();
          const targetId = this.getAttribute('href').substring(1);
          const target = document.getElementById(targetId);
          if (target) {
            target.scrollIntoView({behavior: 'smooth'});
          }
        });
      }
    });

    // Обработчик для кнопки "Попробуйте бесплатно"
    const ctaButton = document.querySelector('header .btn-primary');
    if (ctaButton && !ctaButton.hasAttribute('data-handler-set')) {
      ctaButton.setAttribute('data-handler-set', 'true');
      ctaButton.addEventListener('click', function(e) {
        e.preventDefault();
        const ctaSection = document.getElementById('cta');
        if (ctaSection) {
          ctaSection.scrollIntoView({behavior: 'smooth'});
        }
      });
    }
  }, 50);
}

