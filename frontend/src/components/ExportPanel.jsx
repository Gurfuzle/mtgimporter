import { useState } from 'react'
import { exportCsv } from '../api/scryfallApi'

export default function ExportPanel({ selectedCards, totalResults, onBulkCount }) {
  const [bulkQty, setBulkQty] = useState(1)
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState(null)
  const [lastExported, setLastExported] = useState(null)

  const handleExport = async () => {
    if (selectedCards.length === 0) return
    setExporting(true)
    setExportError(null)
    try {
      const cards = selectedCards.map(s => ({
        count: s.count,
        name: s.card.name,
        setName: s.card.set_name,
        collectorNumber: s.card.collector_number,
        foil: false,
      }))
      await exportCsv(cards)
      setLastExported(selectedCards.length)
    } catch {
      setExportError('Export failed. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  const totalCopies = selectedCards.reduce((sum, s) => sum + s.count, 0)

  return (
    <div className="flex flex-col h-full bg-gray-900">
      <div className="p-5 border-b border-gray-800 shrink-0">
        <h2 className="text-lg font-bold text-amber-400 mb-4">Export to Deckbox</h2>

        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-2xl font-bold text-amber-400">{selectedCards.length}</div>
            <div className="text-xs text-gray-400 mt-0.5">Selected</div>
          </div>
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-2xl font-bold text-gray-300">{totalCopies}</div>
            <div className="text-xs text-gray-400 mt-0.5">Total Copies</div>
          </div>
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-2xl font-bold text-gray-500">{totalResults}</div>
            <div className="text-xs text-gray-400 mt-0.5">In Results</div>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm text-gray-300 mb-2">
            Bulk: Select all results at N copies each
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              min="1"
              max="99"
              value={bulkQty}
              onChange={e => setBulkQty(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-20 bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-center focus:outline-none focus:border-amber-500"
            />
            <button
              onClick={() => onBulkCount(bulkQty)}
              disabled={totalResults === 0}
              className="flex-1 bg-gray-700 hover:bg-gray-600 disabled:opacity-40 text-white py-2 rounded text-sm font-medium transition-colors"
            >
              Select All &times; {bulkQty}
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1.5">
            Selects every card in the current search results with that quantity
          </p>
        </div>

        {exportError && (
          <div className="mb-3 p-2 bg-red-900/40 border border-red-700 rounded text-xs text-red-300">
            {exportError}
          </div>
        )}
        {lastExported && !exporting && (
          <div className="mb-3 p-2 bg-green-900/30 border border-green-700 rounded text-xs text-green-300">
            Exported {lastExported} card{lastExported !== 1 ? 's' : ''} — check your downloads folder.
          </div>
        )}

        <button
          onClick={handleExport}
          disabled={selectedCards.length === 0 || exporting}
          className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold py-3 rounded text-base transition-colors mb-3"
        >
          {exporting ? 'Exporting...' : `Download CSV (${selectedCards.length} card${selectedCards.length !== 1 ? 's' : ''})`}
        </button>

        <button
          onClick={() => window.open('https://deckbox.org', '_blank')}
          className="w-full bg-transparent border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white py-2 rounded text-sm transition-colors"
        >
          Open Deckbox ↗
        </button>
      </div>

      <div className="p-5 flex-1 overflow-y-auto">
        <h3 className="text-sm font-semibold text-gray-300 mb-3">How to Import</h3>
        <ol className="space-y-2.5 text-sm text-gray-400">
          <li className="flex gap-2.5">
            <span className="text-amber-400 font-bold shrink-0">1.</span>
            Search for cards on the left and set quantities per card
          </li>
          <li className="flex gap-2.5">
            <span className="text-amber-400 font-bold shrink-0">2.</span>
            Or use <strong className="text-gray-300">Select All &times; N</strong> to bulk-select an entire set
          </li>
          <li className="flex gap-2.5">
            <span className="text-amber-400 font-bold shrink-0">3.</span>
            Click <strong className="text-gray-300">Download CSV</strong>
          </li>
          <li className="flex gap-2.5">
            <span className="text-amber-400 font-bold shrink-0">4.</span>
            In Deckbox: go to your account &rarr; <strong className="text-amber-400">Manage Inventory &rarr; Import</strong>
          </li>
          <li className="flex gap-2.5">
            <span className="text-amber-400 font-bold shrink-0">5.</span>
            Upload <code className="text-xs bg-gray-800 px-1 py-0.5 rounded">deckbox_import.csv</code> and confirm
          </li>
        </ol>

        <div className="mt-5 p-3 bg-blue-900/20 border border-blue-800/50 rounded text-xs text-blue-300">
          <strong>Note:</strong> Cards export as <em>Near Mint, English</em>. Edit the CSV before importing if you need different conditions or languages.
        </div>

        <div className="mt-3 p-3 bg-gray-800/50 border border-gray-700 rounded text-xs text-gray-400">
          <strong className="text-gray-300">Foil support:</strong> Foil variants appear as separate cards in Scryfall results. Select them individually — the CSV will mark them as foil automatically when Deckbox detects the foil printing.
        </div>
      </div>
    </div>
  )
}
