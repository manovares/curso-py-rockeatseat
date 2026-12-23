{
const $ = (s, el = document) => el.querySelector(s);
const brl = c => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const produto = id => PRODUTOS.find(p => p.id === id);
const tamanhos = p => MEDIDAS[p.tipo] ? Object.keys(MEDIDAS[p.tipo]) : ["Único"];
const imagem = (p, cor) => `img/${p.id}-${cor}.webp`;
const LIMITE = 10;

const guarda = {
  ler(k, padrao) { try { return JSON.parse(localStorage.getItem(k)) ?? padrao } catch { return padrao } },
  gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* navegação privada */ } },
};

/* ---------- avisos ---------- */
let relogio;
function avisar(texto, acao, fn) {
  const t = $("#toast");
  // Com a gaveta aberta, só o que está dentro do dialog recebe cliques.
  ($("#sacola").open ? $("#sacola") : document.body).append(t);
  $("span", t).textContent = texto;
  const b = $("button", t);
  b.hidden = !acao;
  b.textContent = acao || "";
  b.onclick = () => { t.hidden = true; fn() };
  t.hidden = false;
  clearTimeout(relogio);
  relogio = setTimeout(() => t.hidden = true, 6000);
}
async function copiar(texto, ok) {
  try { await navigator.clipboard.writeText(texto); avisar(ok) }
  catch { avisar("O navegador bloqueou a cópia. Selecione o texto e copie manualmente.") }
}

/* ---------- vitrine ---------- */
const card = p => `<li class="item">
  <div class="foto"><img src="${imagem(p, p.cores[0])}" alt="${p.nome}, cor ${CORES[p.cores[0]].nome.toLowerCase()}" width="1000" height="1100" loading="lazy"></div>
  <h3><a href="#${p.id}">${p.nome}</a></h3>
  <div class="linha"><span>${PASSAGENS[p.passagem].ref}</span><strong>${brl(p.preco)}</strong></div></li>`;

let filtro = "Tudo";
function vitrine() {
  $("#filtros").innerHTML = ["Tudo", ...new Set(PRODUTOS.map(p => p.tipo))]
    .map(t => `<button type="button" data-tipo="${t}" aria-pressed="${t === filtro}">${t}</button>`).join("");
  $("#grade").innerHTML = PRODUTOS.filter(p => filtro === "Tudo" || p.tipo === filtro).map(card).join("");
}
$("#filtros").addEventListener("click", e => {
  const b = e.target.closest("[data-tipo]");
  if (!b) return;
  filtro = b.dataset.tipo;
  vitrine();
  $(`[data-tipo="${filtro}"]`).focus();
});

/* ---------- palavra ---------- */
let lendo = "lucas154";
function palavra() {
  const v = PASSAGENS[lendo];
  $("#refs").innerHTML = Object.entries(PASSAGENS)
    .map(([k, x]) => `<button type="button" data-ref="${k}" aria-pressed="${k === lendo}">${x.ref}</button>`).join("");
  $("#verso").textContent = v.texto;
  $("#nota").textContent = v.nota;
  $("#compartilhar").href = "https://wa.me/?text=" + encodeURIComponent(`"${v.texto}"\n${v.ref}`);
  const pecas = PRODUTOS.filter(p => p.passagem === lendo);
  $("#pecas-ref").innerHTML = "Peças com esta passagem: " + pecas.map(p => `<a href="#${p.id}">${p.nome}</a>`).join("");
}
$("#refs").addEventListener("click", e => {
  const b = e.target.closest("[data-ref]");
  if (!b) return;
  lendo = b.dataset.ref;
  palavra();
  $(`[data-ref="${lendo}"]`).focus();
});
$("#copiar-verso").addEventListener("click", () =>
  copiar(`"${PASSAGENS[lendo].texto}"\n${PASSAGENS[lendo].ref}`, "Passagem copiada."));

