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
  function claro(h){ return parseInt(h.slice(1, 3), 16) * .3 + parseInt(h.slice(3, 5), 16) * .59 + parseInt(h.slice(5, 7), 16) * .11 > 150; }
  // El coquí es siempre blanco. Si el fondo es claro lleva una sombra suave (filtro f) para que se vea.
  function coqui(x, y, w, fondo, f){ return claro(fondo) ? '<g filter="' + f + '">' + frog(x, y, w, "#ffffff") + '</g>' : frog(x, y, w, "#ffffff"); }

  function picture(c){
    if(c.foto) return '<img src="' + esc(c.foto) + '" alt="' + esc(c.name) + '">';
    var o = c.colores || {}, k = "art" + (++count);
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
    // Pieza transparente: deja ver lo que haya dibujado debajo.
    function clear(d, f){ return '<path d="' + d + '" fill="' + f + '" fill-opacity=".5" stroke="#051a36" stroke-opacity=".55" stroke-width="2" stroke-linejoin="round"/><path d="' + d + '" fill="' + u("s") + '" opacity=".7"/>'; }
    // dentro: lo que se ve detrás; si no se indica, un gris neutro.
    function piece(d, f, key, dentro){ return tr(key) ? (dentro || '<path d="' + d + '" fill="#aeb7c4"/>') + clear(d, f) : shape(d, f); }
    function op(key){ return tr(key) ? ' fill-opacity=".38"' : ''; }
    function cdisc(x, y, r, f){ return circ(x, y, r, 'fill="' + f + '" fill-opacity=".38" stroke="#051a36" stroke-opacity=".5" stroke-width="1.600"') + '<path d="M' + (x - r * .72) + ' ' + (y - r * .2) + 'A' + r * .75 + ' ' + r * .75 + ' 0 0 1 ' + (x + r * .2) + ' ' + (y - r * .72) + '" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="' + r * .13 + '" stroke-linecap="round"/><path d="M' + (x + r * .74) + ' ' + (y + r * .2) + 'A' + r * .77 + ' ' + r * .77 + ' 0 0 1 ' + (x - r * .1) + ' ' + (y + r * .76) + '" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="' + r * .08 + '" stroke-linecap="round"/>'; }
    function pdisc(x, y, r, f, key){ return tr(key) ? cdisc(x, y, r, f) : disc(x, y, r, f); }
    function circ(x, y, r, attrs){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" ' + attrs + '/>'; }
    function disc(x, y, r, f){ return circ(x, y, r, 'fill="' + f + '"') + circ(x, y, r, 'fill="' + u("r") + '"'); }
    function flip(x, sum){ return '<g transform="translate(' + sum + ' 0) scale(-1 1)">' + x + '</g>'; }
    function stick(x, y, r, ring, cap, collar, under){
      if(tr("sticks")) return (collar ? circ(x, y, r * 1.55, 'fill="' + u("c") + '" opacity=".6"') : '')
        + circ(x, y, r * 1.15, 'fill="' + under + '" stroke="#051a36" stroke-opacity=".75" stroke-width="' + r * .06 + '"') + circ(x, y, r * 1.15, 'fill="#051a36" fill-opacity=".14"')
        + circ(x, y, r * 1.07, 'fill="none" stroke="' + ring + '" stroke-width="' + r * .11 + '"' + (tr("aros") ? ' stroke-opacity=".5"' : ''))
        + circ(x, y, r * .4, 'fill="#dfe4ea" stroke="#051a36" stroke-opacity=".45" stroke-width="1.500"') + '<path d="M' + (x - r * .22) + ' ' + y + 'H' + (x + r * .22) + 'M' + x + ' ' + (y - r * .22) + 'V' + (y + r * .22) + '" stroke="#051a36" stroke-opacity=".4" stroke-width="' + r * .1 + '"/>'
        + cdisc(x, y, r, cap) + circ(x, y, r * .85, 'fill="none" stroke="#051a36" stroke-opacity=".28" stroke-width="' + r * .16 + '" stroke-dasharray="1.500 2.500"')
        + circ(x, y, r * .66, 'fill="' + cap + '" fill-opacity=".25" stroke="#051a36" stroke-opacity=".45" stroke-width="1.500"') + '<path d="M' + (x - r * .46) + ' ' + (y - r * .22) + 'A' + r * .5 + ' ' + r * .5 + ' 0 0 1 ' + (x + r * .12) + ' ' + (y - r * .5) + '" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="' + r * .09 + '" stroke-linecap="round"/>';
      return (collar ? circ(x, y, r * 1.55, 'fill="' + u("c") + '"') : '') + circ(x, y, r * 1.12, 'fill="' + D + '"') + circ(x, y, r * 1.08, 'fill="none" stroke="' + ring + '" stroke-width="' + r * .07 + '"' + (tr("aros") ? ' stroke-opacity=".5"' : ''))
        + disc(x, y, r, cap) + circ(x, y, r * .82, 'fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="' + r * .24 + '" stroke-dasharray="1.500 2.500"')
        + circ(x, y, r * .66, 'fill="' + cap + '"') + circ(x, y, r * .66, 'fill="#000" fill-opacity=".3"') + '<path d="M' + (x - r * .6) + ' ' + (y + r * .28) + 'A' + r * .66 + ' ' + r * .66 + ' 0 0 0 ' + (x + r * .6) + ' ' + (y + r * .28) + '" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.500"/>';
    }
    function at4(x, y, g){ return [[x, y - g], [x + g, y], [x, y + g], [x - g, y]]; }
    function letter(p, t, size, f){ return '<text x="' + p[0] + '" y="' + (p[1] + size * .36) + '" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="' + size + '" text-anchor="middle" fill="' + f + '">' + t + '</text>'; }
    var body, trim, trig, btn, sym, cap, ring, glow = col("luz", "");

    /* ---------- Nintendo Switch ---------- */
    if(o.plantilla === "switch"){
      body = col("carcasa", "#00bfe0"); var bodyR = col("carcasaDerecha", body); trim = col("centro", "#30353b"); trig = col("gatillos", "#2b2f35");
      btn = col("botones", "#30353b"); sym = col("simbolos", ""); cap = col("sticks", "#30353b"); ring = col("aros", "#454b54");
      var jc = "M250 77H220C178 77 144 110 144 160V325C144 366 176 399 218 399H250Z";
      var inside = '<path d="' + jc + '" fill="#aeb7c4"/><path d="M168 122H238V205H168Z" fill="#2f6b57"/><path d="M176 296H238V372H190Q176 360 176 346Z" fill="#5d6675"/><path d="M182 334h50" stroke="#8d97a6" stroke-width="6"/><path d="M160 205V300M238 205V296" stroke="#c1122f" stroke-width="3"/>';
      var con = function(f, key){ return '<path d="M147 122C150 96 180 73 212 72H234V84H214C186 84 163 101 153 122Z" fill="' + trig + '"' + op("gatillos") + '/>' + piece(jc, f, key, inside) + '<path d="' + jc + '" fill="' + u("e") + '"/><path d="M248 80V397" stroke="' + D + '" stroke-opacity=".5" stroke-width="3"/>'; };
      var key = function(p){ return o.gelatina ? circ(p[0], p[1], 13, 'fill="#fff" fill-opacity=".88" stroke="' + D + '" stroke-opacity=".4"') + pdisc(p[0], p[1], 9, btn, "botones") : circ(p[0], p[1], 13.5, 'fill="' + D + '" fill-opacity="' + (tr("botones") ? ".15" : ".45") + '"') + pdisc(p[0], p[1], 12, btn, "botones"); };
      var L = at4(202, 247, 25.5), Rr = at4(855, 158, 25.5);
      return open("112 -48 830 571") + '<ellipse cx="527" cy="420" rx="360" ry="13" fill="#051a36" opacity=".15"/>'
        + '<path d="M327 74h13M346 74h25" stroke="' + trim + '" stroke-width="8" stroke-linecap="round"/>' + con(body, "carcasa") + flip(con(bodyR, "carcasaDerecha"), 1055)
        + piece("M264 77H791V87L805 93V399H250V93L264 87Z", trim, "centro")
        + '<rect x="267" y="88" width="521" height="301" rx="13" fill="#07080b"/><rect x="307" y="113" width="441" height="249" fill="#0c1a38"/>'
        + '<svg x="308" y="114" width="439" height="247" viewBox="0 0 439 247">' + circ(40, 150, 150, 'fill="' + u("b0") + '"') + circ(420, 30, 160, 'fill="' + u("b1") + '"') + circ(330, 220, 150, 'fill="' + u("b2") + '"') + frog(219, 124, 84, "#fff") + '<path d="M0 0H210L120 247H0Z" fill="#fff" opacity=".06"/></svg>'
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
      var inside = '<path d="' + front + '" fill="#aeb7c4"/><path d="M250 180H823L850 400L790 470H283L223 400Z" fill="#2f6b57"/><path d="M345 285h60v34h-60zM455 300h34v26h-34zM505 395h70v44h-70zM700 330h40v26h-40zM290 330h34v24h-34z" fill="#1c2430"/>'
        + circ(185, 545, 42, 'fill="#5d6675"') + circ(185, 545, 22, 'fill="#8d97a6"') + circ(888, 545, 42, 'fill="#5d6675"') + circ(888, 545, 22, 'fill="#8d97a6"') + '<path d="M235 440C225 470 205 480 200 503M838 440C848 470 868 480 873 503" fill="none" stroke="#c1122f" stroke-width="5"/>';
      var lc = o.simbolos ? [0,1,2,3].map(function(){ return col("simbolos", "#ffffff"); }) : ["#e8d21d", "#f0383b", "#6cc644", "#1f9be6"];
      var sm = function(x){ return circ(x, 221, 21, 'fill="' + D + '" fill-opacity="' + (tr("botones") ? ".2" : ".6") + '"') + pdisc(x, 221, 18.5, btn, "botones"); };
      return open("56 28 960 660") + '<ellipse cx="536" cy="668" rx="400" ry="13" fill="#051a36" opacity=".14"/>' + piece(bump, trig, "gatillos") + piece(back, trim, "centro") + piece(front, body, "carcasa", inside) + half + flip(half, 1073)
        + (o.transparente ? '<path d="M235 330l-32 100 30 40M300 330v90l-60 90M560 440h-110l-30 30M760 340v90l60 80M845 330l30 120-28 40" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="4" stroke-linejoin="round"/>' : '')
        + '<path d="M232 128C300 92 400 79 536 79S773 92 841 128" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>'
        + circ(537, 132, 35, 'fill="' + D + '" fill-opacity=".5"') + pdisc(537, 132, 32, logo, "logo") + coqui(537, 132, 48, logo, u("f"))
        + sm(473) + sm(601) + '<path d="M465 219v-6h12M470 218h13v10h-13zM592 214h18M592 221h18M592 228h18" fill="none" stroke="#c9ccd1" stroke-width="2.200"/>'
        + '<rect x="512" y="254" width="50" height="32" rx="16" fill="' + btn + '"' + op("botones") + ' stroke="' + D + '" stroke-width="2"/><path d="M526 268v8h22v-8M537 273v-12M532 265l5-5 5 5" fill="none" stroke="#c9ccd1" stroke-width="2.200"/>'
        + stick(311, 222, 50, ring, cap, 1, body) + stick(653, 355, 50, ring, cap, 1, body)
        + circ(421, 365, 74, 'fill="' + D + '" fill-opacity="' + (tr("cruceta") ? ".25" : ".85") + '"') + pdisc(421, 365, 66, cross, "cruceta") + (tr("cruceta") ? "" : circ(421, 365, 66, 'fill="#000" fill-opacity=".32"'))
        + '<path d="M397 304Q421 296 445 304V341H482Q490 365 482 389H445V427Q421 435 397 427V389H360Q352 365 360 341H397Z" fill="' + cross + '"' + op("cruceta") + ' stroke="' + D + '" stroke-width="2.500" stroke-linejoin="round"/><path d="M397 341h48v48h-48z" fill="#fff" fill-opacity=".1"/><path d="M397 389h48v38q-24 8-48 0z" fill="#fff" fill-opacity=".18"/><path d="M397 341h48v-37q-24-8-48 0z" fill="#000" fill-opacity=".25"/>'
        + at4(764, 223, 60).map(function(p, i){ return (glow ? circ(p[0], p[1], 40, 'fill="' + glow + '" fill-opacity=".35"') : '') + circ(p[0], p[1], 32, 'fill="' + D + '" fill-opacity="' + (tr("botones") ? ".2" : ".7") + '"') + pdisc(p[0], p[1], 28, btn, "botones") + letter(p, "YBAX".charAt(i), 42, lc[i]) + '<path d="M' + (p[0] - 20) + ' ' + (p[1] - 8) + 'a22 22 0 0 1 24-13" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>'; }).join("") + '</svg>';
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
    // Lo que se ve dentro de una carcasa transparente: placa, motor y cables.
    var guts = '<path d="' + wing + '" fill="#aeb7c4"/><path d="M172 284L294 284L288 296L246 372L160 372Q160 326 172 284Z" fill="#2f6b57"/><circle cx="188" cy="430" r="27" fill="#5d6675"/><circle cx="188" cy="430" r="14" fill="#8d97a6"/><path d="M196 296h34v22h-34zM246 294h24v14h-24zM182 332h20v20h-20zM216 336h26v14h-26z" fill="#1c2430"/><path d="M206 372C206 392 214 396 212 412M222 372C224 390 230 392 226 414" fill="none" stroke="#c1122f" stroke-width="4"/>';
    var shell = '<path d="M306 105Q322 103 341 105.500L339 116H330Q324 105 306 105Z" fill="' + body + '"/>' + piece(wing, body, "carcasa", guts) + '<path d="' + wing + '" fill="' + u("e") + '"/>'
      + (o.transparente ? '<path d="M172 300h54l14 16M160 340h56l12 14M152 384h52M186 262l-14 38M158 430l36 5-12 40M232 286l20 14" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3" stroke-linejoin="round"/>' : '')
      + '<path d="M216 131C194 166 180 208 170 246" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>'
      + '<path d="M336 114L353 200C357 226 368 240 388 241" fill="none" stroke="' + D + '" stroke-opacity=".55" stroke-width="8"/><path d="M336 114L352 197" fill="none" stroke="#1668ff" stroke-width="5" stroke-linecap="round"/><path d="M352 197C355 218 363 232 376 238" fill="none" stroke="#1668ff" stroke-opacity=".4" stroke-width="4"/>'
      + '<rect x="308.500" y="126" width="15" height="30" rx="7.500" transform="rotate(-9 316 141)" fill="' + btn + '"' + op("botones") + ' stroke="#051a36" stroke-opacity=".6" stroke-width="1.800"/>';
    var marks = ['<path d="M0 -11L11 8H-11Z"/>', '<circle r="12"/>', '<path d="M-9 -9L9 9M9 -9L-9 9"/>', '<rect x="-10" y="-10" width="20" height="20"/>'];
    var holes = [445,456.5,468,479.5,491].map(function(x){ return circ(x, 254, 3.8, 'fill="#000" fill-opacity=".75"'); }).join("") + [451,462.5,474,485.5].map(function(x){ return circ(x, 264.5, 3.8, 'fill="#000" fill-opacity=".75"'); }).join("");
    return open("107 57 722 496") + '<ellipse cx="467" cy="524" rx="290" ry="11" fill="#051a36" opacity=".13"/>' + side + flip(side, 935) + skin + flip(skin, 935) + piece(base, trim, "centro") + shell + flip(shell, 935)
      + (pad === trim && !tr("touchpad") ? '<linearGradient id="' + k + 'p" gradientUnits="userSpaceOnUse" x1="0" y1="104" x2="0" y2="519"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient><path d="' + tp + '" fill="' + pad + '" stroke="#051a36" stroke-opacity=".45" stroke-width="2" stroke-linejoin="round"/><path d="' + tp + '" fill="' + u("p") + '"/>' : piece(tp, pad, "touchpad", " ") + '<path d="M345 110Q400 98 480 97L440 231H388Q366 231 361 205Z" fill="#fff" opacity=".12"/>') + '<path d="M388 241H547" stroke="' + D + '" stroke-opacity=".5" stroke-width="6"/><path d="M452 241h31" stroke="#fff" stroke-opacity=".9" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M307 116l3 6M314 114v7M321 116l-3 6M617 115h10M617 119h10M617 123h10" stroke="' + sym + '" stroke-width="1.800"/>'
      + stick(364, 301, 38, ring, cap, 1, trim) + stick(571, 301, 38, ring, cap, 1, trim)
      + [0,90,180,270].map(function(g){ return '<g transform="translate(265 213) rotate(' + g + ')"><path d="M-9 -56H9Q21 -55 20 -42L17 -29Q16 -24 5 -11Q0 -6 -5 -11Q-16 -24 -17 -29L-20 -42Q-21 -55 -9 -56Z" fill="' + btn + '"' + op("botones") + ' stroke="#051a36" stroke-opacity=".5" stroke-width="2.500"/><path d="M-8 -52H8Q16 -51 16 -43" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path d="M0 -43l5.500 6h-11z" fill="' + sym + '"/></g>'; }).join("")
      + at4(670, 213, 48).map(function(p, i){ return (glow ? circ(p[0], p[1], 27, 'fill="' + glow + '" fill-opacity=".4"') : '') + circ(p[0], p[1], 21.5, 'fill="#051a36" fill-opacity="' + (tr("botones") ? ".18" : ".6") + '"') + pdisc(p[0], p[1], 20, btn, "botones") + '<g transform="translate(' + p + ')" fill="none" stroke="' + sym + '" stroke-width="2.800" stroke-linejoin="round" stroke-linecap="round">' + marks[i] + '</g>'; }).join("")
      + holes + coqui(467.5, 299, 50, trim, u("f")) + '<rect x="451" y="332" width="33" height="8.500" rx="4" fill="' + ring + '" stroke="' + D + '" stroke-width="1.500"/>' + circ(467.5, 353, 2.5, 'fill="' + D + '"') + '</svg>';
  }
  function caption(c){ return c.foto ? "" : '<span class="cap">Ilustración orientativa con los colores de la creación</span>'; }
  window.picture = picture;
  window.caption = caption;
})();
