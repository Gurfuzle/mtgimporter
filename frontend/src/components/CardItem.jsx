import { useState } from 'react'

const RARITY_COLOR = {
  common: 'bg-gray-500 text-white',
  uncommon: 'bg-blue-500 text-white',
  rare: 'bg-yellow-500 text-gray-900',
  mythic: 'bg-orange-500 text-white',
}

function getImageUrl(card) {
  if (card.image_uris?.small) return card.image_uris.small
  if (card.card_faces?.[0]?.image_uris?.small) return card.card_faces[0].image_uris.small
  return null
}

export default function CardItem({ card, selected, count, onToggle, onCountChange }) {
  const [hovering, setHovering] = useState(false)
  const imageUrl = getImageUrl(card)

  return (
    <div
      onClick={onToggle}
      className={`flex items-center gap-2 p-2 rounded border cursor-pointer transition-colors ${
        selected ? 'border-amber-600 bg-amber-950/20' : 'border-gray-800 hover:border-gray-700'
      }`}
    >
      <input
        type="checkbox"
        checked={selected}
        onChange={onToggle}
        onClick={e => e.stopPropagation()}
        className="accent-amber-500 cursor-pointer shrink-0"
      />

      <div
        className="relative flex-1 min-w-0"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-sm font-medium truncate">{card.name}</span>
          <span className={`text-xs px-1.5 py-0.5 rounded shrink-0 ${RARITY_COLOR[card.rarity] || 'bg-gray-600 text-white'}`}>
            {card.rarity?.[0]?.toUpperCase() ?? '?'}
          </span>
        </div>
        <div className="text-xs text-gray-400 truncate">
          {card.set_name} #{card.collector_number}
          {card.mana_cost && <span className="ml-2 text-gray-500">{card.mana_cost}</span>}
        </div>

        {hovering && imageUrl && (
          <div className="absolute left-0 top-full z-50 mt-1 pointer-events-none shadow-2xl">
            <img src={imageUrl} alt={card.name} className="w-48 rounded-lg border border-gray-600" />
          </div>
        )}
      </div>

      <div onClick={e => e.stopPropagation()}>
        <input
          type="number"
          min="1"
          max="99"
          value={count}
          onChange={e => onCountChange(parseInt(e.target.value) || 1)}
          className="w-14 bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm text-center focus:outline-none focus:border-amber-500"
        />
      </div>
    </div>
  )
}
