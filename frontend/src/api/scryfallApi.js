import axios from 'axios'

export async function searchCards(query, page = 1) {
  const { data } = await axios.get('/api/scryfall/search', {
    params: { q: query, page }
  })
  return data
}

export async function exportCsv(cards) {
  const response = await axios.post('/api/export/csv', { cards }, {
    responseType: 'blob'
  })

  const url = window.URL.createObjectURL(new Blob([response.data]))
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', 'deckbox_import.csv')
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.URL.revokeObjectURL(url)
}
