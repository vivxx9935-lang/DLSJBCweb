// Academics.js
// Populate each academics section with 5 random academic-related images.
document.addEventListener('DOMContentLoaded', () => {
  const imagePool = [
    '../images/acad.jpg',
    '../images/acad 2.jpg',
    '../images/acad 3.png',
    '../images/acad 4.png',
    '../images/teachers.jpg',
    '../images/meeting.jpg',
    '../images/tesda.jpg',
    '../images/enroll.jpg',
    '../images/highlight.jpg',
    '../images/leadership.jpg'
  ];

  function pickRandom(list, n) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, n);
  }

  const galleries = document.querySelectorAll('.academics-gallery');
  galleries.forEach(g => {
    const imgs = pickRandom(imagePool, 5);
    const thumbs = document.createElement('div');
    thumbs.className = 'academics-thumbs';
    imgs.forEach(src => {
      const wrap = document.createElement('div');
      wrap.className = 'academics-thumb';
      const img = document.createElement('img');
      img.src = src;
      // derive a friendly alt text from filename
      img.alt = src.split('/').pop().replace(/[-_\d\.]+/g, ' ').replace(/\.(jpg|png|jpeg)$/i, '').trim();
      img.loading = 'lazy';
      wrap.appendChild(img);
      thumbs.appendChild(wrap);
    });
    g.appendChild(thumbs);
  });
});
