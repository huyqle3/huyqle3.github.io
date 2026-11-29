document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-static-youtube]');
  if (!link || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }

  event.preventDefault();
  event.stopImmediatePropagation();

  const thumbnail = link.querySelector('img');
  const width = Number(thumbnail?.getAttribute('width')) || 16;
  const height = Number(thumbnail?.getAttribute('height')) || 9;
  const player = document.createElement('iframe');
  player.title = link.textContent.trim() || 'YouTube video';
  player.src = 'https://www.youtube-nocookie.com/embed/' +
    encodeURIComponent(link.dataset.staticYoutube) + '?autoplay=1';
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.allowFullscreen = true;
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  player.style.display = 'block';
  player.style.width = '100%';
  player.style.aspectRatio = width + ' / ' + height;
  player.style.border = '0';
  link.replaceWith(player);
  player.focus();
}, true);
