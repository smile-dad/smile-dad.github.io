const viewer = document.querySelector('.viewer');
const photo = viewer.querySelector('img');
const caption = viewer.querySelector('p');

document.querySelectorAll('.rack button').forEach((button) => {
  button.addEventListener('click', () => {
    photo.src = button.dataset.full;
    photo.alt = button.querySelector('img').alt;
    caption.textContent = button.querySelector('strong').textContent;
    viewer.showModal();
  });
});

viewer.addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => photo.removeAttribute('src'));
