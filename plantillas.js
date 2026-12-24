// PLANTILLAS DE DIBUJO: "dualsense", "xbox" y "switch".
// No hace falta tocar este archivo para añadir creaciones.
(function(){
  var count = 0, D = "#0b0f17";
  function esc(s){ return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  // Une media silueta (de arriba a abajo) con su reflejo. sum = doble del eje.
  function mirror(start, segs, sum){
    var p = [start], d = "M" + start, i, s;
    segs.forEach(function(q){ d += (q.length > 2 ? "C" : "L") + q; p.push(q.slice(-2)); });
    for(i = segs.length - 1; i >= 0; i--){ s = segs[i];
      d += s.length > 2 ? "C" + [sum - s[2], s[3], sum - s[0], s[1], sum - p[i][0], p[i][1]] : "L" + [sum - p[i][0], p[i][1]]; }
    return d + "Z";
  }
  // La rana del logo de CoquiiGamers, en un solo color. w = ancho.
  var FROG = "M34.8 74.5C37.9 72.9 36.9 68.9 33.3 68.5C31.5 68.3 29.7 67.5 29.4 66.8C29.1 65.7 30.3 65.2 32.8 65.4C33.6 65.5 34.8 65.6 35.5 65.7C36.1 65.7 36.9 65.8 37.2 65.9C37.5 65.9 38.3 66.1 39.0 66.2C40.4 66.5 41.2 66.8 42.1 67.5C44.8 69.5 48.1 67.5 47.6 64.3C47.3 62.2 45.3 61.0 42.9 61.7C42.6 61.8 41.8 61.9 41.2 61.9C40.5 62.0 39.9 62.0 39.9 62.0C39.5 62.3 32.3 62.0 31.7 61.8C31.6 61.8 30.7 61.6 29.8 61.5C28.8 61.3 27.8 61.1 27.6 61.1C27.4 61.0 26.8 60.8 26.2 60.7C25.2 60.5 24.3 60.2 22.7 59.7C22.4 59.6 21.8 59.4 21.4 59.3C21.0 59.2 20.5 59.0 20.3 58.9C20.0 58.7 19.6 58.5 19.3 58.4C16.8 57.6 10.8 54.0 10.3 53.0C10.0 52.4 10.3 52.5 13.0 53.9C14.2 54.4 15.3 54.9 15.5 55.0C15.7 55.1 15.9 55.2 16.0 55.3C16.2 55.4 16.6 55.5 16.9 55.7C17.3 55.8 17.9 56.0 18.2 56.1C18.8 56.4 19.0 56.4 20.4 56.9C20.9 57.1 21.5 57.3 21.9 57.4C22.2 57.5 22.8 57.7 23.2 57.8C23.6 57.9 24.2 58.1 24.5 58.2C24.8 58.3 25.3 58.4 25.7 58.5C26.1 58.5 26.7 58.7 27.1 58.8C27.5 58.9 28.2 59.1 28.8 59.2C29.3 59.3 30.2 59.4 30.8 59.6C34.1 60.3 38.0 59.6 39.7 58.1C40.2 57.6 40.6 57.5 41.3 57.5C43.6 57.6 48.1 57.2 49.6 56.7C49.9 56.6 50.5 56.5 51.0 56.4C51.4 56.3 52.0 56.1 52.2 56.0C52.4 55.9 52.8 55.8 53.1 55.7C53.4 55.6 53.7 55.5 53.8 55.4C54.2 55.0 54.2 54.8 53.4 53.3C52.1 50.9 52.0 49.0 53.0 46.9C54.7 43.5 59.7 38.4 63.8 35.8C64.0 35.7 64.4 35.4 64.6 35.3C65.3 34.8 65.9 34.7 65.8 35.2C65.7 35.3 64.5 36.5 63.1 38.0C59.7 41.3 58.5 42.7 56.9 45.2C55.6 47.2 55.4 47.5 55.2 48.6C54.6 51.0 54.9 51.6 59.0 56.9C64.8 64.6 67.0 66.5 71.0 67.7C71.4 67.8 72.0 68.0 72.4 68.1C72.7 68.2 73.4 68.4 74.0 68.5C74.5 68.6 75.0 68.7 75.0 68.8C75.1 68.8 75.6 69.0 76.1 69.1C78.5 69.9 79.6 70.5 81.3 72.1C82.4 73.1 82.9 73.5 83.7 73.6C87.3 74.2 88.6 69.6 85.1 68.2C84.8 68.1 84.2 67.9 83.8 67.8C83.4 67.7 82.7 67.5 82.4 67.4C82.1 67.3 81.6 67.1 81.4 67.1C81.1 67.0 80.7 66.9 80.5 66.8C80.4 66.7 79.8 66.5 79.4 66.4C78.1 66.0 77.5 65.4 77.6 64.9C77.7 64.5 78.0 64.4 79.6 64.3C81.3 64.2 83.0 64.1 83.5 64.0C86.0 63.6 85.9 59.8 83.5 59.1C82.6 58.8 81.1 59.0 80.2 59.6C78.6 60.6 75.1 61.8 73.8 61.8C72.9 61.8 72.4 61.3 70.8 59.1C70.5 58.7 70.0 57.9 69.6 57.4C69.2 56.8 68.6 56.1 68.3 55.7C66.6 53.5 65.9 52.5 65.3 51.7C63.9 50.0 63.9 50.0 65.5 48.8C66.4 48.1 68.4 46.7 69.2 46.3C69.4 46.1 70.0 45.8 70.5 45.5C72.1 44.5 72.2 44.5 75.5 48.8C77.3 51.0 77.3 51.1 75.8 52.5C74.7 53.6 74.5 53.9 74.5 54.7C74.5 57.0 77.4 57.2 80.0 55.0C81.5 53.7 82.6 53.6 85.9 54.6C86.5 54.8 86.9 55.0 87.0 55.0C87.1 55.0 87.5 55.1 88.0 55.2C88.4 55.4 89.1 55.6 89.5 55.7C91.8 56.4 93.1 57.0 94.1 57.9C95.4 59.1 97.0 59.5 98.0 58.9C99.4 58.1 99.8 56.7 99.2 55.4C98.6 54.3 97.8 53.9 95.6 53.5C94.9 53.4 94.2 53.2 94.1 53.2C93.9 53.1 93.3 53.0 92.8 52.9C92.2 52.7 91.5 52.6 91.3 52.5C91.0 52.4 90.5 52.2 90.1 52.1C89.2 51.9 88.9 51.4 89.5 51.1C90.1 50.7 92.7 50.6 94.0 50.8C95.9 51.1 97.1 50.4 97.1 48.9C97.1 47.1 95.2 46.1 93.4 46.8C93.1 46.9 92.7 47.0 92.5 47.1C92.3 47.2 91.9 47.3 91.6 47.4C90.4 47.9 87.6 48.2 86.6 47.9C86.0 47.7 85.1 47.2 83.8 46.1C81.2 44.0 79.9 41.6 79.6 38.1C79.5 36.5 79.5 36.4 81.1 34.9C81.8 34.3 82.7 33.5 83.1 33.1C83.6 32.6 84.7 31.6 85.5 30.9C86.3 30.2 87.4 29.1 88.1 28.5C88.7 27.8 89.9 26.8 90.6 26.1C96.3 20.9 98.8 17.7 99.7 14.1C100.6 11.0 99.2 8.6 96.2 7.9C95.9 7.8 95.2 7.6 94.7 7.5C94.3 7.3 93.6 7.2 93.3 7.1C92.9 7.0 92.4 6.9 92.1 6.8C91.9 6.7 91.3 6.5 90.9 6.4C90.5 6.3 89.9 6.2 89.6 6.1C89.3 6.0 88.8 5.8 88.4 5.7C88.0 5.7 87.4 5.5 87.1 5.4C86.8 5.3 86.2 5.1 85.8 5.0C85.4 5.0 84.8 4.8 84.5 4.7C84.2 4.6 83.6 4.4 83.1 4.3C81.8 4.0 81.2 3.7 80.2 2.9C78.9 1.8 77.6 1.1 76.2 0.8C75.9 0.7 75.4 0.5 75.0 0.4C72.2 -0.5 69.1 0.2 67.1 2.1C66.3 3.0 65.8 3.7 65.3 5.3C65.0 6.1 65.0 6.1 62.0 7.7C61.5 7.9 61.0 8.2 60.8 8.3C60.5 8.6 59.1 9.3 58.4 9.7C58.0 9.9 57.6 10.2 57.4 10.3C56.9 10.7 54.4 11.9 52.9 12.5C52.5 12.7 51.9 13.0 51.6 13.1C50.9 13.4 49.9 13.8 48.8 14.2C48.4 14.3 47.9 14.5 47.7 14.6C47.4 14.7 46.8 14.9 46.3 15.0C45.9 15.1 45.3 15.3 45.1 15.4C44.9 15.5 44.4 15.6 44.0 15.7C43.6 15.8 43.0 15.9 42.8 16.0C42.4 16.1 41.3 16.5 39.1 17.0C38.5 17.2 37.7 17.4 37.2 17.6C36.7 17.7 35.8 18.0 35.2 18.2C31.3 19.5 28.1 21.6 24.9 25.1C23.7 26.4 22.2 27.9 19.8 30.5C17.5 32.8 15.3 35.2 13.2 37.4C10.6 40.2 10.1 40.8 9.8 40.9C9.6 40.9 8.7 41.1 7.8 41.3C2.9 42.1 -0.0 44.5 0.0 47.5C0.0 49.3 1.4 52.1 3.3 54.1C3.5 54.4 3.8 54.8 4.1 55.1C7.9 59.8 15.1 65.0 19.8 66.5C20.0 66.5 20.3 66.7 20.5 66.8C20.7 66.9 21.1 67.0 21.3 67.1C21.5 67.1 22.4 67.6 23.2 68.0C27.0 69.8 28.1 70.6 29.2 71.8C31.6 74.4 32.1 74.7 33.5 74.8C34.2 74.8 34.3 74.7 34.8 74.5ZM37.6 49.1C34.6 46.3 31.0 44.1 28.5 43.5C28.2 43.4 27.7 43.3 27.5 43.2C27.3 43.1 26.8 42.9 26.4 42.9C25.9 42.8 25.3 42.6 24.9 42.5C24.5 42.4 23.6 42.2 22.8 42.2C20.5 41.9 20.2 41.9 19.9 41.7C18.3 40.6 26.0 40.2 29.7 41.2C33.0 42.1 36.3 44.3 37.6 46.6C38.3 47.8 38.8 49.0 38.8 49.4C38.9 50.1 38.6 50.0 37.6 49.1ZM39.8 40.6C39.8 40.4 40.0 39.5 40.5 38.2C40.6 37.9 40.8 37.3 40.9 36.9C41.0 36.5 41.2 35.9 41.3 35.6C41.9 34.2 42.0 33.3 41.7 33.0C41.5 32.7 40.0 31.6 37.3 29.7C36.1 28.8 35.7 28.3 36.0 28.1C36.0 28.1 37.7 28.0 39.7 28.0C44.3 28.0 43.9 28.1 44.6 25.8C45.0 24.5 45.3 23.6 45.7 22.7C45.8 22.3 46.0 21.8 46.0 21.5C46.3 20.3 46.9 20.7 47.4 22.5C47.5 22.9 47.7 23.4 47.8 23.6C47.9 23.7 48.0 24.3 48.2 24.8C48.3 25.2 48.5 25.8 48.6 26.1C48.7 26.3 48.9 26.8 48.9 27.1C49.2 28.0 49.0 28.0 53.2 28.0C55.6 28.0 56.8 28.1 56.9 28.1C57.2 28.4 56.9 28.8 55.8 29.6C55.4 29.9 54.4 30.6 53.7 31.1C53.0 31.6 52.1 32.3 51.8 32.5C50.9 33.2 50.9 33.2 51.6 35.2C52.1 36.9 52.2 37.2 52.5 38.0C52.6 38.5 52.8 39.2 53.0 39.5C53.4 40.6 53.0 41.0 52.2 40.4C51.2 39.6 49.5 38.4 48.9 38.0C48.5 37.7 47.8 37.3 47.5 37.0C46.6 36.4 46.5 36.4 45.4 37.2C44.9 37.5 44.3 37.9 44.0 38.2C43.7 38.4 43.0 38.9 42.4 39.4C40.3 41.0 39.9 41.1 39.8 40.6ZM73.2 30.8C72.1 30.7 72.1 30.3 73.3 29.8C73.6 29.7 74.2 29.4 74.7 29.2C75.1 29.0 75.7 28.8 76.0 28.7C76.3 28.5 76.8 28.3 77.1 28.2C78.9 27.4 79.4 27.2 80.3 26.8C81.5 26.2 85.5 24.2 86.8 23.6C87.2 23.3 88.0 22.9 88.4 22.7C89.3 22.2 89.6 22.0 90.9 21.3C93.5 19.8 92.9 21.0 89.5 23.8C87.2 25.7 85.6 26.8 82.8 28.3C82.3 28.6 80.8 29.3 80.7 29.3C80.6 29.3 80.3 29.4 80.0 29.5C79.4 29.8 78.4 30.1 77.0 30.5C76.6 30.6 75.6 30.7 74.0 30.8C73.9 30.8 73.5 30.8 73.2 30.8ZM72.4 19.9C68.5 19.2 66.6 16.0 67.5 11.5C67.8 9.7 69.4 7.8 71.5 6.9C76.3 4.9 81.8 8.1 81.8 13.0C81.8 16.3 80.1 18.4 76.1 19.8C75.7 19.9 73.0 20.0 72.4 19.9ZM76.1 17.4C78.8 16.4 80.2 13.9 79.1 11.8C77.6 9.0 73.6 8.4 71.3 10.7C68.0 14.0 71.5 19.0 76.1 17.4ZM91.9 12.8C91.4 12.3 91.5 11.6 92.1 11.4C92.5 11.2 93.0 11.3 93.2 11.7C93.9 12.5 92.6 13.5 91.9 12.8Z";
  function frog(x, y, w, f){ return '<path transform="translate(' + (x - w / 2) + ' ' + (y - w * 0.3733) + ') scale(' + w / 100 + ')" d="' + FROG + '" fill="' + f + '" fill-rule="evenodd"/>'; }
  function lum(h){ return parseInt(h.slice(1, 3), 16) * .3 + parseInt(h.slice(3, 5), 16) * .59 + parseInt(h.slice(5, 7), 16) * .11; }
  function claro(h){ return lum(h) > 150; }
  // El coquí es siempre blanco y con la misma sombra suave (filtro f), sea cual sea el fondo.
  function coqui(x, y, w, f){ return '<g filter="' + f + '">' + frog(x, y, w, "#ffffff") + '</g>'; }

  function picture(c){
    if(c.foto) return '<img src="' + esc(c.foto) + '" alt="' + esc(c.name) + '">';
    var o = c.colores || {}, k = "art" + (++count), clips = 0;
    function col(key, def){ return /^#[0-9a-f]{6}$/i.test(o[key] || "") ? o[key] : def; }
    function tr(key){ return Array.isArray(o.transparencias) && o.transparencias.indexOf(key) >= 0; }
    function u(n){ return "url(#" + k + n + ")"; }
    function open(box){
      return '<svg viewBox="' + box + '" role="img" aria-label="Ilustración de ' + esc(c.name) + ', ' + esc(c.platform) + '"><defs>'
        + '<linearGradient id="' + k + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>'
        + '<linearGradient id="' + k + 'e"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".13" stop-color="#fff" stop-opacity=".1"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/></linearGradient>'
        + '<radialGradient id="' + k + 'r" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>'
        + '<radialGradient id="' + k + 'c" cy=".62"><stop offset=".6" stop-color="#000" stop-opacity=".34"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'
        + ["#19b6d8", "#d0488f", "#5b4bd0"].map(function(h, i){ return '<radialGradient id="' + k + 'b' + i + '"><stop offset="0" stop-color="' + h + '" stop-opacity=".95"/><stop offset="1" stop-color="' + h + '" stop-opacity="0"/></radialGradient>'; }).join("")
        + '<filter id="' + k + 'f" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.6"/><feOffset dy="1.2" result="b"/><feFlood flood-color="#051a36" flood-opacity=".75"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
    }
    function shape(d, f){ return '<path d="' + d + '" fill="' + f + '" stroke="#051a36" stroke-opacity=".45" stroke-width="2" stroke-linejoin="round"/><path d="' + d + '" fill="' + u("s") + '"/>'; }
    // Plástico transparente: tiñe el interior con el color de la pieza, como un filtro de color.
    function tinte(f){ return function(h){ return "#" + [1, 3, 5].map(function(i){ var c = parseInt(h.slice(i, i + 2), 16) / 255, p = parseInt(f.slice(i, i + 2), 16) / 255;
      return ("0" + Math.round(255 * Math.min(1, c * (.24 + .76 * p) * .92 + p * .15)).toString(16)).slice(-2); }).join(""); }; }
    // Pieza transparente: interior teñido, grosor del plástico y reflejo. dentro(T) dibuja lo de detrás.
    function clear(d, f, dentro){ var T = tinte(f), id = k + "q" + (++clips);
      return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')"><path d="' + d + '" fill="' + T("#c6ccd4") + '"/>' + (dentro ? dentro(T) : '')
        + '<path d="' + d + '" fill="' + f + '" fill-opacity=".14"/><path d="' + d + '" fill="none" stroke="' + f + '" stroke-opacity=".55" stroke-width="11"/><path d="' + d + '" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="5"/></g>'
        + '<path d="' + d + '" fill="' + u("s") + '" opacity=".8"/><path d="' + d + '" fill="none" stroke="#051a36" stroke-opacity=".6" stroke-width="2" stroke-linejoin="round"/>'; }
    function piece(d, f, key, dentro){ return tr(key) ? clear(d, f, dentro) : shape(d, f); }
    // Componentes del interior. T = tinte de la pieza que los tapa.
    function rect(x, y, w, h, rx, a){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" ' + a + '/>'; }
    function line(d, c, w, a){ return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (a || '') + '/>'; }
    function board(T, d){ return '<path d="' + d + '" transform="translate(3 5)" fill="#000" fill-opacity=".28"/><path d="' + d + '" fill="' + T("#1d6b4e") + '" stroke="' + T("#7fc7a6") + '" stroke-width="1.500" stroke-linejoin="round"/>'; }
    function traces(T, d){ return line(d, T("#58ab86"), 1.3); }
    function pads(T, a){ return a.map(function(p){ return circ(p[0], p[1], 2.6, 'fill="' + T("#f0cf7a") + '"') + circ(p[0], p[1], 1, 'fill="' + T("#1c2430") + '"'); }).join(""); }
    function chip(T, x, y, w, h){ var i, pins = ""; for(i = 3; i < w - 2; i += 4.5) pins += "M" + (x + i) + " " + (y - 2.5) + "v" + (h + 5); for(i = 3; i < h - 2; i += 4.5) pins += "M" + (x - 2.5) + " " + (y + i) + "h" + (w + 5);
      return '<path d="' + pins + '" stroke="' + T("#dfe3e8") + '" stroke-width="1.600"/>' + rect(x, y, w, h, 1.5, 'fill="' + T("#171b22") + '"') + rect(x + 1.5, y + 1.5, w - 3, h * .4, 1, 'fill="#fff" fill-opacity=".12"') + circ(x + 4.5, y + h - 4.5, 1.3, 'fill="' + T("#9aa3b0") + '"'); }
    function smd(T, a){ return a.map(function(p, i){ return rect(p[0], p[1], 8, 4.5, .8, 'fill="' + T("#e3e7ec") + '"') + rect(p[0] + 2, p[1], 4, 4.5, 0, 'fill="' + T(i % 2 ? "#a8875a" : "#2a2f38") + '"'); }).join(""); }
    function screw(T, x, y, q){ return circ(x + 1, y + 2, q * 1.55, 'fill="#000" fill-opacity=".25"') + circ(x, y, q * 1.5, 'fill="' + T("#eef1f5") + '" stroke="' + T("#7b8492") + '" stroke-width="1.200"') + circ(x, y, q, 'fill="' + T("#8f98a5") + '"') + '<path d="M' + (x - q * .55) + ' ' + y + 'h' + q * 1.1 + 'M' + x + ' ' + (y - q * .55) + 'v' + q * 1.1 + '" stroke="' + T("#2a2f38") + '" stroke-width="' + q * .3 + '"/>'; }
    function wire(T, d, c){ return line(d, "#000", 5.4, ' stroke-opacity=".3"') + line(d, T(c), 3.6) + line(d, "#fff", .9, ' stroke-opacity=".45"'); }
    function flex(T, d, w){ return line(d, T("#8a4f1d"), w + 1.5) + line(d, T("#e0913f"), w) + line(d, T("#8a4f1d"), w * .42, ' stroke-opacity=".5"') + line(d, T("#e0913f"), w * .16); }
    function rubber(T, x, y, q, g, dome){ return circ(x + 1, y + 3, q, 'fill="#000" fill-opacity=".22"') + circ(x, y, q, 'fill="' + T("#4a515e") + '" stroke="' + T("#858e9c") + '" stroke-width="1.500"') + at4(x, y, g).map(function(p){ return circ(p[0], p[1], dome, 'fill="' + T("#6b7482") + '" stroke="' + T("#2a2f38") + '" stroke-width="1.200"'); }).join(""); }
    function module(T, x, y, q){ return rect(x - q + 2, y - q + 4, q * 2, q * 2, q * .16, 'fill="#000" fill-opacity=".28"') + rect(x - q, y - q, q * 2, q * 2, q * .16, 'fill="' + T("#aab2bd") + '" stroke="' + T("#5d6675") + '" stroke-width="1.500"') + rect(x - q * .86, y - q * .86, q * 1.72, q * 1.72, q * .1, 'fill="' + T("#343a45") + '"') + rect(x + q * .98, y - q * .5, q * .3, q, 2, 'fill="' + T("#2f7d5c") + '" stroke="' + T("#b9c1cb") + '" stroke-width="1.200"'); }
    // Motor de vibración: cilindro de metal con sus anillos.
    function motor(T, x, y, w, h, g){ var a = -w / 2, b = -h / 2, id = k + "m" + (++clips);
      return '<linearGradient id="' + id + '">' + [["0", "#5b6370"], [".22", "#eef1f5"], [".45", "#aab2bd"], [".8", "#6b7482"], ["1", "#3b414c"]].map(function(q){ return '<stop offset="' + q[0] + '" stop-color="' + T(q[1]) + '"/>'; }).join("") + '</linearGradient><g transform="translate(' + x + ' ' + y + ') rotate(' + g + ')">'
        + rect(a + 3, b + 5, w, h, w * .16, 'fill="#000" fill-opacity=".3"') + rect(a, b, w, h, w * .16, 'fill="url(#' + id + ')" stroke="' + T("#2a2f38") + '" stroke-width="1.500"')
        + rect(a, b + h * .2, w, h * .07, 0, 'fill="#000" fill-opacity=".35"') + rect(a, b + h * .7, w, h * .18, 0, 'fill="' + T("#c98a3c") + '" fill-opacity=".85"') + rect(a, b + h * .7, w, h * .03, 0, 'fill="#000" fill-opacity=".35"') + rect(a, b + h * .85, w, h * .03, 0, 'fill="#000" fill-opacity=".35"')
        + rect(-w * .16, b - h * .1, w * .32, h * .12, 2, 'fill="' + T("#d5dae1") + '" stroke="' + T("#2a2f38") + '" stroke-width="1"') + '</g>'; }
    // Botón estándar: halo, sombra, cara y brillos. El halo usa la luz si la hay; si no, el color del botón aclarado.
    function mezcla(a, b, q){ return "#" + [1, 3, 5].map(function(i){ return ("0" + Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - q) + parseInt(b.slice(i, i + 2), 16) * q).toString(16)).slice(-2); }).join(""); }
    function button(x, y, r){ var h = glow || mezcla(btn, "#ffffff", .55);
      return circ(x, y, r * 1.35, 'fill="' + h + '" fill-opacity=".5"') + circ(x, y, r * 1.075, 'fill="#051a36" fill-opacity="' + (tr("botones") ? ".18" : ".6") + '"') + pdisc(x, y, r, btn, "botones"); }
    function op(key){ return tr(key) ? ' fill-opacity=".38"' : ''; }
    // Canto y brillos: los mismos en piezas sólidas y transparentes. a = fuerza del brillo.
    function detail(x, y, r, a){ return circ(x, y, r, 'fill="none" stroke="#051a36" stroke-opacity=".5" stroke-width="1.600"') + '<path d="M' + (x - r * .72) + ' ' + (y - r * .2) + 'A' + r * .75 + ' ' + r * .75 + ' 0 0 1 ' + (x + r * .2) + ' ' + (y - r * .72) + '" fill="none" stroke="#fff" stroke-opacity="' + a + '" stroke-width="' + r * .13 + '" stroke-linecap="round"/><path d="M' + (x + r * .74) + ' ' + (y + r * .2) + 'A' + r * .77 + ' ' + r * .77 + ' 0 0 1 ' + (x - r * .1) + ' ' + (y + r * .76) + '" fill="none" stroke="#fff" stroke-opacity="' + a * .6 + '" stroke-width="' + r * .08 + '" stroke-linecap="round"/>'; }
    function cdisc(x, y, r, f){ return circ(x, y, r, 'fill="' + f + '" fill-opacity=".38"') + detail(x, y, r, .95); }
    function pdisc(x, y, r, f, key){ return tr(key) ? cdisc(x, y, r, f) : disc(x, y, r, f) + detail(x, y, r, .42); }
    function circ(x, y, r, attrs){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" ' + attrs + '/>'; }
    function disc(x, y, r, f){ return circ(x, y, r, 'fill="' + f + '"') + circ(x, y, r, 'fill="' + u("r") + '"' + (lum(f) < 70 ? ' opacity=".6"' : '')); }
    function flip(x, sum){ return '<g transform="translate(' + sum + ' 0) scale(-1 1)">' + x + '</g>'; }
    function stick(x, y, r, ring, cap, collar, under){
      var t = tr("sticks"), light = t || claro(cap), line = light ? "#051a36" : "#fff";
      return (collar ? circ(x, y, r * 1.55, 'fill="' + u("c") + '" opacity=".6"') : '')
        + circ(x, y, r * 1.15, 'fill="' + under + '" stroke="#051a36" stroke-opacity=".75" stroke-width="' + r * .06 + '"') + circ(x, y, r * 1.15, 'fill="#051a36" fill-opacity=".14"')
        + circ(x, y, r * 1.07, 'fill="none" stroke="' + ring + '" stroke-width="' + r * .11 + '"' + (tr("aros") ? ' stroke-opacity=".5"' : ''))
        + (t ? circ(x, y, r * .4, 'fill="#dfe4ea" stroke="#051a36" stroke-opacity=".45" stroke-width="1.500"') + '<path d="M' + (x - r * .22) + ' ' + y + 'H' + (x + r * .22) + 'M' + x + ' ' + (y - r * .22) + 'V' + (y + r * .22) + '" stroke="#051a36" stroke-opacity=".4" stroke-width="' + r * .1 + '"/>' : '')
        + pdisc(x, y, r, cap, "sticks") + circ(x, y, r * .85, 'fill="none" stroke="' + line + '" stroke-opacity=".28" stroke-width="' + r * .16 + '" stroke-dasharray="1.500 2.500"')
        + circ(x, y, r * .66, 'fill="' + cap + '"' + (t ? ' fill-opacity=".25"' : '') + ' stroke="' + line + '" stroke-opacity="' + (light ? .45 : .25) + '" stroke-width="1.500"') + (t ? '' : circ(x, y, r * .66, 'fill="#000" fill-opacity="' + (light ? .1 : .3) + '"'))
        + '<path d="M' + (x - r * .46) + ' ' + (y - r * .22) + 'A' + r * .5 + ' ' + r * .5 + ' 0 0 1 ' + (x + r * .12) + ' ' + (y - r * .5) + '" fill="none" stroke="#fff" stroke-opacity="' + (t ? .95 : .5) + '" stroke-width="' + r * .09 + '" stroke-linecap="round"/>';
    }
    function at4(x, y, g){ return [[x, y - g], [x + g, y], [x, y + g], [x - g, y]]; }
    function letter(p, t, size, f){ return '<text x="' + p[0] + '" y="' + (p[1] + size * .36) + '" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="' + size + '" text-anchor="middle" fill="' + f + '">' + t + '</text>'; }
    var body, trim, trig, btn, sym, cap, ring, glow = col("luz", "");

    /* ---------- Nintendo Switch ---------- */
    if(o.plantilla === "switch"){
      body = col("carcasa", "#00bfe0"); var bodyR = col("carcasaDerecha", body); trim = col("centro", "#30353b"); trig = col("gatillos", "#2b2f35");
      btn = col("botones", "#30353b"); sym = col("simbolos", ""); cap = col("sticks", "#30353b"); ring = col("aros", "#454b54");
      var jc = "M250 77H220C178 77 144 110 144 160V325C144 366 176 399 218 399H250Z";
      // Interior del Joy-Con: placa, joystick, membrana de los botones, batería y raíl. sy = altura del joystick, by = la de los botones.
      var joy = function(sy, by){ return function(T){ return board(T, "M166 104L190 92H238V288H160V150Z")
        + traces(T, "M170 196h20l8 8h36M170 203h16l10 10M232 120v60l-8 8M226 120v54M166 280h30l6-6h30") + pads(T, [[172, 210], [172, 218], [234, 200], [234, 208], [168, 126], [232, 282]])
        + module(T, 202, sy, 30) + rubber(T, 202, by, 42, 25.5, 11) + chip(T, 212, 196, 18, 14) + smd(T, [[178, 198], [190, 198], [178, 206]])
        + rect(162, 300, 72, 76, 5, 'fill="#000" fill-opacity=".25"') + rect(160, 296, 72, 76, 5, 'fill="' + T("#2c323d") + '" stroke="' + T("#8d97a6") + '" stroke-width="1.500"') + rect(166, 334, 60, 22, 2, 'fill="' + T("#d9dee5") + '"') + line("M171 341h34M171 348h24", T("#5d6675"), 2)
        + wire(T, "M176 298C172 288 180 284 178 274", "#d8232f") + wire(T, "M186 298C184 288 190 286 189 276", "#23272f") + rect(240, 80, 10, 318, 0, 'fill="' + T("#8d97a6") + '"') + screw(T, 176, 112, 4.5) + screw(T, 228, 386, 4.5) + screw(T, 160, 288, 4); }; };
      var con = function(f, key){ return '<path d="M147 122C150 96 180 73 212 72H234V84H214C186 84 163 101 153 122Z" fill="' + (tr("gatillos") ? tinte(trig)("#c6ccd4") + '" stroke="#051a36" stroke-opacity=".5" stroke-width="1.500' : trig) + '"/>' + piece(jc, f, key, key === "carcasa" ? joy(158, 247) : joy(248, 158)) + '<path d="' + jc + '" fill="' + u("e") + '"/><path d="M248 80V397" stroke="' + D + '" stroke-opacity=".5" stroke-width="3"/>'; };
      var key = function(p){ return o.gelatina ? circ(p[0], p[1], 16.5, 'fill="' + mezcla(btn, "#ffffff", .45) + '" fill-opacity=".45"') + circ(p[0], p[1], 13, 'fill="#fff" fill-opacity=".88" stroke="#051a36" stroke-opacity=".5"') + pdisc(p[0], p[1], 9.5, btn, "botones") : button(p[0], p[1], 12.2); };
      var L = at4(202, 247, 25.5), Rr = at4(855, 158, 25.5);
      return open("112 -48 830 571") + '<ellipse cx="527" cy="420" rx="360" ry="13" fill="#051a36" opacity=".15"/>'
        + '<path d="M327 74h13M346 74h25" stroke="' + trim + '" stroke-width="8" stroke-linecap="round"/>' + con(body, "carcasa") + flip(con(bodyR, "carcasaDerecha"), 1055)
        + piece("M264 77H791V87L805 93V399H250V93L264 87Z", trim, "centro")
        + '<rect x="267" y="88" width="521" height="301" rx="13" fill="#07080b"/><rect x="307" y="113" width="441" height="249" fill="#0c1a38"/>'
        + '<svg x="308" y="114" width="439" height="247" viewBox="0 0 439 247">' + circ(40, 150, 150, 'fill="' + u("b0") + '"') + circ(420, 30, 160, 'fill="' + u("b1") + '"') + circ(330, 220, 150, 'fill="' + u("b2") + '"') + coqui(219, 124, 84, u("f")) + '<path d="M0 0H210L120 247H0Z" fill="#fff" opacity=".06"/></svg>'
        + '<path d="M311 383h20M725 383h20" stroke="#2a2e36" stroke-width="3" stroke-linecap="round"/><path d="M225 108h18M814 108h18M823 99v18" stroke="#1c2026" stroke-width="5.500"/>'
        + stick(202, 158, 23, ring, cap, 0, body) + stick(855, 248, 23, ring, cap, 0, bodyR) + L.map(key).join("") + Rr.map(key).join("")
        + (sym ? L.map(function(p, i){ return '<path transform="translate(' + p + ') rotate(' + i * 90 + ')" d="M0 -4.500L4.500 3H-4.500Z" fill="' + sym + '"/>'; }).join("") + Rr.map(function(p, i){ return letter(p, "XABY".charAt(i), 14, sym); }).join("") : "")
        + '<rect x="209" y="298" width="20" height="20" rx="2.500" fill="#2b2f35"/>' + circ(219, 308, 6, 'fill="none" stroke="#6b727d" stroke-width="1.500"')
        + circ(837, 308, 13, 'fill="#8b929c"') + circ(837, 308, 9.5, 'fill="#2b2f35"') + '</svg>';
    }

    /* ---------- Xbox Series ---------- */
    if(o.plantilla === "xbox"){
      body = col("carcasa", "#3a3b3d"); trim = col("centro", "#17181a"); trig = col("gatillos", "#2a2b2d"); btn = col("botones", "#151618");
      cap = col("sticks", "#2b2c2e"); ring = col("aros", "#4a4b4e"); var cross = col("cruceta", "#2a2b2d"), logo = col("logo", "#151618");
      var out = [[470,76,400,77,350,84],[300,92,255,106,229,125],[214,137,207,156,201,172],[180,224,162,272,147,316],[128,378,110,440,102,490],[96,530,97,566,106,592],[118,630,150,658,186,664]];
      var back = mirror([536.5,76], out.concat([[215,650,250,612,274,580],[300,546,318,522,338,508],[356,495,375,492,400,492],[536.5,492]]), 1073);
      var front = mirror([536.5,76], out.concat([[220,632,268,574,304,538],[334,506,354,485,398,484],[536.5,484]]), 1073);
      var bump = mirror([536.5,72], [[405,72],[393,71,392,55,378,54],[352,52,326,56,300,64],[260,77,236,98,228,126],[350,104],[536.5,96]], 1073);
      var half = '<path d="' + "M229 125C214 137 207 156 201 172C180 224 162 272 147 316C128 378 110 440 102 490C96 530 97 566 106 592C118 630 150 658 186 664C176 560 205 330 290 104Z" + '" fill="' + u("e") + '"/>';
      // Interior: placa, joysticks, membranas, batería y motores.
      var inside = function(T){ return board(T, "M250 150H823L862 300L846 408L770 470H303L227 408L211 300Z")
        + traces(T, "M480 180v60l-16 16v60M492 180v64l-16 16v50M590 180v50l20 20v40M602 180v46l20 20M250 320h50l14 14v60M250 332h44l10 10v60M520 330h50l16-16M520 342h56l16-16M800 330v50l-20 20h-60M812 330v56l-24 24h-70M500 440v-40l14-14")
        + pads(T, [[262, 300], [262, 312], [812, 318], [824, 318], [500, 300], [512, 300], [524, 300], [575, 300], [590, 445], [602, 445], [350, 445], [362, 445]])
        + module(T, 311, 222, 66) + module(T, 653, 355, 66) + rubber(T, 421, 365, 88, 58, 20) + rubber(T, 764, 223, 104, 60, 34)
        + chip(T, 520, 340, 44, 44) + chip(T, 548, 296, 28, 20) + chip(T, 250, 350, 34, 26) + smd(T, [[512, 322], [526, 322], [540, 322], [580, 350], [580, 360], [580, 370], [252, 388], [266, 388], [780, 350], [794, 350]])
        + rect(454, 408, 176, 72, 8, 'fill="#000" fill-opacity=".28"') + rect(450, 402, 176, 72, 8, 'fill="' + T("#2c323d") + '" stroke="' + T("#8d97a6") + '" stroke-width="2"') + rect(464, 416, 100, 40, 3, 'fill="' + T("#d9dee5") + '"') + line("M474 428h60M474 440h44", T("#5d6675"), 3)
        + flex(T, "M640 446H700C720 446 716 474 742 474", 12)
        + wire(T, "M300 452C270 462 214 452 196 500", "#d8232f") + wire(T, "M312 460C280 476 226 466 208 504", "#23272f") + wire(T, "M773 452C803 462 859 452 877 500", "#d8232f") + wire(T, "M761 460C793 476 847 466 865 504", "#23272f")
        + motor(T, 184, 556, 84, 98, 14) + motor(T, 889, 556, 84, 98, -14) + screw(T, 214, 440, 9) + screw(T, 859, 440, 9) + screw(T, 240, 160, 8) + screw(T, 833, 160, 8) + screw(T, 537, 196, 8); };
      var lc = o.simbolos ? [0,1,2,3].map(function(){ return col("simbolos", "#ffffff"); }) : ["#e8d21d", "#f0383b", "#6cc644", "#1f9be6"];
      var sm = function(x){ return circ(x, 221, 21, 'fill="' + D + '" fill-opacity="' + (tr("botones") ? ".2" : ".6") + '"') + pdisc(x, 221, 18.5, btn, "botones"); };
      return open("56 28 960 660") + '<ellipse cx="536" cy="668" rx="400" ry="13" fill="#051a36" opacity=".14"/>' + piece(bump, trig, "gatillos") + piece(back, trim, "centro") + piece(front, body, "carcasa", inside) + half + flip(half, 1073)
        + (o.transparente ? '<path d="M235 330l-32 100 30 40M300 330v90l-60 90M560 440h-110l-30 30M760 340v90l60 80M845 330l30 120-28 40" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="4" stroke-linejoin="round"/>' : '')
        + '<path d="M232 128C300 92 400 79 536 79S773 92 841 128" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>'
        + circ(537, 132, 35, 'fill="' + D + '" fill-opacity=".5"') + pdisc(537, 132, 32, logo, "logo") + coqui(537, 132, 48, u("f"))
        + sm(473) + sm(601) + '<path d="M465 219v-6h12M470 218h13v10h-13zM592 214h18M592 221h18M592 228h18" fill="none" stroke="#c9ccd1" stroke-width="2.200"/>'
        + '<rect x="512" y="254" width="50" height="32" rx="16" fill="' + btn + '"' + op("botones") + ' stroke="' + D + '" stroke-width="2"/><path d="M526 268v8h22v-8M537 273v-12M532 265l5-5 5 5" fill="none" stroke="#c9ccd1" stroke-width="2.200"/>'
        + stick(311, 222, 50, ring, cap, 1, body) + stick(653, 355, 50, ring, cap, 1, body)
        + circ(421, 365, 74, 'fill="' + D + '" fill-opacity="' + (tr("cruceta") ? ".25" : ".85") + '"') + pdisc(421, 365, 66, cross, "cruceta") + (tr("cruceta") ? "" : circ(421, 365, 66, 'fill="#000" fill-opacity=".32"'))
        + '<path d="M397 304Q421 296 445 304V341H482Q490 365 482 389H445V427Q421 435 397 427V389H360Q352 365 360 341H397Z" fill="' + cross + '"' + op("cruceta") + ' stroke="' + D + '" stroke-width="2.500" stroke-linejoin="round"/><path d="M397 341h48v48h-48z" fill="#fff" fill-opacity=".1"/><path d="M397 389h48v38q-24 8-48 0z" fill="#fff" fill-opacity=".18"/><path d="M397 341h48v-37q-24-8-48 0z" fill="#000" fill-opacity=".25"/>'
        + at4(764, 223, 60).map(function(p, i){ return button(p[0], p[1], 28) + letter(p, "YBAX".charAt(i), 42, lc[i]); }).join("") + '</svg>';
    }

    /* ---------- PS5 DualSense ---------- */
    body = col("carcasa", "#eceef4"); trim = col("centro", "#1f2530"); trig = col("gatillos", "#20252e"); btn = col("botones", "#e6e9f0"); sym = col("simbolos", "#8b919d");
    cap = col("sticks", "#2b303a"); ring = col("aros", "#3a404c"); var pad = col("touchpad", body);
    var wing = "M212 122L309 104C320 103 329 110 332 121L349 200C352 222 344 236 330 250C318 262 308 275 300 287C282 314 262 352 243 400C230 434 220 464 207 500Q203 511 197 513C180 515 166 500 157 485C146 462 143 430 143 400C143 350 149 300 164 244C175 200 192 158 212 122Z";
    var tail = [[318,107],[300,250],[230,380],[197,513],[232,519]];
    var inner = [[240,508,247,480,262,447],[275,416,284,396,300,380],[312,368,328,365,344,368],[358,371,372,370,386,370],[467.5,370]];
    var base = mirror([467.5,104], tail.concat(inner), 935);
    var under = "M300 378C288 392 280 412 267 448C258 474 250 494 240 514L232 519L215 480L280 380Z";
    var tp = mirror([467.5,94], [[420,94,376,98,339,106],[357,205],[361,226,370,234,388,234],[467.5,234]], 935);
    var skin = '<path d="' + under + '" fill="' + body + '"/><path d="' + under + '" fill="#000" fill-opacity=".18"/>';
    var side = piece("M222 121L224 107C244 95 262 89 285 88Q304 87 307 93L310 106Z", trig, "gatillos") + '<path d="M225 107C250 104 280 98 306 93" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>';
    // Interior de la carcasa: placa, membrana de los botones, motor y cables.
    var guts = function(T){ return board(T, "M204 142L326 122L346 205L326 246L296 284L268 336L246 352H182L160 330L162 286L180 220Z")
      + traces(T, "M176 286v22l12 12h24M184 282v20l10 10h18M262 288v20l-10 10h-10M272 286v26l-12 12h-16M212 344v-10l8-8M224 344v-14M322 150l8 44-8 14M314 150l8 42") + pads(T, [[172, 300], [172, 310], [190, 332], [200, 338], [262, 330], [282, 288], [330, 214], [214, 152], [226, 150]])
      + rubber(T, 265, 213, 64, 37, 17) + chip(T, 214, 292, 28, 28) + chip(T, 254, 292, 16, 12) + smd(T, [[180, 322], [180, 330], [248, 326], [248, 334], [276, 302], [194, 286]])
      + rect(196, 340, 44, 11, 2, 'fill="' + T("#f1f3f6") + '" stroke="' + T("#7b8492") + '"') + flex(T, "M176 262C158 290 166 330 158 372", 9)
      + wire(T, "M208 350C206 372 188 372 192 398", "#d8232f") + wire(T, "M222 350C222 376 200 378 203 400", "#23272f")
      + motor(T, 186, 436, 50, 62, 12) + line("M160 480l44-8M168 492l36-7M178 503l26-5", T("#9aa3b0"), 2.5) + screw(T, 188, 250, 6) + screw(T, 226, 384, 6) + screw(T, 312, 140, 5); };
    // Interior del centro: placa, soportes de los joysticks, altavoz y batería.
    var medio = function(T){ return board(T, "M322 244H613L600 366H335Z") + traces(T, "M418 262v40l8 8v40M426 262v36l8 8M517 262v40l-8 8v40M509 262v36l-8 8") + pads(T, [[418, 256], [517, 256], [426, 356], [509, 356]])
      + module(T, 364, 301, 49) + module(T, 571, 301, 49) + rect(436, 322, 63, 42, 4, 'fill="' + T("#2c323d") + '" stroke="' + T("#8d97a6") + '" stroke-width="1.500"') + circ(467.5, 260, 24, 'fill="' + T("#2c323d") + '" stroke="' + T("#aab2bd") + '" stroke-width="2.500"')
      + smd(T, [[424, 316], [424, 324], [503, 316], [503, 324]]) + line("M292 392l-30 78M643 392l30 78", T("#8f98a5"), 5) + screw(T, 288, 384, 5) + screw(T, 647, 384, 5); };
    // Interior del touchpad: la lámina táctil con su malla.
    var malla = function(T){ var i, g = ""; for(i = 372; i < 566; i += 12) g += "M" + i + " 112V218"; for(i = 118; i < 218; i += 12) g += "M362 " + i + "H573";
      return '<path d="M354 112Q467 100 581 112L566 200Q562 222 546 222H389Q373 222 369 200Z" fill="' + T("#8f98a5") + '" stroke="' + T("#4a515e") + '" stroke-width="1.500"/>' + line(g, T("#e3c27a"), .9, ' stroke-opacity=".7"') + rect(440, 206, 55, 14, 2, 'fill="' + T("#d98b3a") + '"') + screw(T, 380, 122, 4) + screw(T, 555, 122, 4); };
    var shell = '<path d="M306 105Q322 103 341 105.500L339 116H330Q324 105 306 105Z" fill="' + body + '"/>' + piece(wing, body, "carcasa", guts) + '<path d="' + wing + '" fill="' + u("e") + '"/>'
      + (o.transparente ? '<path d="M172 300h54l14 16M160 340h56l12 14M152 384h52M186 262l-14 38M158 430l36 5-12 40M232 286l20 14" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3" stroke-linejoin="round"/>' : '')
      + '<path d="M216 131C194 166 180 208 170 246" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>'
      + '<path d="M336 114L353 200C357 226 368 240 388 241" fill="none" stroke="' + D + '" stroke-opacity=".55" stroke-width="8"/><path d="M336 114L352 197" fill="none" stroke="#1668ff" stroke-width="5" stroke-linecap="round"/><path d="M352 197C355 218 363 232 376 238" fill="none" stroke="#1668ff" stroke-opacity=".4" stroke-width="4"/>'
      + '<rect x="308.500" y="126" width="15" height="30" rx="7.500" transform="rotate(-9 316 141)" fill="' + btn + '"' + op("botones") + ' stroke="#051a36" stroke-opacity=".6" stroke-width="1.800"/>';
    var marks = ['<path d="M0 -11L11 8H-11Z"/>', '<circle r="12"/>', '<path d="M-9 -9L9 9M9 -9L-9 9"/>', '<rect x="-10" y="-10" width="20" height="20"/>'];
    var holes = [445,456.5,468,479.5,491].map(function(x){ return circ(x, 254, 3.8, 'fill="#000" fill-opacity=".75"'); }).join("") + [451,462.5,474,485.5].map(function(x){ return circ(x, 264.5, 3.8, 'fill="#000" fill-opacity=".75"'); }).join("");
    return open("107 57 722 496") + '<ellipse cx="467" cy="524" rx="290" ry="11" fill="#051a36" opacity=".13"/>' + side + flip(side, 935) + skin + flip(skin, 935) + piece(base, trim, "centro", medio) + shell + flip(shell, 935)
      + (!tr("touchpad") ? '<linearGradient id="' + k + 'p" gradientUnits="userSpaceOnUse" x1="0" y1="104" x2="0" y2="519"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient><path d="' + tp + '" fill="' + pad + '" stroke="#051a36" stroke-opacity=".45" stroke-width="2" stroke-linejoin="round"/><path d="' + tp + '" fill="' + u("p") + '"/>' : piece(tp, pad, "touchpad", malla)) + '<path d="M388 241H547" stroke="' + D + '" stroke-opacity=".5" stroke-width="6"/><path d="M452 241h31" stroke="#fff" stroke-opacity=".9" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M307 116l3 6M314 114v7M321 116l-3 6M617 115h10M617 119h10M617 123h10" stroke="' + sym + '" stroke-width="1.800"/>'
      + stick(364, 301, 38, ring, cap, 1, trim) + stick(571, 301, 38, ring, cap, 1, trim)
      + [0,90,180,270].map(function(g){ return '<g transform="translate(265 213) rotate(' + g + ')"><path d="M-9 -56H9Q21 -55 20 -42L17 -29Q16 -24 5 -11Q0 -6 -5 -11Q-16 -24 -17 -29L-20 -42Q-21 -55 -9 -56Z" fill="' + btn + '"' + op("botones") + ' stroke="#051a36" stroke-opacity=".5" stroke-width="2.500"/><path d="M-9 -56H9Q21 -55 20 -42L17 -29Q16 -24 5 -11Q0 -6 -5 -11Q-16 -24 -17 -29L-20 -42Q-21 -55 -9 -56Z" fill="' + u("s") + '" opacity=".7"/><path d="M-14 -36L-16 -43Q-16 -51 -8 -52H8Q16 -51 16 -43" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.200" stroke-linecap="round"/><path d="M0 -43l5.500 6h-11z" fill="' + sym + '"/></g>'; }).join("")
      + at4(670, 213, 48).map(function(p, i){ return button(p[0], p[1], 20) + '<g transform="translate(' + p + ')" fill="none" stroke="' + sym + '" stroke-width="2.800" stroke-linejoin="round" stroke-linecap="round">' + marks[i] + '</g>'; }).join("")
      + holes + coqui(467.5, 299, 50, u("f")) + '<rect x="451" y="332" width="33" height="8.500" rx="4" fill="' + ring + '" stroke="' + D + '" stroke-width="1.500"/>' + circ(467.5, 353, 2.5, 'fill="' + D + '"') + '</svg>';
  }
  function caption(c){ return c.foto ? "" : '<span class="cap">Ilustración orientativa con los colores de la creación</span>'; }
  window.picture = picture;
  window.caption = caption;
})();
