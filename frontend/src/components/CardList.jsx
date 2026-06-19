import CardItem from './CardItem'

export default function CardList({
  cards, selections, onToggle, onCountChange,
  onSelectAll, onDeselectAll, onLoadMore, hasMore, loading
}) {
  if (cards.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500 text-sm">
        {loading ? 'Searching...' : 'No results yet. Use the search form above.'}
      </div>
    )
  }

  const selectedCount = Object.values(selections).filter(s => s.selected).length

  return (
    <div className="px-4 pb-4">
      <div className="flex items-center justify-between py-2 sticky top-0 bg-gray-950 z-10">
        <span className="text-xs text-gray-400">
          {cards.length} card{cards.length !== 1 ? 's' : ''}{hasMore ? '+' : ''} &bull; {selectedCount} selected
        </span>
        <div className="flex gap-3">
          <button onClick={onSelectAll} className="text-xs text-amber-400 hover:text-amber-300">
            Select All
          </button>
          <button onClick={onDeselectAll} className="text-xs text-gray-500 hover:text-gray-300">
            Clear
          </button>
        </div>
      </div>

      <div className="space-y-1">
        {cards.map(card => (
          <CardItem
            key={card.id}
            card={card}
            selected={selections[card.id]?.selected || false}
            count={selections[card.id]?.count || 1}
            onToggle={() => onToggle(card)}
            onCountChange={count => onCountChange(card.id, count)}
          />
        ))}
      </div>

      {hasMore && (
        <button
          onClick={onLoadMore}
          disabled={loading}
          className="mt-3 w-full py-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 rounded text-sm text-gray-300 transition-colors"
        >
          {loading ? 'Loading...' : 'Load More'}
        </button>
      )}
    </div>
  )
}
