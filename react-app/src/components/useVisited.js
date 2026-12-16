import { useCallback, useState } from 'react'

// Which theory topics this browser has opened (localStorage only, no backend).
export function useVisited(slug) {
  const key = `cca-visited-${slug}`
  const read = () => { try { return JSON.parse(localStorage.getItem(key)) || [] } catch { return [] } }
  const [visited, setVisited] = useState(read)
  const mark = useCallback((id) => {
    setVisited((v) => {
      if (v.includes(id)) return v
      const n = [...v, id]
      try { localStorage.setItem(key, JSON.stringify(n)) } catch { /* storage blocked */ }
      return n
    })
  }, [key])
  return [visited, mark]
}
