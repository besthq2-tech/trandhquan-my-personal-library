// A small street scene. All moving objects are vector elements.
function guest(x, y, i) {
  const shirt = ['#8c9adc', '#e9a05a', '#8ec2ab', '#ec8492', '#ffd677', '#9bb4d9'][i]
  const skin = ['#f3bd95', '#ae6847', '#ecab7f'][i % 3]
  return `<g transform="translate(${x} ${y})"><g class="guest" style="--delay:${-i * 0.63}s">
 <ellipse cy="1" rx="15" ry="3" fill="#6f413d" opacity=".17"/>
 <path d="M-6 -26L-7 -3H-12M4 -26L6 -3H2" stroke="#352b38" stroke-width="6" stroke-linejoin="round" fill="none"/>
 <path d="M-10 -21L-8 -42Q0 -51 9 -42L12 -21Z" fill="${shirt}" stroke="#352b38" stroke-width="1.7"/>
 <path d="M-9 -40L-14 -32L-19 -35" stroke="#352b38" stroke-width="3" fill="none" stroke-linecap="round"/>
 <path d="M-9 -54Q-8 -65 2 -63Q14 -61 8 -48L0 -43Q-10 -43 -9 -54" fill="${skin}" stroke="#352b38" stroke-width="1.5"/>
 <path d="M-10 -55Q-10 -68 4 -65Q16 -63 11 -47L${i % 2 ? '13 -39' : '3 -46'}L1 -57Z" fill="#352b38"/>
 <circle cx="-5" cy="-51" r="1.3" fill="#352b38"/>${i === 1 || i === 4 ? '<path d="M-14 -58H9Q7 -69 -1 -68Q-9 -67 -10 -60" fill="#f66c45" stroke="#352b38" stroke-width="1.4"/>' : ''}
 </g></g>`
}
function tree(x, y, scale) {
  return `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M0 0V-126" stroke="#543f3b" stroke-width="8"/>
 <g fill="#538674" stroke="#273d38" stroke-width="2"><circle cx="-16" cy="-100" r="32"/><circle cx="18" cy="-107" r="29"/><circle cy="-137" r="31"/></g>
 <path d="M0 -51V-133M0 -82L-24 -106M0 -96L18 -114" stroke="#243a36" stroke-width="3" fill="none" stroke-linecap="round"/></g>`
}
export function street() {
  return `<svg class="street" viewBox="0 0 560 233" role="img" aria-label="Quán cà phê Mộc và hàng khách thay đổi theo nhu cầu">
 <rect width="560" height="233" fill="#ffdda9"/>
 <circle cx="450" cy="55" r="32" fill="#fff4cd"/>
 <g fill="#f6bd8f"><path d="M0 202V90H46V63H116V200M355 196V84H416V118H482V62H541V87H560V211Z"/></g>
 <g fill="#d98b6f" opacity=".62">${[0, 1, 2, 3, 4].map((k) => `<path d="M${60 + k * 11} 72v17h6v-17ZM${485 + k * 11} 78v17h6v-17ZM${398 + k * 11} 126v17h6v-17Z"/>`).join('')}</g>
 <g class="cloud" fill="#fff5dc"><path d="M17 43Q19 30 36 32Q52 5 68 31Q95 30 93 43Z"/><path d="M372 65Q374 53 389 55Q405 31 416 53Q435 53 435 65Z"/></g>
 <rect y="184" width="560" height="49" fill="#f4cca5"/>
 <path d="M0 219H560" stroke="#ae7063" stroke-width="2"/>
 <path d="M5 223H98M188 223H355M440 223H550" stroke="#fff0ce" stroke-width="2"/>
 ${tree(516, 188, 0.86)}${tree(35, 192, 0.74)}
 <g stroke="#382d31" stroke-width="2.2" stroke-linejoin="round">
 <path fill="#bb5741" d="M111 40L128 27H345L381 50V190H111Z"/>
 <path fill="#fff2d7" d="M87 38H350V191H87Z"/>
 <rect x="80" y="31" width="277" height="10" rx="2" fill="#cc4e32"/>
 <path fill="#573933" d="M100 90H270V173H100Z"/>
 <path fill="#486961" d="M283 90H336V190H283Z"/>
 <path fill="#aecbb7" d="M290 103H329V157H290Z"/>
 <path d="M298 135L318 114M309 140L321 126" stroke="#fff6d9" stroke-width="3" opacity=".8"/>
 <path d="M291 165H301" stroke="#ffd870" stroke-linecap="round"/>
 <path d="M104 134H266M104 113H266" stroke="#b58063" stroke-width="3"/>
 ${Array.from({ length: 6 }, (_, i) => `<rect x="${112 + i * 14}" y="119" width="9" height="13" rx="1" fill="${i % 2 ? '#e2a166' : '#fff1ce'}" stroke-width="1.3"/>`).join('')}
 <g><circle cx="227" cy="132" r="13" fill="#efae7a"/><path d="M215 128Q224 115 238 125L241 135Q249 116 231 115Q212 111 215 128" fill="#382d31"/>
 <path d="M211 161V148Q224 138 244 148V161" fill="#fff4d6"/><path d="M219 145V160H235V145" fill="#cf5739"/>
 <path d="M211 122H237Q235 111 223 112Q216 113 215 122" fill="#ef8152"/><path d="M221 131V132M231 131V132M223 137q3 2 6 0" stroke-width="1.8" stroke-linecap="round"/></g>
 <path fill="#94b4ab" d="M121 159V138H170V159Z"/>
 <path d="M128 144H162M142 144V151"/>
 <path fill="#fff2d8" d="M181 145H196L194 158H183Z"/>
 <g class="steam" fill="none" stroke="#ffedce" stroke-linecap="round"><path d="M185 140q-5 -4 0 -8t0 -7M192 139q-4 -4 1 -7"/></g>
 <rect x="96" y="157" width="176" height="33" fill="#e47c56"/>
 <path d="M108 168H260M108 178H260" stroke="#c3533a" stroke-width="2"/>
 <rect x="92" y="155" width="184" height="7" rx="2" fill="#f9bc70"/>
 <path d="M86 76H351L365 99H72Z" fill="#fff5dd"/>
 ${Array.from({ length: 13 }, (_, i) => `<path fill="${i % 2 ? '#fff5dc' : '#e46240'}" d="M${86 + (i * 265) / 13} 76h${265 / 13}L${72 + ((i + 1) * 293) / 13} 99v4q-11 15 -22.54 0v-4Z" stroke-width="1.6"/>`).join('')}
 </g><text x="219" y="67" text-anchor="middle" style="font:700 25px 'Lora Variable',serif;letter-spacing:5px" fill="#74352c">MỘC</text>
 <path d="M130 57h28M275 57h28" stroke="#9f412c" stroke-width="2"/>
 <g transform="translate(69 173)"><path d="M-6 0Q-40 -27 -17 -19Q-6 -11 -6 0Q-21 -44 -3 -33Q2 -30 1 -6Q15 -41 22 -32Q29 -22 5 1Z" fill="#486f57" stroke="#2f4835" stroke-width="2"/><path d="M-16 -5H16L11 24H-11Z" fill="#df6545" stroke="#382d31" stroke-width="2"/></g>
 <g class="lineup">${[0, 1, 2, 3, 4, 5].map((i) => guest(258 + i * 45, 207 - (i % 2) * 5, i)).join('')}</g></svg>`
}
export function setCrowd(root, demand) {
  const visible = Math.min(6, Math.max(1, Math.round(demand / 1000)))
  root.querySelectorAll('.lineup>g').forEach((g, i) => (g.style.opacity = i < visible ? 1 : 0))
}
