fetch('stats.json', { cache: 'no-store' })
  .then(res => {
    if (!res.ok) throw new Error('no stats')
    return res.json()
  })
  .then(data => {
    for (const cell of document.querySelectorAll('[data-key]')) {
      cell.textContent = data[cell.dataset.key].toLocaleString('en-US')
    }
    document.getElementById('stamp').textContent = 'Last checked ' + new Date(data.time).toLocaleString()
  })
  .catch(() => {})
