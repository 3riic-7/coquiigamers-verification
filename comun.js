// Lo que comparten todas las páginas: el menú fino al subir y copiar un texto.
{
  // El menú vuelve en una cabecera fina al subir un poco. No sale con la cabecera de siempre a la vista ni mientras se vea en la pantalla cualquier parte de la sección del configurador.
  { const fina = document.getElementById("fina"), config = document.getElementById("encargar"), cabecera = document.querySelector(".brandbar"); let y = scrollY, subido = 0;
    const mirar = () => { const nuevo = Math.max(0, Math.min(scrollY, document.documentElement.scrollHeight - innerHeight)), d = nuevo - y, c = config && config.getBoundingClientRect(); y = nuevo;
      if (d) subido = d < 0 ? Math.max(0, subido) - d : Math.min(0, subido) - d; // lo que se lleva subiendo o, en negativo, bajando
      const cabe = cabecera.getBoundingClientRect().bottom < 0 && !(c && c.top < innerHeight && c.bottom > 0);
      if (!cabe || subido < -8) fina.classList.remove("sale"); else if (subido > 24) fina.classList.add("sale"); };
    addEventListener("scroll", mirar, { passive: true }); addEventListener("resize", mirar); }
}
const copiarAntiguo = t => { const a = document.createElement("textarea"); a.value = t; a.style.cssText = "position:fixed;opacity:0"; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (e) {} a.remove(); return ok; };
const copiar = async (t, donde, si, no) => { let ok = true; try { await navigator.clipboard.writeText(t); } catch { ok = copiarAntiguo(t); } donde.textContent = ok ? si : no; };
