const params = new URLSearchParams(location.search)
const office = L.latLng(Number(params.get('lat')), Number(params.get('lon')))
const map = L.map('map', {
  center: office,
  zoom: 15,
  minZoom: 12,
  maxZoom: 19,
  scrollWheelZoom: false,
  zoomControl: false,
  maxBounds: office.toBounds(30000),
})
L.control
  .zoom({
    position: 'topright',
    zoomInTitle: 'Приблизить',
    zoomOutTitle: 'Отдалить',
  })
  .addTo(map)

// Keep a local, georeferenced overview beneath the street tiles.
const area = L.latLngBounds([53.94866, 30.3205], [53.972016, 30.396954])
const overview = L.imageOverlay('/office-map.svg', area, {
  pane: 'tilePane',
}).addTo(map)
const streets = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution:
    '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
  maxZoom: 19,
  updateWhenIdle: true,
  keepBuffer: 1,
})
let received = false
streets.on('tileload', () => {
  received = true
})
streets.once('load', () => {
  if (received) {
    overview.remove()
    return
  }
  // Wait for Leaflet to finish the final tile callback before detaching its layer.
  queueMicrotask(() => streets.remove())
  map.setMaxBounds(area)
  map.setMinZoom(15)
  map.setMaxZoom(17)
  map.attributionControl.addAttribution('Обзорная карта района')
})
streets.addTo(map)

const marker = L.marker(office, {
  title: 'МирАльКон · Крупской, 224а',
  alt: 'МирАльКон',
  icon: L.divIcon({
    className: 'office',
    iconSize: [42, 48],
    iconAnchor: [21, 48],
    html: '<span>МирАльКон · 224а</span><svg viewBox="0 0 42 48"><path d="M21 46 7 33a19 19 0 1 1 28 0Z" fill="#d41d28" stroke="white" stroke-width="2.5"/><path d="M13 29V12h16v17zM21 12v17M22 13l6 7-6 8" stroke="white" stroke-width="2" fill="none"/></svg>',
  }),
}).addTo(map)
function focusOffice() {
  map.setView(office, Math.max(16, map.getZoom()))
}
marker.on('click', focusOffice)
window.addEventListener('message', (event) => {
  if (
    event.origin === location.origin &&
    event.source === parent &&
    event.data === 'focus-office'
  )
    focusOffice()
})
document.getElementById('center').onclick = () => map.setView(office, 15)
