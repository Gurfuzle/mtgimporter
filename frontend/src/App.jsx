import { useState, useCallback } from 'react'
import SearchForm from './components/SearchForm'
import CardList from './components/CardList'
import ExportPanel from './components/ExportPanel'
import { searchCards } from './api/scryfallApi'

export default function App() {
  const [cards, setCards] = useState([])
  const [hasMore, setHasMore] = useState(false)
  const [page, setPage] = useState(1)
  const [currentQuery, setCurrentQuery] = useState('')
  const [selections, setSelections] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const runSearch = useCallback(async (query, pageNum = 1, append = false) => {
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    try {
      const result = await searchCards(query, pageNum)
      if (result.object === 'error') {
        setError(result.details || 'No results found.')
        if (!append) { setCards([]); setSelections({}) }
      } else {
        const newCards = result.data || []
        if (append) {
          setCards(prev => [...prev, ...newCards])
        } else {
          setCards(newCards)
          setSelections({})
        }
        setHasMore(result.has_more || false)
        setPage(pageNum)
        setCurrentQuery(query)
      }
    } catch (e) {
      const msg = e.response?.data
      if (typeof msg === 'string' && msg.includes('"details"')) {
        try {
          const parsed = JSON.parse(msg)
          setError(parsed.details || 'Search failed.')
        } catch {
          setError('Search failed. Check your query syntax.')
        }
      } else {
        setError('Search failed. Check your query syntax.')
      }
    } finally {
      setLoading(false)
    }
  }, [])

  const handleSearch = (query) => runSearch(query, 1, false)
  const handleLoadMore = () => runSearch(currentQuery, page + 1, true)

  const toggleSelect = (card) => {
    setSelections(prev => {
      const existing = prev[card.id]
      if (existing) {
        return { ...prev, [card.id]: { ...existing, selected: !existing.selected } }
      }
      return { ...prev, [card.id]: { card, count: 1, selected: true } }
    })
  }

  const updateCount = (cardId, count) => {
    setSelections(prev => ({
      ...prev,
      [cardId]: { ...prev[cardId], count: Math.max(1, count) }
    }))
  }

  const selectAll = () => {
    const updated = {}
    cards.forEach(card => {
      updated[card.id] = { card, count: selections[card.id]?.count || 1, selected: true }
    })
    setSelections(updated)
  }

  const deselectAll = () => setSelections({})

  const setBulkCount = (count) => {
    const updated = {}
    cards.forEach(card => {
      updated[card.id] = { card, count, selected: true }
    })
    setSelections(updated)
  }

  const selectedCards = Object.values(selections).filter(s => s.selected)

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden">
      <div className="w-2/5 flex flex-col border-r border-gray-800 overflow-hidden">
        <div className="p-4 border-b border-gray-800 bg-gray-900 shrink-0">
          <h1 className="text-xl font-bold text-amber-400">MTG Importer</h1>
          <p className="text-xs text-gray-400 mt-0.5">Search Scryfall · Export to Deckbox</p>
        </div>
        <div className="overflow-y-auto flex-1">
          <SearchForm onSearch={handleSearch} loading={loading} />
          {error && (
            <div className="mx-4 mb-3 p-3 bg-red-900/40 border border-red-700 rounded text-sm text-red-300">
              {error}
            </div>
          )}
          <CardList
            cards={cards}
            selections={selections}
            onToggle={toggleSelect}
            onCountChange={updateCount}
            onSelectAll={selectAll}
            onDeselectAll={deselectAll}
            onLoadMore={handleLoadMore}
            hasMore={hasMore}
            loading={loading}
          />
        </div>
      </div>

      <div className="w-3/5 flex flex-col overflow-hidden">
        <ExportPanel
          selectedCards={selectedCards}
          totalResults={cards.length}
          onBulkCount={setBulkCount}
        />
      </div>
    </div>
  )
}