/* ---------- produto ---------- */
function paginaProduto(p) {
  const v = PASSAGENS[p.passagem], tam = tamanhos(p), med = MEDIDAS[p.tipo];
  const outros = [...PRODUTOS.filter(o => o !== p && o.passagem === p.passagem), ...PRODUTOS.filter(o => o !== p && o.passagem !== p.passagem)].slice(0, 3);
  $("#produto").innerHTML = `<div class="dentro">
  <a class="volta" href="#loja">Voltar para a loja</a>
  <div class="ficha">
    <div class="foto"><img id="foto" src="${imagem(p, p.cores[0])}" alt="" width="1000" height="1100"></div>
    <form id="compra" novalidate>
      <h1 tabindex="-1">${p.nome}</h1>
      <p class="valor">${brl(p.preco)}</p>
      <p>${p.descricao}</p>
      <fieldset><legend>Cor</legend><div class="opcoes">${p.cores.map((c, i) =>
        `<label><input type="radio" name="cor" value="${c}" ${i ? "" : "checked"}><i class="cor" style="background:${CORES[c].hex}"></i>${CORES[c].nome}</label>`).join("")}</div></fieldset>
      <fieldset><legend>Tamanho</legend><div class="opcoes">${tam.map(t =>
        `<label><input type="radio" name="tam" value="${t}" ${tam.length === 1 ? "checked" : ""}>${t}</label>`).join("")}</div>
        <p class="erro" id="erro-tam" role="alert" hidden>Escolha um tamanho para adicionar à sacola.</p></fieldset>
      <button class="botao comprar">Adicionar à sacola</button>
      <figure class="trecho"><blockquote>${v.texto}</blockquote><figcaption><cite>${v.ref}</cite></figcaption></figure>
      ${med ? `<details><summary>Medidas em centímetros</summary><table><thead><tr><th>Tamanho</th><th>Largura</th><th>Comprimento</th></tr></thead><tbody>${
        tam.map(t => `<tr><td>${t}</td><td>${med[t][0]}</td><td>${med[t][1]}</td></tr>`).join("")}</tbody></table></details>` : ""}
      ${LOJA.demonstracao ? `<p class="aviso">Preço${med ? " e medidas" : ""} de exemplo.</p>` : ""}
    </form>
  </div>
  <section class="junto"><h2>Veja também</h2><ul class="grade">${outros.map(card).join("")}</ul></section></div>`;
  const f = $("#compra");
  const pinta = () => {
    $("#foto").src = imagem(p, f.cor.value);
    $("#foto").alt = `${p.nome}, cor ${CORES[f.cor.value].nome.toLowerCase()}`;
  };
  pinta();
  f.addEventListener("change", () => { pinta(); if (f.tam.value) $("#erro-tam").hidden = true });
  f.addEventListener("submit", e => {
    e.preventDefault();
    if (!f.tam.value) { $("#erro-tam").hidden = false; $("[name=tam]", f).focus(); return }
    adicionar(p.id, f.cor.value, f.tam.value);
  });
}

/* ---------- rotas: #id-do-produto abre a peça, o resto é seção da home ---------- */
function rota(e) {
  const h = location.hash.slice(1), p = produto(h);
  if ($("#sacola").open) $("#sacola").close();
  const vinhaDeProduto = !$("#produto").hidden;
  $("#home").hidden = !!p;
  $("#produto").hidden = !p;
  document.title = p ? `${p.nome} | Agnus Club` : "Agnus Club";
  if (p) {
    paginaProduto(p);
    scrollTo({ top: 0, behavior: "instant" });
    if (e) $("#produto h1").focus({ preventScroll: true });
  } else if (vinhaDeProduto) {
    const alvo = h && document.getElementById(h);
    alvo ? alvo.scrollIntoView({ behavior: "instant" }) : scrollTo({ top: 0, behavior: "instant" });
  }
}
addEventListener("hashchange", rota);

