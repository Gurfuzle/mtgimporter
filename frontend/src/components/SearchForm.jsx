import { useState } from 'react'

const RARITIES = ['common', 'uncommon', 'rare', 'mythic']
const FORMATS = ['standard', 'pioneer', 'modern', 'legacy', 'vintage', 'commander', 'pauper']
const CMC_OPS = ['=', '>=', '<=', '>', '<']
const COLORS = [
  { code: 'W', label: 'White' },
  { code: 'U', label: 'Blue' },
  { code: 'B', label: 'Black' },
  { code: 'R', label: 'Red' },
  { code: 'G', label: 'Green' },
  { code: 'C', label: 'Colorless' },
]
const COLOR_MODES = [
  { op: '=', label: 'exactly' },
  { op: '>=', label: 'includes' },
  { op: '<=', label: 'subset' },
]

export default function SearchForm({ onSearch, loading }) {
  const [name, setName] = useState('')
  const [setCode, setSetCode] = useState('')
  const [rarity, setRarity] = useState('')
  const [colors, setColors] = useState([])
  const [colorMode, setColorMode] = useState('>=')
  const [typeLine, setTypeLine] = useState('')
  const [cmcOp, setCmcOp] = useState('=')
  const [cmc, setCmc] = useState('')
  const [format, setFormat] = useState('')
  const [rawQuery, setRawQuery] = useState('')
  const [useRaw, setUseRaw] = useState(false)

  const toggleColor = (code) =>
    setColors(prev => prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code])

  const buildQuery = () => {
    if (useRaw) return rawQuery.trim()
    const parts = []
    if (name.trim()) parts.push(name.trim())
    if (setCode.trim()) parts.push(`set:${setCode.trim().toLowerCase()}`)
    if (rarity) parts.push(`r:${rarity}`)
    if (colors.length > 0) parts.push(`c${colorMode}${colors.join('')}`)
    if (typeLine.trim()) parts.push(`t:"${typeLine.trim()}"`)
    if (cmc.trim()) parts.push(`cmc${cmcOp}${cmc.trim()}`)
    if (format) parts.push(`f:${format}`)
    return parts.join(' ')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const q = buildQuery()
    if (q) onSearch(q)
  }

  const inputCls = 'w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-amber-500'
  const selectCls = 'w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-amber-500'

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500">Mode:</span>
        <button type="button" onClick={() => setUseRaw(false)}
          className={`text-xs px-2 py-1 rounded ${!useRaw ? 'bg-amber-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>
          Filters
        </button>
        <button type="button" onClick={() => setUseRaw(true)}
          className={`text-xs px-2 py-1 rounded ${useRaw ? 'bg-amber-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>
          Raw Query
        </button>
      </div>

      {useRaw ? (
        <div>
          <label className="block text-xs text-gray-400 mb-1">Scryfall Query</label>
          <input type="text" value={rawQuery} onChange={e => setRawQuery(e.target.value)}
            placeholder='e.g. set:mh3 r:rare c>=blue'
            className={inputCls} />
          <p className="text-xs text-gray-500 mt-1">Full Scryfall syntax — see scryfall.com/docs/syntax</p>
        </div>
      ) : (
        <>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Name / Oracle Text</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)}
              placeholder="Lightning Bolt" className={inputCls} />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Set Code</label>
              <input type="text" value={setCode} onChange={e => setSetCode(e.target.value)}
                placeholder="mh3" className={inputCls} />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Rarity</label>
              <select value={rarity} onChange={e => setRarity(e.target.value)} className={selectCls}>
                <option value="">Any</option>
                {RARITIES.map(r => (
                  <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Colors</label>
            <div className="flex gap-1.5 mb-1.5">
              {COLORS.map(c => (
                <button key={c.code} type="button" onClick={() => toggleColor(c.code)}
                  title={c.label}
                  className={`w-8 h-8 rounded text-xs font-bold border-2 transition-all ${
                    colors.includes(c.code)
                      ? 'border-amber-400 bg-amber-600 text-white'
                      : 'border-gray-600 bg-gray-800 text-gray-300 hover:border-gray-400'
                  }`}>
                  {c.code}
                </button>
              ))}
            </div>
            <div className="flex gap-1 items-center">
              <span className="text-xs text-gray-500 mr-1">Match:</span>
              {COLOR_MODES.map(({ op, label }) => (
                <button key={op} type="button" onClick={() => setColorMode(op)}
                  className={`text-xs px-2 py-0.5 rounded ${colorMode === op ? 'bg-amber-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Type Line</label>
              <input type="text" value={typeLine} onChange={e => setTypeLine(e.target.value)}
                placeholder="Creature" className={inputCls} />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">CMC</label>
              <div className="flex gap-1">
                <select value={cmcOp} onChange={e => setCmcOp(e.target.value)}
                  className="bg-gray-800 border border-gray-700 rounded px-2 py-2 text-sm focus:outline-none focus:border-amber-500">
                  {CMC_OPS.map(op => <option key={op} value={op}>{op}</option>)}
                </select>
                <input type="number" min="0" value={cmc} onChange={e => setCmc(e.target.value)}
                  placeholder="3"
                  className="flex-1 bg-gray-800 border border-gray-700 rounded px-2 py-2 text-sm focus:outline-none focus:border-amber-500" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Format Legality</label>
            <select value={format} onChange={e => setFormat(e.target.value)} className={selectCls}>
              <option value="">Any</option>
              {FORMATS.map(f => (
                <option key={f} value={f}>{f.charAt(0).toUpperCase() + f.slice(1)}</option>
              ))}
            </select>
          </div>
        </>
      )}

      <button type="submit" disabled={loading}
        className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-2 rounded transition-colors">
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  )
}
