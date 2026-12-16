// Página-objeto: vitrine de loja com toldo listrado, vidro, manequins
// (um por PR) com etiqueta de preço = número do PR. HTML/CSS/JS inline.

import { JSON_DEMO } from "./demo.ts";

export function pagina(): string {
  return PAGINA.replace("__JSON_DEMO__", JSON_DEMO);
}

const PAGINA = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 777 · Preview Environments — a vitrine dos PRs</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family:Georgia,'Times New Roman',serif; color:#3d2c1e; background:#f3e9d7; }
  .loja { max-width:1120px; margin:26px auto 0; border:5px solid #7a1f1f; border-radius:10px;
          background:#fff7ed; box-shadow:0 14px 30px rgba(90,40,20,.25); overflow:hidden; }
  .toldo { height:64px; background:repeating-linear-gradient(90deg,#c92a2a 0 52px,#fff7ed 52px 104px);
           border-bottom:5px solid #7a1f1f; position:relative; }
  .toldo::after { content:""; position:absolute; left:0; right:0; bottom:-16px; height:16px;
           background:radial-gradient(circle at 26px -4px, transparent 20px, #7a1f1f 21px);
           background-size:52px 16px; }
  .letreiro { text-align:center; padding:30px 20px 4px; }
  .letreiro h1 { margin:0; font-size:34px; color:#7a1f1f; letter-spacing:.02em; }
  .letreiro h1 small { display:block; font-size:13px; letter-spacing:.32em; color:#b08968; }
  .letreiro p { margin:6px 0 0; font-style:italic; color:#5c4a3a; }
  .vidro { margin:20px 26px 8px; border:4px solid #8a6d4f; border-radius:8px; position:relative;
           background:linear-gradient(115deg,#fdf3e0 0 55%,#f7e3c3 55% 62%,#fdf3e0 62% 100%);
           padding:26px 18px 14px; }
  .prontidao { position:absolute; top:12px; right:14px; background:#7a1f1f; color:#fff7ed;
               border-radius:50%; width:92px; height:92px; text-align:center; transform:rotate(8deg);
               box-shadow:0 6px 12px rgba(90,40,20,.35); padding-top:16px; }
  .prontidao b { font-size:30px; display:block; line-height:1; }
  .prontidao span { font-size:10px; letter-spacing:.14em; text-transform:uppercase; }
  .manequins { display:flex; gap:14px; flex-wrap:wrap; justify-content:center; min-height:230px; }
  .manequim { width:128px; text-align:center; }
  .cabeca { width:34px; height:34px; border-radius:50%; margin:0 auto; border:4px solid #8a6d4f;
            background:#ffe8cc; }
  .corpo { width:14px; height:74px; margin:2px auto 0; border-radius:7px; }
  .bracos { height:10px; border-radius:5px; margin:-56px 8px 0; }
  .pernas { display:flex; justify-content:center; gap:16px; margin-top:44px; }
  .pernas i { width:11px; height:52px; border-radius:6px; display:block; }
  .pedestal { height:16px; background:#8a6d4f; border-radius:4px; margin-top:4px; }
  .etiqueta { display:inline-block; margin-top:8px; background:#fff; border:2px dashed #c92a2a;
              color:#7a1f1f; padding:2px 10px; border-radius:4px; font-weight:bold; transform:rotate(-3deg); }
  .estado { font-size:12px; text-transform:uppercase; letter-spacing:.12em; margin-top:4px; }
  .pronta .corpo,.pronta .bracos,.pronta .pernas i { background:#2f9e44; }
  .buildando .corpo,.buildando .bracos,.buildando .pernas i { background:#1971c2; }
  .expirando .corpo,.expirando .bracos,.expirando .pernas i { background:#f08c00; }
  .falhou .corpo,.falhou .bracos,.falhou .pernas i { background:#c92a2a; }
  .expirada { opacity:.45; } .expirada .corpo,.expirada .bracos,.expirada .pernas i { background:#868e96; }
  .falhou { transform:rotate(-7deg); }
  main { max-width:1120px; margin:0 auto; padding:24px 8px 50px; display:grid;
         grid-template-columns:1fr 1fr; gap:24px; }
  @media (max-width:900px){ main{grid-template-columns:1fr;} }
  section { background:#fffaf0; border:2px solid #d9c39a; border-radius:12px; padding:18px 20px; }
  h2 { margin:0 0 10px; font-size:18px; color:#7a1f1f; }
  textarea { width:100%; height:250px; font-family:"Courier New",monospace; font-size:12.5px;
             border:1px solid #b08968; border-radius:8px; padding:10px; background:#fffdf7; }
  button { margin-top:10px; background:#7a1f1f; color:#fff7ed; border:none; padding:10px 22px;
           font-family:inherit; font-size:16px; border-radius:8px; cursor:pointer; }
  button:hover { background:#a61e1e; }
  ul { list-style:none; margin:0; padding:0; }
  li { padding:9px 12px; margin-bottom:9px; border-radius:8px; background:#f7ecd9;
       border-left:8px solid #2f9e44; font-size:14.5px; word-break:break-all; }
  li.falhou { border-color:#c92a2a; } li.expirada { border-color:#868e96; }
  li.expirando { border-color:#f08c00; } li.buildando { border-color:#1971c2; }
  .selo { font-weight:bold; text-transform:uppercase; font-size:12px; letter-spacing:.1em; }
  footer { text-align:center; padding:0 24px 34px; color:#8a6d4f; font-size:14px; }
</style>
</head>
<body>
<div class="loja">
  <div class="toldo"></div>
  <div class="letreiro">
    <h1><small>ARA 777 · ENGENHARIA &amp; QUALIDADE</small>Preview Environments</h1>
    <p>Cada PR ganha sua vitrine: manequim vestido, etiqueta com o número e luz acesa até expirar.</p>
  </div>
  <div class="vidro">
    <div class="prontidao"><b id="prontidao">–</b><span>prontidão</span></div>
    <div class="manequins" id="manequins"></div>
  </div>
  <p id="veredito" style="text-align:center;font-style:italic;color:#7a1f1f;padding:0 20px 16px"></p>
</div>
<main>
  <section>
    <h2>🧾 Livro de encomendas (JSON das prévias)</h2>
    <textarea id="entrada">__JSON_DEMO__</textarea>
    <button id="arrumar">Arrumar a vitrine</button>
    <p id="erro" style="color:#c92a2a"></p>
  </section>
  <section>
    <h2>🏷️ Etiquetas da vitrine</h2>
    <ul id="lista"></ul>
  </section>
</main>
<footer>URLs fictícias e locais (.preview.localhost): nenhum site real é publicado.
Servidor só em 127.0.0.1:7770, sem rede, sem telemetria.</footer>
<script>
function mostrar(r) {
  document.getElementById('prontidao').textContent = r.prontidao;
  document.getElementById('veredito').textContent = r.veredito +
    ' · ' + r.comentariosAbertos + ' comentários de revisão abertos.';
  const vitrine = document.getElementById('manequins');
  vitrine.innerHTML = '';
  const ul = document.getElementById('lista');
  ul.innerHTML = '';
  for (const p of r.previews) {
    const m = document.createElement('div');
    m.className = 'manequim ' + p.estado;
    m.innerHTML = '<div class="cabeca"></div><div class="corpo"></div><div class="bracos"></div>' +
      '<div class="pernas"><i></i><i></i></div><div class="pedestal"></div>' +
      '<span class="etiqueta">PR #' + p.pr + '</span><div class="estado">' + p.estado + '</div>';
    vitrine.appendChild(m);
    const li = document.createElement('li');
    li.className = p.estado;
    li.innerHTML = '<span class="selo">' + p.estado + '</span> <b>PR #' + p.pr + ' ' + p.titulo +
      '</b> (' + p.autor + ')<br>' + p.url + '<br>expira em ' +
      p.horasRestantes.toFixed(1).replace('.', ',') + 'h · ' + p.comentarios +
      ' comentários<br>→ ' + p.acao;
    ul.appendChild(li);
  }
}
fetch('/api/demo').then(r => r.json()).then(mostrar);
document.getElementById('arrumar').addEventListener('click', async () => {
  const erro = document.getElementById('erro');
  erro.textContent = '';
  const resp = await fetch('/api/analisar', { method: 'POST', body: document.getElementById('entrada').value });
  const dados = await resp.json();
  if (!resp.ok) { erro.textContent = dados.erro || 'JSON inválido'; return; }
  mostrar(dados);
});
</script>
</body>
</html>
`;