/* ---------- sacola ---------- */
const mesma = (a, b) => a.id === b.id && a.cor === b.cor && a.tam === b.tam;
// Descarta itens salvos que saíram do catálogo.
let sacola = [guarda.ler("agnus-sacola", [])].flat().filter(i => {
  const p = i && produto(i.id);
  return p && p.cores.includes(i.cor) && tamanhos(p).includes(i.tam) && Number.isInteger(i.qtd) && i.qtd > 0 && i.qtd <= LIMITE;
});
let etapa = "itens";
const total = () => sacola.reduce((s, i) => s + produto(i.id).preco * i.qtd, 0);
const descreve = i => `${CORES[i.cor].nome}, ${i.tam === "Único" ? "tamanho único" : "tamanho " + i.tam}`;

function desenhar() {
  guarda.gravar("agnus-sacola", sacola);
  const n = sacola.reduce((s, i) => s + i.qtd, 0);
  $("#conta").textContent = n;
  $("#abrir").setAttribute("aria-label", `Abrir sacola, ${n} ${n === 1 ? "peça" : "peças"}`);
  if (!n) etapa = "itens";
  const dados = etapa === "dados";
  $("#titulo-sacola").textContent = dados ? "Seus dados" : "Sacola";
  $("#itens").hidden = dados;
  $("#dados").hidden = !dados;
  $("#pe-sacola").hidden = !n;
  $("#voltar-itens").hidden = !dados;
  $("#total").textContent = brl(total());
  $("#avancar").textContent = !dados ? "Continuar" : LOJA.whatsapp ? "Enviar pedido pelo WhatsApp" : "Copiar pedido";
  $("#frete").textContent = !dados ? "Frete combinado no atendimento."
    : LOJA.whatsapp ? "Pagamento e frete são combinados na conversa. Nada é cobrado aqui."
    : "Cole o pedido na conversa com a loja. Nada é cobrado aqui.";
  $("#itens").innerHTML = n ? sacola.map((i, k) => {
    const p = produto(i.id);
    return `<li class="sac"><div class="foto"><img src="${imagem(p, i.cor)}" alt=""></div><div>
      <h3>${p.nome}</h3><p class="pq">${descreve(i)}</p>
      <div class="linha"><div class="qtd"><button type="button" data-k="${k}" data-d="-1" aria-label="Diminuir ${p.nome}" ${i.qtd === 1 ? "disabled" : ""}>−</button><span>${i.qtd}</span><button type="button" data-k="${k}" data-d="1" aria-label="Aumentar ${p.nome}" ${i.qtd === LIMITE ? "disabled" : ""}>+</button></div>
      <strong>${brl(p.preco * i.qtd)}</strong></div>
      <button type="button" class="tira" data-k="${k}" data-d="0">Remover</button></div></li>`;
  }).join("") : `<li class="vazia"><svg viewBox="0 0 1024 701" aria-hidden="true"><use href="#cordeiro"/></svg><h3>Sua sacola está vazia</h3><p>Escolha uma peça e a passagem dela vai junto.</p><button type="button" class="botao" data-loja>Ver a loja</button></li>`;
}
function abrir() { etapa = "itens"; desenhar(); $("#toast").hidden = true; if (!$("#sacola").open) $("#sacola").showModal() }
function adicionar(id, cor, tam) {
  const novo = { id, cor, tam, qtd: 1 }, ja = sacola.find(i => mesma(i, novo));
  if (ja && ja.qtd === LIMITE) { avisar(`O limite é de ${LIMITE} unidades por peça.`); return }
  ja ? ja.qtd++ : sacola.push(novo);
  abrir();
}
$("#abrir").addEventListener("click", abrir);
$("#fechar").addEventListener("click", () => $("#sacola").close());
$("#sacola").addEventListener("click", e => {
  if (e.target === $("#sacola")) return $("#sacola").close();
  if (e.target.closest("[data-loja]")) {
    $("#sacola").close();
    if (location.hash === "#loja") $("#loja").scrollIntoView(); else location.hash = "loja";
    return;
  }
  const b = e.target.closest("[data-k]");
  if (!b) return;
  const k = +b.dataset.k, d = +b.dataset.d;
  if (d) {
    sacola[k].qtd += d;
    desenhar();
    const mesmo = $(`[data-k="${k}"][data-d="${d}"]`);
    (mesmo.disabled ? $(`[data-k="${k}"][data-d="${-d}"]`) : mesmo).focus();
  } else {
    const [fora] = sacola.splice(k, 1);
    desenhar();
    $("#fechar").focus();
    avisar(`${produto(fora.id).nome} saiu da sacola.`, "Desfazer", () => {
      // A mesma peça pode ter sido adicionada de novo nesse meio tempo.
      const ja = sacola.find(i => mesma(i, fora));
      ja ? ja.qtd = Math.min(LIMITE, ja.qtd + fora.qtd) : sacola.splice(k, 0, fora);
      desenhar();
    });
  }
});

