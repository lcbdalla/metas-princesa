// Princesa original em SVG. A pose muda pelo atributo data-pose (ver estilo.css).
export const princesa = (pose = "parada") => `
<svg class="princesa" data-pose="${pose}" viewBox="0 0 300 410" aria-hidden="true">
<ellipse cx="150" cy="394" rx="84" ry="9" fill="#1d1140" opacity=".28"/>
<g class="corpo">
  <g class="cabelo-tras"><path fill="var(--cabelo)" d="M150 52C96 50 88 96 92 134c3 30-18 48-14 84 3 26 26 34 40 22 10 10 54 10 64 0 14 12 37 4 40-22 4-36-17-54-14-84 4-38-4-84-58-82Z"/>
  <path fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="4" stroke-linecap="round" d="M97 150c-2 26-12 42-9 66M203 150c2 26 12 42 9 66"/></g>
  <path fill="#fff" d="M128 380q-2 14 10 14t10-10zM172 380q2 14-10 14t-10-10z"/>
  <g class="saia">
    <path fill="var(--vestido)" d="M126 228q24 9 48 0c28 38 58 96 68 146q-10 14-26 6-14 14-32 4-16 12-34 2-18 10-34-2-18 10-32-4-16 8-26-6c10-50 40-108 68-146Z"/>
    <path fill="#fff" opacity=".28" d="M140 233q10 2 20 0c12 46 18 100 18 152q-12 8-28 1-16 7-28-1c0-52 6-106 18-152Z"/>
    <path fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" d="M108 268c-16 30-28 64-34 96M192 268c16 30 28 64 34 96"/>
    <g fill="#ffd76a"><circle cx="92" cy="336" r="4"/><circle cx="208" cy="336" r="4"/><circle cx="150" cy="300" r="4"/><circle cx="136" cy="346" r="4"/><circle cx="166" cy="346" r="4"/><circle cx="112" cy="300" r="3"/><circle cx="188" cy="300" r="3"/></g>
  </g>
  <path fill="var(--pele)" d="M140 146h20v26q-10 14-20 0z"/>
  <path fill="var(--vestido)" d="M118 180q14-10 20-4 12 14 24 0 6-6 20 4l-8 50q-24 10-48 0z"/>
  <path fill="#ffd76a" d="M125 224q25 10 50 0l1 10q-26 10-52 0z"/><path fill="#fff" d="m150 184 5 7-5 8-5-8z"/>
  <g class="cabeca">
    <path fill="var(--pele)" d="M104 106c0-34 20-48 46-48s46 14 46 48c0 32-22 52-46 52s-46-20-46-52Z"/>
    <circle cx="103" cy="116" r="7" fill="var(--pele)"/><circle cx="197" cy="116" r="7" fill="var(--pele)"/>
    <circle cx="103" cy="126" r="3" fill="#ffd76a"/><circle cx="197" cy="126" r="3" fill="#ffd76a"/>
    <ellipse cx="121" cy="133" rx="9" ry="5.5" fill="#ff7f9d" opacity=".45"/><ellipse cx="179" cy="133" rx="9" ry="5.5" fill="#ff7f9d" opacity=".45"/>
    <g class="olhos"><ellipse cx="130" cy="116" rx="8.5" ry="11" fill="#2d1b3d"/><ellipse cx="170" cy="116" rx="8.5" ry="11" fill="#2d1b3d"/>
      <path d="M125 121q5 6 10 0M165 121q5 6 10 0" stroke="#a86bd6" stroke-width="3" fill="none" stroke-linecap="round"/>
      <g fill="#fff"><circle cx="133" cy="111" r="3.4"/><circle cx="173" cy="111" r="3.4"/><circle cx="127" cy="119" r="1.6"/><circle cx="167" cy="119" r="1.6"/></g>
      <path d="M121 110l-6-4M123 106l-4-5M179 110l6-4M177 106l4-5" stroke="#2d1b3d" stroke-width="2.4" stroke-linecap="round"/></g>
    <g class="olhos-felizes" fill="none" stroke="#2d1b3d" stroke-width="4" stroke-linecap="round"><path d="M121 119q9-12 18 0M161 119q9-12 18 0"/></g>
    <path d="M122 98q8-5 15-1M163 97q7-4 15 1" stroke="var(--cabelo)" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M148 127q2 2 4 0" stroke="#b5674f" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path class="boca" d="M140 137q10 9 20 0" stroke="#b8405e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g class="boca-aberta"><path d="M138 135q12 3 24 0-1 16-12 16t-12-16Z" fill="#a52e50"/><path d="M143 147q7-5 14 0-3 4-7 4t-7-4Z" fill="#ff8fa6"/></g>
    <path fill="var(--cabelo)" d="M150 50c-40 0-54 28-51 66 8-6 14-18 17-30 20 0 40-6 52-18 4 18 14 36 33 48 3-38-11-66-51-66Z"/>
    <path d="M114 74q16-14 36-14" stroke="#fff" stroke-opacity=".25" stroke-width="5" fill="none" stroke-linecap="round"/>
    <g class="coroa"><path fill="#ffd76a" stroke="#e9a93a" stroke-width="2" stroke-linejoin="round" d="m117 58-7-32 20 14 20-28 20 28 20-14-7 32q-33-12-66 0Z"/>
      <circle cx="150" cy="12" r="5" fill="#ff8fb8"/><circle cx="110" cy="25" r="4" fill="#8fe3d2"/><circle cx="190" cy="25" r="4" fill="#8fe3d2"/><path d="m150 32 6 8-6 8-6-8z" fill="#ff5f95"/></g>
    <g class="p fone"><path d="M101 112C96 40 204 40 199 112" fill="none" stroke="#38c6c0" stroke-width="8" stroke-linecap="round"/><rect x="90" y="100" width="19" height="32" rx="9" fill="#38c6c0"/><rect x="191" y="100" width="19" height="32" rx="9" fill="#38c6c0"/></g>
  </g>
  <g class="braco e"><path d="M114 188 100 218" class="pele-traco"/><g class="ante"><path d="m100 218 4 30" class="pele-traco"/></g></g>
  <g class="braco d"><path d="m186 188 14 30" class="pele-traco"/><g class="ante">
    <g class="p varinha"><path d="m196 244-1 46" stroke="#fff3cf" stroke-width="5" stroke-linecap="round"/><path class="estrela" fill="#ffd76a" stroke="#f0ac35" stroke-width="2" stroke-linejoin="round" d="m195 282 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/></g>
    <g class="p cenoura"><path d="M187 252q9-8 18 0-2 28-9 40-7-12-9-40Z" fill="#ff8b3d"/><path d="M191 262h6M196 272h5" stroke="#d9651d" stroke-width="2" stroke-linecap="round"/><path d="M196 250q-12-6-14-16M196 250q0-10 1-19M196 250q10-6 13-15" stroke="#4fb56a" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <path d="m200 218-4 30" class="pele-traco"/></g></g>
  <path fill="var(--vestido)" stroke="#fff" stroke-opacity=".5" stroke-width="2" d="M100 190c-4-14 10-22 22-15q8 8 2 20-10 7-24-5ZM200 190c4-14-10-22-22-15q-8 8-2 20 10 7 24-5Z"/>
  <path class="p coracao" fill="#ff5f95" d="M150 236c-34-22-24-46-10-44q7 1 10 9 3-8 10-9c14-2 24 22-10 44Z"/>
</g></svg>`;

export const castelo = `
<svg class="castelo" viewBox="0 0 220 200" role="img" aria-label="Castelo com três torres: cada meta do dia acende uma">
<g class="muro"><path d="M20 200v-62h12v10h12v-10h12v10h108v-10h12v10h12v-10h12v62z"/><path d="M92 148V70h36v78z"/><path d="M26 140V96h32v44zM162 140V96h32v44z"/></g>
<path class="portao" d="M94 200v-24q16-22 32 0v24z"/>
<g class="torre a"><path class="telhado" d="M20 98 42 52l22 46z"/><path class="janela" d="M35 128v-14q7-10 14 0v14z"/></g>
<g class="torre v"><path class="telhado" d="m84 72 26-58 26 58z"/><path class="janela" d="M102 108V90q8-11 16 0v18z"/></g>
<g class="torre i"><path class="telhado" d="m156 98 22-46 22 46z"/><path class="janela" d="M171 128v-14q7-10 14 0v14z"/></g>
<g stroke-width="2"><path class="mastro" d="M42 52V36M110 14V0M178 52V36"/><path class="bandeira" d="m43 36 16 5-16 5zM111 0l18 6-18 6zM179 36l16 5-16 5z"/></g>
</svg>`;
