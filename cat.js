const cat = document.getElementById('cat')
const face = cat.querySelector('img')
let hits = 0
let wait

cat.addEventListener('click', () => {
  hits++
  document.getElementById('count').textContent = `you slipped him ${hits} time${hits === 1 ? '' : 's'}`
  face.src = 'img/fur_slip.png'
  cat.classList.remove('slip')
  void cat.offsetWidth
  cat.classList.add('slip')
  clearTimeout(wait)
  wait = setTimeout(() => { face.src = 'img/fur_smug.png' }, 1200)
})