/* ---------- fechamento ---------- */
const form = $("#dados");
$("#cartao").innerHTML = `<option value="">Sem cartão</option>` + Object.entries(PASSAGENS).map(([k, v]) => `<option value="${k}">${v.ref}</option>`).join("");
// O rascunho fica só nesta aba e some quando ela fecha.
const campos = [...form.elements].filter(c => c.id);
try { const r = JSON.parse(sessionStorage.getItem("agnus-dados") || "{}"); campos.forEach(c => { if (r[c.id]) c.value = r[c.id] }) } catch { /* sem rascunho */ }
form.addEventListener("input", () => {
  try { sessionStorage.setItem("agnus-dados", JSON.stringify(Object.fromEntries(campos.map(c => [c.id, c.value])))) } catch { /* sem rascunho */ }
});
$("#cep").addEventListener("input", e => {
  const d = e.target.value.replace(/\D/g, "").slice(0, 8);
  e.target.value = d.length > 5 ? d.slice(0, 5) + "-" + d.slice(5) : d;
});
$("#voltar-itens").addEventListener("click", () => { etapa = "itens"; desenhar(); $("#avancar").focus() });

function pedido() {
  const v = id => $("#" + id).value.trim(), cartao = PASSAGENS[v("cartao")];
  return ["Olá! Quero fazer um pedido na Agnus Club.", "",
    ...sacola.map(i => `${i.qtd}x ${produto(i.id).nome} (${descreve(i)}): ${brl(produto(i.id).preco * i.qtd)}`),
    `Subtotal: ${brl(total())}, sem frete`, "",
    `Nome: ${v("nome")}`, `CEP: ${v("cep")}`, `Endereço: ${v("endereco")}`, `Pagamento: ${v("pagamento")}`,
    ...(cartao ? [`Cartão com a passagem: ${cartao.ref}`] : []),
    ...(v("obs") ? [`Observação: ${v("obs")}`] : [])].join("\n");
}
form.addEventListener("submit", e => { e.preventDefault(); $("#avancar").click() });
$("#avancar").addEventListener("click", () => {
  if (etapa === "itens") { etapa = "dados"; desenhar(); $("#nome").focus(); return }
  if (!form.reportValidity()) return;
  if (!LOJA.whatsapp) { copiar(pedido(), "Pedido copiado."); return }
  // Um link de verdade abre o WhatsApp onde window.open é bloqueado.
  const a = Object.assign(document.createElement("a"), { href: `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(pedido())}`, target: "_blank", rel: "noopener" });
  document.body.append(a); a.click(); a.remove();
});

$("#rebanho").innerHTML = `<svg viewBox="0 0 1024 701"><use href="#cordeiro"/></svg>`.repeat(99);
$("#aviso-loja").hidden = !LOJA.demonstracao;
vitrine(); palavra(); desenhar(); rota();
// O conteúdo acima nasce por script: refaz o salto para a seção do link.
if (location.hash && !produto(location.hash.slice(1))) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
