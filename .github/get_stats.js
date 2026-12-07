const fs = require('fs')

async function get_stats() {
  const urls = [
    'https://games.roblox.com/v1/games?universeIds=10782060537',
    'https://games.roblox.com/v1/games/votes?universeIds=10782060537'
  ]
  const [info, votes] = await Promise.all(urls.map(async url => {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) })
    if (!res.ok) throw new Error('roblox http ' + res.status)
    return (await res.json()).data[0]
  }))
  if (info.isContentRestricted) throw new Error('game is hidden')
  fs.writeFileSync('stats.json', JSON.stringify({
    playing: info.playing,
    visits: info.visits,
    favorites: info.favoritedCount,
    likes: votes.upVotes,
    dislikes: votes.downVotes,
    time: Date.now()
  }))
}

get_stats().catch(err => console.log('stats skipped: ' + err.message))
