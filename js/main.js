const buttonRef = document.querySelector("button");

// Добавляємо слухача подій на кнопку
buttonRef.addEventListener("click", () => {
  // IntersectionObserver
  const photoObserver = new IntersectionObserver((entries, observer) => {
    // Перебираємо entries
    entries.forEach(photo => {
      if (photo.isIntersecting) {
        // Вставляємо покликання на зображення з data-атрибуту
        photo.target.src = photo.target.dataset.src;
        // Скасовуємо спостереження за зображенням
        observer.unobserve(photo.target);
        // Стилі
        photo.target.style.transform = `translateX(${0})`;
        photo.target.style.opacity = `1`;
      }
    });
  });
  // Достуковуємося до всіх зображень і передаємо їх IntersectionObserver 
  document.querySelectorAll("img").forEach(images => photoObserver.observe(images));
});

// У майбутньому код можна буде оптимізувати та пришвидшити процес виконання