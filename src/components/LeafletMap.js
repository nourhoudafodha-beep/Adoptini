import { useEffect, useMemo, useRef } from 'react';
import { WebView } from 'react-native-webview';
import { STATUS } from '../theme';
const page = (c) => `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/><style>html,body,#m{height:100%;margin:0}</style></head>
<body><div id="m"></div><script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script><script>
var map=L.map('m').setView([${c[0]},${c[1]}],14);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
L.circleMarker([${c[0]},${c[1]}],{radius:6,color:'#fff',weight:2,fillColor:'#2f6fed',fillOpacity:1}).addTo(map);
var layer=L.layerGroup().addTo(map);
function setMarkers(a){layer.clearLayers();a.forEach(function(r){L.circleMarker([r.lat,r.lng],{radius:12,color:'#fff',weight:3,fillColor:r.color,fillOpacity:1}).addTo(layer).on('click',function(){window.ReactNativeWebView.postMessage(r.id)})})}
</script></body></html>`;
export default function LeafletMap({ center, reports, onPick }) {
  const ref = useRef(null);
  const html = useMemo(() => page(center), []);
  const push = () => ref.current?.injectJavaScript(`setMarkers(${JSON.stringify(
    reports.map((r) => ({ id: r.id, lat: r.lat, lng: r.lng, color: STATUS[r.status] })))});true;`);
  useEffect(() => { push(); }, [reports]);
  return <WebView ref={ref} originWhitelist={['https://*', 'about:*']} onShouldStartLoadWithRequest={(q) => q.url === 'about:blank' || q.url.startsWith('https://adoptini.app')} allowFileAccess={false} mixedContentMode="never" setSupportMultipleWindows={false} source={{ html, baseUrl: 'https://adoptini.app' }}
    onLoadEnd={push} onMessage={(e) => onPick(e.nativeEvent.data)} nestedScrollEnabled overScrollMode="never" style={{ flex: 1 }} />;
}
