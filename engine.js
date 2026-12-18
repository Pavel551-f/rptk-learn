const DIAGRAMS = {
  resultant: `
    <svg width="260" height="92" viewBox="0 0 260 92" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="68" x2="115" y2="24" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="115,24 104,24 109,34" fill="#1cb0f6" />
      <text x="58" y="34" font-size="13" font-weight="bold" fill="#0c5d85">F₁</text>
      <line x1="25" y1="68" x2="130" y2="68" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="130,68 120,63 120,73" fill="#1cb0f6" />
      <text x="82" y="83" font-size="13" font-weight="bold" fill="#0c5d85">F₂</text>
      <line x1="25" y1="68" x2="130" y2="24" stroke="#7e22ce" stroke-width="3" stroke-dasharray="5,3" />
      <polygon points="130,24 119,24 123,33" fill="#7e22ce" />
      <text x="136" y="46" font-size="14" font-weight="bold" fill="#7e22ce">R = F₁ + F₂</text>
      <circle cx="25" cy="68" r="4" fill="#3c3c3c" />
    </svg>
  `,
  supports: `
    <svg width="270" height="96" viewBox="0 0 270 96" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="16" x2="80" y2="16" stroke="#3c3c3c" stroke-width="3" />
      <line x1="50" y1="16" x2="50" y2="72" stroke="#5c606a" stroke-width="2" />
      <line x1="50" y1="50" x2="50" y2="25" stroke="#58cc02" stroke-width="3" />
      <polygon points="50,25 45,34 55,34" fill="#58cc02" />
      <text x="60" y="40" font-size="13" font-weight="bold" fill="#46a302">T</text>
      <text x="22" y="86" font-size="12" font-weight="bold" fill="#5c606a">Нить → T</text>
      <line x1="125" y1="74" x2="185" y2="74" stroke="#3c3c3c" stroke-width="3" />
      <circle cx="155" cy="66" r="7" fill="#fff" stroke="#3c3c3c" stroke-width="2.5" />
      <line x1="155" y1="58" x2="155" y2="24" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="155,24 150,33 160,33" fill="#1cb0f6" />
      <text x="164" y="38" font-size="13" font-weight="bold" fill="#0c5d85">N</text>
      <text x="120" y="90" font-size="12" font-weight="bold" fill="#5c606a">Шарнир → N</text>
      <line x1="220" y1="22" x2="220" y2="76" stroke="#3c3c3c" stroke-width="3" />
      <line x1="220" y1="50" x2="252" y2="50" stroke="#a855f7" stroke-width="2.5" />
      <polygon points="252,50 244,45 244,55" fill="#a855f7" />
      <text x="236" y="43" font-size="12" font-weight="bold" fill="#7e22ce">X</text>
      <line x1="220" y1="50" x2="220" y2="20" stroke="#a855f7" stroke-width="2.5" />
      <polygon points="220,20 215,28 225,28" fill="#a855f7" />
      <text x="227" y="24" font-size="12" font-weight="bold" fill="#7e22ce">Y</text>
    </svg>
  `,
  projections: `
    <svg width="260" height="96" viewBox="0 0 260 96" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="74" x2="225" y2="74" stroke="#3c3c3c" stroke-width="2" />
      <text x="230" y="78" font-size="13" font-weight="bold">X</text>
      <line x1="30" y1="74" x2="30" y2="14" stroke="#3c3c3c" stroke-width="2" />
      <text x="25" y="10" font-size="13" font-weight="bold">Y</text>
      <line x1="30" y1="74" x2="165" y2="24" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="165,24 154,23 158,33" fill="#1cb0f6" />
      <text x="102" y="38" font-size="13" font-weight="bold" fill="#0c5d85">F</text>
      <line x1="165" y1="24" x2="165" y2="74" stroke="#9ca3af" stroke-width="1.5" stroke-dasharray="4,3" />
      <line x1="30" y1="74" x2="165" y2="74" stroke="#58cc02" stroke-width="3.5" />
      <text x="82" y="90" font-size="12" font-weight="bold" fill="#46a302">Fx = F·cos α</text>
      <text x="172" y="54" font-size="12" font-weight="bold" fill="#7e22ce">Fy</text>
    </svg>
  `,
  moment: `
    <svg width="260" height="96" viewBox="0 0 260 96" xmlns="http://www.w3.org/2000/svg">
      <line x1="25" y1="62" x2="235" y2="26" stroke="#9ca3af" stroke-width="1.5" stroke-dasharray="5,4" />
      <line x1="85" y1="52" x2="165" y2="38" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="165,38 154,35 156,45" fill="#1cb0f6" />
      <text x="122" y="30" font-size="13" font-weight="bold" fill="#0c5d85">F</text>
      <circle cx="115" cy="80" r="4" fill="#a855f7" />
      <text x="109" y="93" font-size="13" font-weight="bold" fill="#7e22ce">O</text>
      <line x1="115" y1="80" x2="110" y2="47" stroke="#ff9600" stroke-width="2.5" />
      <text x="118" y="67" font-size="13" font-weight="bold" fill="#d97706">h</text>
    </svg>
  `,
  couple: `
    <svg width="260" height="96" viewBox="0 0 260 96" xmlns="http://www.w3.org/2000/svg">
      <line x1="55" y1="24" x2="195" y2="24" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="195,24 185,19 185,29" fill="#1cb0f6" />
      <text x="202" y="28" font-size="13" font-weight="bold" fill="#0c5d85">F</text>
      <line x1="195" y1="68" x2="55" y2="68" stroke="#a855f7" stroke-width="3" />
      <polygon points="55,68 65,63 65,73" fill="#a855f7" />
      <text x="36" y="72" font-size="13" font-weight="bold" fill="#7e22ce">F</text>
      <line x1="125" y1="24" x2="125" y2="68" stroke="#ff9600" stroke-width="2" stroke-dasharray="4,3" />
      <text x="132" y="50" font-size="13" font-weight="bold" fill="#d97706">d</text>
      <path d="M 160 36 A 14 14 0 1 1 146 36" fill="none" stroke="#46a302" stroke-width="2" />
      <text x="148" y="20" font-size="11" font-weight="bold" fill="#46a302">M = ±F·d</text>
    </svg>
  `,
  loads: `
    <svg width="275" height="102" viewBox="0 0 275 102" xmlns="http://www.w3.org/2000/svg">
      <line x1="15" y1="66" x2="115" y2="66" stroke="#3c3c3c" stroke-width="3" />
      <line x1="65" y1="20" x2="65" y2="62" stroke="#ff4b4b" stroke-width="3" />
      <polygon points="65,62 60,52 70,52" fill="#ff4b4b" />
      <text x="72" y="34" font-size="13" font-weight="bold" fill="#c92a2a">F</text>
      <text x="20" y="88" font-size="11" font-weight="bold" fill="#555">Сосредоточенная</text>
      <line x1="145" y1="66" x2="255" y2="66" stroke="#3c3c3c" stroke-width="3" />
      <line x1="145" y1="32" x2="255" y2="32" stroke="#1cb0f6" stroke-width="2" />
      <line x1="155" y1="32" x2="155" y2="62" stroke="#1cb0f6" stroke-width="1.8" />
      <polygon points="155,62 152,56 158,56" fill="#1cb0f6" />
      <line x1="180" y1="32" x2="180" y2="62" stroke="#1cb0f6" stroke-width="1.8" />
      <polygon points="180,62 177,56 183,56" fill="#1cb0f6" />
      <line x1="205" y1="32" x2="205" y2="62" stroke="#1cb0f6" stroke-width="1.8" />
      <polygon points="205,62 202,56 208,56" fill="#1cb0f6" />
      <line x1="230" y1="32" x2="230" y2="62" stroke="#1cb0f6" stroke-width="1.8" />
      <polygon points="230,62 227,56 233,56" fill="#1cb0f6" />
      <text x="192" y="25" font-size="12" font-weight="bold" fill="#0c5d85">q (кН/м)</text>
      <text x="155" y="88" font-size="11" font-weight="bold" fill="#555">Q = q · l</text>
    </svg>
  `,
  centroid: `
    <svg width="260" height="106" viewBox="0 0 260 106" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="84" x2="230" y2="84" stroke="#3c3c3c" stroke-width="2" />
      <polygon points="230,84 222,80 222,88" fill="#3c3c3c" />
      <text x="234" y="88" font-size="12" font-weight="bold">x</text>
      <line x1="30" y1="84" x2="30" y2="14" stroke="#3c3c3c" stroke-width="2" />
      <polygon points="30,14 26,22 34,22" fill="#3c3c3c" />
      <text x="18" y="18" font-size="12" font-weight="bold">y</text>
      <rect x="45" y="34" width="90" height="50" fill="#e9d5ff" stroke="#7e22ce" stroke-width="2" />
      <rect x="135" y="54" width="55" height="30" fill="#dbeafe" stroke="#1cb0f6" stroke-width="2" />
      <circle cx="90" cy="59" r="3.5" fill="#7e22ce" />
      <text x="84" y="52" font-size="11" font-weight="bold" fill="#7e22ce">C₁</text>
      <circle cx="162" cy="69" r="3.5" fill="#0c5d85" />
      <text x="156" y="63" font-size="11" font-weight="bold" fill="#0c5d85">C₂</text>
      <circle cx="115" cy="63" r="4" fill="#ff4b4b" />
      <text x="121" y="75" font-size="12" font-weight="bold" fill="#c92a2a">C</text>
    </svg>
  `,
  task1: `
    <svg width="280" height="150" viewBox="0 0 280 150" xmlns="http://www.w3.org/2000/svg">
      <line x1="35" y1="120" x2="245" y2="120" stroke="#3c3c3c" stroke-width="2" />
      <polygon points="245,120 237,116 237,124" fill="#3c3c3c" />
      <text x="249" y="124" font-size="13" font-weight="bold" fill="#3c3c3c">x</text>
      <line x1="140" y1="132" x2="140" y2="16" stroke="#3c3c3c" stroke-width="2" />
      <polygon points="140,16 136,24 144,24" fill="#3c3c3c" />
      <text x="126" y="22" font-size="13" font-weight="bold" fill="#3c3c3c">y</text>
      <circle cx="140" cy="120" r="4" fill="#3c3c3c" />
      <text x="136" y="137" font-size="13" font-weight="bold" fill="#3c3c3c">A</text>
      <line x1="140" y1="120" x2="72" y2="52" stroke="#1cb0f6" stroke-width="3" />
      <polygon points="72,52 75,62 82,55" fill="#1cb0f6" />
      <text x="64" y="46" font-size="14" font-weight="bold" fill="#0c5d85">F</text>
      <path d="M 105 120 A 35 35 0 0 1 115 95" fill="none" stroke="#777" stroke-width="1.5" />
      <text x="82" y="108" font-size="12" font-weight="bold" fill="#555">45°</text>
      <line x1="140" y1="120" x2="168" y2="62" stroke="#a855f7" stroke-width="3" />
      <polygon points="168,62 160,68 169,72" fill="#a855f7" />
      <text x="150" y="80" font-size="14" font-weight="bold" fill="#7e22ce">Q</text>
      <path d="M 140 85 A 35 35 0 0 1 157 89" fill="none" stroke="#777" stroke-width="1.5" />
      <text x="144" y="55" font-size="12" font-weight="bold" fill="#555">30°</text>
      <line x1="140" y1="120" x2="215" y2="77" stroke="#58cc02" stroke-width="3" />
      <polygon points="215,77 205,78 210,86" fill="#58cc02" />
      <text x="218" y="74" font-size="14" font-weight="bold" fill="#46a302">P</text>
      <path d="M 178 120 A 38 38 0 0 0 173 101" fill="none" stroke="#777" stroke-width="1.5" />
      <text x="183" y="113" font-size="12" font-weight="bold" fill="#555">30°</text>
    </svg>
  `,
  task2: `
    <svg width="280" height="165" viewBox="0 0 280 165" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="142" x2="245" y2="142" stroke="#3c3c3c" stroke-width="2" />
      <polygon points="245,142 237,138 237,146" fill="#3c3c3c" />
      <text x="249" y="146" font-size="13" font-weight="bold">x</text>
      <line x1="115" y1="152" x2="115" y2="14" stroke="#3c3c3c" stroke-width="2" />
      <polygon points="115,14 111,22 119,22" fill="#3c3c3c" />
      <text x="101" y="20" font-size="13" font-weight="bold">y</text>
      <line x1="138" y1="78" x2="138" y2="30" stroke="#1cb0f6" stroke-width="2.8" />
      <polygon points="138,30 134,38 142,38" fill="#1cb0f6" />
      <text x="144" y="42" font-size="13" font-weight="bold" fill="#0c5d85">F₁</text>
      <line x1="168" y1="76" x2="134" y2="110" stroke="#ff9600" stroke-width="2.8" />
      <polygon points="134,110 143,107 137,101" fill="#ff9600" />
      <text x="132" y="92" font-size="13" font-weight="bold" fill="#d97706">F₂</text>
      <text x="155" y="106" font-size="11" font-weight="bold" fill="#555">45°</text>
      <line x1="172" y1="72" x2="218" y2="45" stroke="#a855f7" stroke-width="2.8" />
      <polygon points="218,45 208,46 213,54" fill="#a855f7" />
      <text x="220" y="44" font-size="13" font-weight="bold" fill="#7e22ce">F₃</text>
      <text x="192" y="43" font-size="11" font-weight="bold" fill="#555">30°</text>
      <line x1="232" y1="122" x2="180" y2="122" stroke="#ff4b4b" stroke-width="2.8" />
      <polygon points="180,122 188,118 188,126" fill="#ff4b4b" />
      <text x="202" y="115" font-size="13" font-weight="bold" fill="#c92a2a">F₄</text>
      <line x1="252" y1="84" x2="252" y2="34" stroke="#58cc02" stroke-width="2.8" />
      <polygon points="252,34 248,42 256,42" fill="#58cc02" />
      <text x="257" y="44" font-size="13" font-weight="bold" fill="#46a302">F₅</text>
    </svg>
  `,
  task3: `
    <svg width="290" height="145" viewBox="0 0 290 145" xmlns="http://www.w3.org/2000/svg">
      <line x1="45" y1="68" x2="245" y2="68" stroke="#3c3c3c" stroke-width="4" />
      <polygon points="45,68 35,84 55,84" fill="#fff" stroke="#3c3c3c" stroke-width="2" />
      <line x1="31" y1="84" x2="59" y2="84" stroke="#3c3c3c" stroke-width="2" />
      <text x="28" y="62" font-size="13" font-weight="bold">A</text>
      <line x1="45" y1="64" x2="45" y2="26" stroke="#58cc02" stroke-width="2.8" />
      <polygon points="45,26 41,34 49,34" fill="#58cc02" />
      <text x="51" y="36" font-size="13" font-weight="bold" fill="#46a302">Rₐ</text>
      <line x1="95" y1="26" x2="95" y2="64" stroke="#1cb0f6" stroke-width="2.8" />
      <polygon points="95,64 91,56 99,56" fill="#1cb0f6" />
      <text x="101" y="38" font-size="13" font-weight="bold" fill="#0c5d85">P₁</text>
      <text x="83" y="82" font-size="12" font-weight="bold">C</text>
      <line x1="195" y1="26" x2="195" y2="64" stroke="#ff9600" stroke-width="2.8" />
      <polygon points="195,64 191,56 199,56" fill="#ff9600" />
      <text x="201" y="38" font-size="13" font-weight="bold" fill="#d97706">P₂</text>
      <text x="183" y="82" font-size="12" font-weight="bold">D</text>
      <polygon points="245,68 235,84 255,84" fill="#fff" stroke="#3c3c3c" stroke-width="2" />
      <line x1="231" y1="84" x2="259" y2="84" stroke="#3c3c3c" stroke-width="2" />
      <text x="253" y="62" font-size="13" font-weight="bold">B</text>
      <line x1="245" y1="64" x2="245" y2="26" stroke="#a855f7" stroke-width="2.8" />
      <polygon points="245,26 241,34 249,34" fill="#a855f7" />
      <text x="251" y="36" font-size="13" font-weight="bold" fill="#7e22ce">Rᵦ</text>
      <line x1="45" y1="92" x2="45" y2="122" stroke="#9ca3af" stroke-width="1.2" />
      <line x1="95" y1="92" x2="95" y2="122" stroke="#9ca3af" stroke-width="1.2" />
      <line x1="195" y1="92" x2="195" y2="122" stroke="#9ca3af" stroke-width="1.2" />
      <line x1="245" y1="92" x2="245" y2="122" stroke="#9ca3af" stroke-width="1.2" />
      <line x1="45" y1="114" x2="95" y2="114" stroke="#555" stroke-width="1.5" />
      <text x="56" y="131" font-size="11" font-weight="bold" fill="#555">0,5 м</text>
      <line x1="95" y1="114" x2="195" y2="114" stroke="#555" stroke-width="1.5" />
      <text x="131" y="131" font-size="11" font-weight="bold" fill="#555">1,0 м</text>
      <line x1="195" y1="114" x2="245" y2="114" stroke="#555" stroke-width="1.5" />
      <text x="206" y="131" font-size="11" font-weight="bold" fill="#555">0,5 м</text>
    </svg>
  `,
  task4: `
    <svg width="295" height="145" viewBox="0 0 295 145" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="68" x2="255" y2="68" stroke="#3c3c3c" stroke-width="4" />
      <polygon points="40,68 30,84 50,84" fill="#fff" stroke="#3c3c3c" stroke-width="2" />
      <line x1="26" y1="84" x2="54" y2="84" stroke="#3c3c3c" stroke-width="2" />
      <text x="24" y="62" font-size="13" font-weight="bold">A</text>
      <line x1="40" y1="64" x2="40" y2="24" stroke="#58cc02" stroke-width="2.8" />
      <polygon points="40,24 36,32 44,32" fill="#58cc02" />
      <text x="46" y="34" font-size="13" font-weight="bold" fill="#46a302">Rₐ</text>
      <line x1="104" y1="24" x2="104" y2="64" stroke="#1cb0f6" stroke-width="2.5" />
      <polygon points="104,64 100,56 108,56" fill="#1cb0f6" />
      <text x="98" y="20" font-size="12" font-weight="bold" fill="#0c5d85">P₁</text>
      <line x1="147" y1="24" x2="147" y2="64" stroke="#ff9600" stroke-width="2.5" />
      <polygon points="147,64 143,56 151,56" fill="#ff9600" />
      <text x="141" y="20" font-size="12" font-weight="bold" fill="#d97706">P₂</text>
      <line x1="190" y1="24" x2="190" y2="64" stroke="#ff4b4b" stroke-width="2.5" />
      <polygon points="190,64 186,56 194,56" fill="#ff4b4b" />
      <text x="184" y="20" font-size="12" font-weight="bold" fill="#c92a2a">P₃</text>
      <polygon points="255,68 245,84 265,84" fill="#fff" stroke="#3c3c3c" stroke-width="2" />
      <line x1="241" y1="84" x2="269" y2="84" stroke="#3c3c3c" stroke-width="2" />
      <text x="262" y="62" font-size="13" font-weight="bold">B</text>
      <line x1="255" y1="64" x2="255" y2="24" stroke="#a855f7" stroke-width="2.8" />
      <polygon points="255,24 251,32 259,32" fill="#a855f7" />
      <text x="261" y="34" font-size="13" font-weight="bold" fill="#7e22ce">Rᵦ</text>
      <line x1="40" y1="92" x2="40" y2="122" stroke="#9ca3af" stroke-width="1.2" />
      <line x1="104" y1="92" x2="104" y2="104" stroke="#9ca3af" stroke-width="1.2" />
      <line x1="147" y1="92" x2="147" y2="104" stroke="#9ca3af" stroke-width="1.2" />
      <line x1="190" y1="92" x2="190" y2="104" stroke="#9ca3af" stroke-width="1.2" />
      <line x1="255" y1="92" x2="255" y2="122" stroke="#9ca3af" stroke-width="1.2" />
      <text x="64" y="102" font-size="10" font-weight="bold" fill="#555">1,5</text>
      <text x="120" y="102" font-size="10" font-weight="bold" fill="#555">1,0</text>
      <text x="163" y="102" font-size="10" font-weight="bold" fill="#555">1,0</text>
      <text x="215" y="102" font-size="10" font-weight="bold" fill="#555">1,5</text>
      <line x1="40" y1="116" x2="255" y2="116" stroke="#3c3c3c" stroke-width="1.5" />
      <text x="134" y="132" font-size="12" font-weight="bold" fill="#3c3c3c">L = 5 м</text>
    </svg>
  `,
  task5: `
    <svg width="285" height="145" viewBox="0 0 285 145" xmlns="http://www.w3.org/2000/svg">
      <line x1="45" y1="68" x2="245" y2="68" stroke="#3c3c3c" stroke-width="4" />
      <rect x="45" y="40" width="80" height="28" fill="rgba(28,176,246,0.14)" stroke="#1cb0f6" stroke-width="1.5" />
      <line x1="65" y1="40" x2="65" y2="65" stroke="#1cb0f6" stroke-width="1.6" />
      <polygon points="65,65 62,60 68,60" fill="#1cb0f6" />
      <line x1="85" y1="40" x2="85" y2="65" stroke="#1cb0f6" stroke-width="1.6" />
      <polygon points="85,65 82,60 88,60" fill="#1cb0f6" />
      <line x1="105" y1="40" x2="105" y2="65" stroke="#1cb0f6" stroke-width="1.6" />
      <polygon points="105,65 102,60 108,60" fill="#1cb0f6" />
      <text x="80" y="34" font-size="12" font-weight="bold" fill="#0c5d85">q</text>
      <line x1="165" y1="30" x2="132" y2="64" stroke="#a855f7" stroke-width="2.6" />
      <polygon points="132,64 141,61 135,55" fill="#a855f7" />
      <text x="168" y="32" font-size="12" font-weight="bold" fill="#7e22ce">F₁ (60°)</text>
      <path d="M 192 52 A 14 14 0 1 1 180 56" fill="none" stroke="#ff9600" stroke-width="2.2" />
      <text x="184" y="38" font-size="12" font-weight="bold" fill="#d97706">M</text>
      <line x1="225" y1="24" x2="225" y2="64" stroke="#ff4b4b" stroke-width="2.6" />
      <polygon points="225,64 221,56 229,56" fill="#ff4b4b" />
      <text x="230" y="34" font-size="12" font-weight="bold" fill="#c92a2a">F₂</text>
      <polygon points="45,68 35,84 55,84" fill="#fff" stroke="#3c3c3c" stroke-width="2" />
      <text x="28" y="98" font-size="12" font-weight="bold">A</text>
      <polygon points="205,68 195,84 215,84" fill="#fff" stroke="#3c3c3c" stroke-width="2" />
      <text x="200" y="98" font-size="12" font-weight="bold">B</text>
      <line x1="205" y1="64" x2="205" y2="34" stroke="#58cc02" stroke-width="2.5" />
      <polygon points="205,34 201,42 209,42" fill="#58cc02" />
      <text x="210" y="54" font-size="12" font-weight="bold" fill="#46a302">Rᵦ</text>
      <text x="108" y="122" font-size="11" font-weight="bold" fill="#555">Участки: a, 2a, a, a</text>
    </svg>
  `,
  task6: `
    <svg width="275" height="145" viewBox="0 0 275 145" xmlns="http://www.w3.org/2000/svg">
      <line x1="35" y1="116" x2="245" y2="116" stroke="#3c3c3c" stroke-width="2" />
      <polygon points="245,116 237,112 237,120" fill="#3c3c3c" />
      <text x="249" y="120" font-size="12" font-weight="bold">x</text>
      <line x1="35" y1="116" x2="35" y2="16" stroke="#3c3c3c" stroke-width="2" />
      <polygon points="35,16 31,24 39,24" fill="#3c3c3c" />
      <text x="22" y="22" font-size="12" font-weight="bold">y</text>
      <rect x="35" y="36" width="140" height="80" fill="rgba(168,85,247,0.14)" stroke="#7e22ce" stroke-width="2" />
      <polygon points="175,36 225,116 175,116" fill="rgba(28,176,246,0.16)" stroke="#1cb0f6" stroke-width="2" />
      <circle cx="105" cy="76" r="4" fill="#7e22ce" />
      <text x="98" y="69" font-size="12" font-weight="bold" fill="#7e22ce">C₁</text>
      <circle cx="192" cy="90" r="4" fill="#0c5d85" />
      <text x="198" y="88" font-size="12" font-weight="bold" fill="#0c5d85">C₂</text>
    </svg>
  `,
  task7: `
    <svg width="285" height="145" viewBox="0 0 285 145" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="68" x2="245" y2="68" stroke="#3c3c3c" stroke-width="4" />
      <rect x="40" y="38" width="85" height="30" fill="rgba(28,176,246,0.14)" stroke="#1cb0f6" stroke-width="1.5" />
      <line x1="62" y1="38" x2="62" y2="65" stroke="#1cb0f6" stroke-width="1.5" />
      <polygon points="62,65 59,60 65,60" fill="#1cb0f6" />
      <line x1="83" y1="38" x2="83" y2="65" stroke="#1cb0f6" stroke-width="1.5" />
      <polygon points="83,65 80,60 86,60" fill="#1cb0f6" />
      <line x1="104" y1="38" x2="104" y2="65" stroke="#1cb0f6" stroke-width="1.5" />
      <polygon points="104,65 101,60 107,60" fill="#1cb0f6" />
      <text x="78" y="32" font-size="12" font-weight="bold" fill="#0c5d85">q</text>
      <line x1="152" y1="28" x2="125" y2="65" stroke="#a855f7" stroke-width="2.6" />
      <polygon points="125,65 134,62 128,57" fill="#a855f7" />
      <text x="155" y="28" font-size="12" font-weight="bold" fill="#7e22ce">F₁</text>
      <path d="M 185 52 A 13 13 0 1 1 174 56" fill="none" stroke="#ff9600" stroke-width="2.2" />
      <text x="178" y="36" font-size="12" font-weight="bold" fill="#d97706">M</text>
      <polygon points="40,68 30,84 50,84" fill="#fff" stroke="#3c3c3c" stroke-width="2" />
      <text x="24" y="98" font-size="12" font-weight="bold">A</text>
      <polygon points="215,68 205,84 225,84" fill="#fff" stroke="#3c3c3c" stroke-width="2" />
      <text x="210" y="98" font-size="12" font-weight="bold">B</text>
      <text x="90" y="122" font-size="11" font-weight="bold" fill="#555">Участки: a, a, 2a</text>
    </svg>
  `,
  task8: `
    <svg width="275" height="145" viewBox="0 0 275 145" xmlns="http://www.w3.org/2000/svg">
      <line x1="35" y1="116" x2="245" y2="116" stroke="#3c3c3c" stroke-width="2" />
      <polygon points="245,116 237,112 237,120" fill="#3c3c3c" />
      <text x="249" y="120" font-size="12" font-weight="bold">x</text>
      <line x1="35" y1="116" x2="35" y2="16" stroke="#3c3c3c" stroke-width="2" />
      <polygon points="35,16 31,24 39,24" fill="#3c3c3c" />
      <text x="22" y="22" font-size="12" font-weight="bold">y</text>
      <rect x="35" y="36" width="160" height="80" fill="rgba(168,85,247,0.12)" stroke="#7e22ce" stroke-width="2" />
      <circle cx="145" cy="76" r="24" fill="#ffffff" stroke="#ff4b4b" stroke-width="2" stroke-dasharray="4,3" />
      <text x="131" y="80" font-size="11" font-weight="bold" fill="#c92a2a">вырез</text>
      <circle cx="115" cy="76" r="3.5" fill="#7e22ce" />
      <text x="108" y="68" font-size="11" font-weight="bold" fill="#7e22ce">C₁</text>
      <circle cx="145" cy="76" r="3" fill="#c92a2a" />
      <text x="149" y="108" font-size="11" font-weight="bold" fill="#c92a2a">C₂ (−S₂)</text>
    </svg>
  `
};

const I18N = {
  ru: {
    dockPath: "Путь",
    dockTasks: "Задачи",
    dockNotes: "Конспекты",
    dockSettings: "Настройки",
    courseBadge: "Курс",
    moreScore: (title) => `ПОДРОБНЕЕ ОБ ОЦЕНКЕ (${title.toUpperCase()})`,
    scoreInfo: (step, done, total) =>
      `Оценка начинается с <strong>0,0</strong>. За каждый пройденный урок начисляется <strong>+${formatRuNum(step)}</strong> балла. Пройдено: <strong>${done} из ${total}</strong>.`,
    sectionStatics: "Раздел 1 · Статика",
    defaultCourseTitle: "Техническая механика",
    lessonsCount: (done, total) => `${done}/${total} уроков`,
    doneStatus: "Пройден",
    todoStatus: "Не пройден",
    tasksKicker: "Практика и примеры из тетради",
    tasksTitle: "Задачи и решения",
    tasksCount: (n) => `📚 ${n} задач`,
    conditionLabel: "Условие / пример:",
    stepsLabel: "Решение по шагам:",
    answerPrefix: "Ответ / итог:",
    videoSearch: "▶ Найти разбор похожей задачи",
    notesKicker: "Конспекты",
    notesTitle: "Теория и схемы",
    topicsCount: (n) => `📖 ${n} тем`,
    theoryBlocks: (n) => `${n} блока теории`,
    settingsKicker: "ПАРАМЕТРЫ",
    settingsTitle: "Профиль и настройки",
    profileTitle: "Профиль",
    nameLabel: "Имя / подпись",
    themeLabel: "Фон / Тема оформления",
    lightTheme: "Белый",
    darkTheme: "Тёмный",
    langLabel: "Язык интерфейса",
    translateTitle: "Перевести на английский",
    translateSub: "Translate to English (EN)",
    statsTitle: "Ваша статистика",
    daysUnit: "дн.",
    saveBtn: "✓ SAVE",
    resetBtn: "Reset progress",
    savedToast: "Сохранено",
    pickerCoach: "Что вы хотите изучать?",
    pickerAvailable: "Доступно сейчас",
    pickerUpcoming: "Следующие предметы",
    pickerContinue: "ПРОДОЛЖИТЬ",
    badgeTheory: "Теория",
    badgeQuiz: "Тест",
    badgeRetry: "Повтор ошибки",
    nextBtn: "Далее",
    continueBtn: "Продолжить",
    correctPrefix: "Верно! +15 XP.",
    wrongPrefix: "Неверно.",
    winPerfectTitle: "Идеальный урок!",
    winGoodTitle: "Урок пройден!",
    winPerfectSub: "Ура, победа без ошибок!",
    winGoodSub: "Отличная работа по конспекту!",
    statXp: "Очки опыта",
    statStreak: "Серия",
    statSpeed: "Шустро",
    claimBtn: "ЗАБРАТЬ ОПЫТ",
    defaultName: "Студент РПТК"
  },
  en: {
    dockPath: "Path",
    dockTasks: "Tasks",
    dockNotes: "Notes",
    dockSettings: "Settings",
    courseBadge: "Course",
    moreScore: (title) => `MORE ABOUT GRADE (${title.toUpperCase()})`,
    scoreInfo: (step, done, total) =>
      `Grade starts at <strong>0.0</strong>. Each completed lesson gives <strong>+${step}</strong> pts. Completed: <strong>${done} of ${total}</strong>.`,
    sectionStatics: "Section 1 · Statics",
    defaultCourseTitle: "Technical Mechanics",
    lessonsCount: (done, total) => `${done}/${total} lessons`,
    doneStatus: "Completed",
    todoStatus: "Not started",
    tasksKicker: "Practice & notebook examples",
    tasksTitle: "Tasks & Solutions",
    tasksCount: (n) => `📚 ${n} tasks`,
    conditionLabel: "Problem / example:",
    stepsLabel: "Step-by-step solution:",
    answerPrefix: "Answer / result:",
    videoSearch: "▶ Find similar task video",
    notesKicker: "Notes",
    notesTitle: "Theory & Diagrams",
    topicsCount: (n) => `📖 ${n} topics`,
    theoryBlocks: (n) => `${n} theory blocks`,
    settingsKicker: "PARAMETERS",
    settingsTitle: "Profile & Settings",
    profileTitle: "Profile",
    nameLabel: "Name / Signature",
    themeLabel: "Background / Theme",
    lightTheme: "Light",
    darkTheme: "Dark",
    langLabel: "Interface Language",
    translateTitle: "Translate to English",
    translateSub: "Перевести на английский (RU)",
    statsTitle: "Your Statistics",
    daysUnit: "d.",
    saveBtn: "✓ SAVE",
    resetBtn: "Reset progress",
    savedToast: "Saved",
    pickerCoach: "What do you want to study?",
    pickerAvailable: "Available now",
    pickerUpcoming: "Upcoming subjects",
    pickerContinue: "CONTINUE",
    badgeTheory: "Theory",
    badgeQuiz: "Quiz",
    badgeRetry: "Retry mistake",
    nextBtn: "Next",
    continueBtn: "Continue",
    correctPrefix: "Correct! +15 XP.",
    wrongPrefix: "Incorrect.",
    winPerfectTitle: "Perfect lesson!",
    winGoodTitle: "Lesson complete!",
    winPerfectSub: "Victory with zero mistakes!",
    winGoodSub: "Great work on the notes!",
    statXp: "XP points",
    statStreak: "Streak",
    statSpeed: "Speed",
    claimBtn: "CLAIM XP",
    defaultName: "RPTK Student"
  }
};

const STORAGE_KEY = "rptk_techmech_v8";

let catalog = [];
let activeCourse = null;
let lessons = [];
let tasks = [];

function loadData() {
  const base = {
    xp: 0,
    streak: 0,
    lastDate: null,
    doneIds: [],
    infoOpen: false,
    profileName: "Студент РПТК",
    lang: "ru",
    autoTranslateEn: false,
    theme: "light",
    courseId: "techmech"
  };
  try {
    return { ...base, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
  } catch {
    return base;
  }
}

let data = loadData();
let screenMode = "path";
let popoverVisible = false;
let openNoteIdx = 0;
let openTaskIdx = 0;
let session = null;

function isEn() {
  return data.lang === "en" || Boolean(data.autoTranslateEn);
}

function t() {
  return isEn() ? I18N.en : I18N.ru;
}

function applyTheme() {
  document.body.classList.toggle("theme-dark", data.theme === "dark");
}

function applyDockTranslations() {
  const tr = t();
  const map = [
    ["dockPath", tr.dockPath],
    ["dockTasks", tr.dockTasks],
    ["dockNotes", tr.dockNotes],
    ["dockSettings", tr.dockSettings]
  ];
  for (const [id, label] of map) {
    const el = document.getElementById(id);
    if (!el) continue;
    const labelEl = el.querySelector(".dock-label, span:last-child");
    if (labelEl && labelEl !== el) {
      labelEl.textContent = label;
    }
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function updateStreak() {
  const today = new Date().toISOString().slice(0, 10);
  if (data.lastDate === today) return;
  if (!data.lastDate) {
    data.streak = 1;
  } else {
    const diff = Math.round((new Date(today) - new Date(data.lastDate)) / 86400000);
    data.streak = diff === 1 ? data.streak + 1 : 1;
  }
  data.lastDate = today;
}

function getCourseScore() {
  if (data.doneIds.length === 0) return 0;
  const step = activeCourse?.pointsPerLesson ?? 0.2;
  return Number(Math.min(5.0, data.doneIds.length * step).toFixed(1));
}

function formatRuNum(val) {
  return Number(val).toFixed(1).replace(".", ",");
}

function formatDuration(ms) {
  const sec = Math.max(1, Math.round(ms / 1000));
  const m = Math.floor(sec / 60);
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function syncDock(activeId) {
  applyDockTranslations();
  const dock = document.getElementById("bottomDock");
  dock.style.display = (screenMode === "runner" || screenMode === "finish" || screenMode === "picker") ? "none" : "flex";
  document.getElementById("dockPath").classList.toggle("active", activeId === "path");
  document.getElementById("dockTasks").classList.toggle("active", activeId === "tasks");
  document.getElementById("dockNotes").classList.toggle("active", activeId === "notes");
  document.getElementById("dockSettings").classList.toggle("active", activeId === "settings");
}

function renderStatusBar() {
  const icon = activeCourse?.icon || "📐";
  return `
    <div class="status-bar">
      <button class="course-pill" id="openPopoverBtn" title="Course & Grade">
        <span>${icon}</span>
        <span>${formatRuNum(getCourseScore())}</span>
      </button>
      <div class="status-metrics">
        <span class="metric-item metric-streak">🔥 ${data.streak}</span>
        <span class="metric-item metric-xp">⚡ ${data.xp}</span>
      </div>
    </div>
  `;
}

function renderCoursePopover() {
  if (!popoverVisible) return "";
  const tr = t();
  const curr = getCourseScore();
  const step = activeCourse?.pointsPerLesson ?? 0.2;
  const next = Number(Math.min(5.0, curr + step).toFixed(1));
  const pct = Math.min(100, Math.round((data.doneIds.length / Math.max(1, lessons.length)) * 100));
  const icon = activeCourse?.icon || "📐";
  const title = activeCourse?.title || (isEn() ? "TechMech" : "Техмех");

  return `
    <div class="course-popover" id="coursePopover">
      <div class="tiles-row">
        <div class="tile-col" id="popSelectCurrent">
          <div class="tile-box selected">${icon}</div>
          <div class="tile-name">${escapeHtml(title)}</div>
        </div>
        <div class="tile-col" id="popOpenPicker">
          <div class="tile-box plus">+</div>
          <div class="tile-name sub">${escapeHtml(tr.courseBadge)}</div>
        </div>
      </div>

      <div class="score-box" style="margin-bottom:0;">
        <div class="score-ends">
          <span>${formatRuNum(curr)}</span>
          <span>${formatRuNum(next)}</span>
        </div>
        <div class="score-track">
          <div class="score-fill" style="width:${pct}%"></div>
          <div class="score-star" style="left:${Math.max(8, Math.min(92, pct))}%">⭐</div>
        </div>
        <button class="link-btn" id="toggleScoreInfoBtn">${escapeHtml(tr.moreScore(title))}</button>
        ${data.infoOpen ? `
          <div class="score-details">${tr.scoreInfo(step, data.doneIds.length, lessons.length)}</div>
        ` : ""}
      </div>
    </div>
  `;
}

function bindPopoverEvents(rerenderFn) {
  document.getElementById("openPopoverBtn")?.addEventListener("click", () => {
    popoverVisible = !popoverVisible;
    rerenderFn();
  });

  document.getElementById("popSelectCurrent")?.addEventListener("click", () => {
    popoverVisible = false;
    rerenderFn();
  });

  document.getElementById("popOpenPicker")?.addEventListener("click", () => {
    popoverVisible = false;
    renderPickerScreen();
  });

  document.getElementById("toggleScoreInfoBtn")?.addEventListener("click", () => {
    data.infoOpen = !data.infoOpen;
    saveData();
    rerenderFn();
  });
}

function renderPathScreen() {
  screenMode = "path";
  syncDock("path");
  const tr = t();

  const container = document.getElementById("appContainer");
  container.innerHTML = `
    ${renderStatusBar()}
    ${renderCoursePopover()}

    <div class="unit-banner">
      <div>
        <div class="unit-kicker">${escapeHtml(isEn() ? tr.sectionStatics : (activeCourse?.subtitle || tr.sectionStatics))}</div>
        <div class="unit-title">${escapeHtml(isEn() ? tr.defaultCourseTitle : (activeCourse?.fullTitle || tr.defaultCourseTitle))}</div>
      </div>
      <div class="unit-badge">${escapeHtml(tr.lessonsCount(data.doneIds.length, lessons.length))}</div>
    </div>

    <div class="path-list">
      ${lessons.map((lesson, idx) => {
        const isDone = data.doneIds.includes(lesson.id);
        const shiftClass = idx % 3 === 1 ? "shift-left" : idx % 3 === 2 ? "shift-right" : "";
        const btnClass = isDone ? "done" : "";
        const symbol = isDone ? "✓" : String(idx + 1);

        return `
          <div class="path-node-row ${shiftClass}">
            <div class="node-wrap" data-start="${idx}">
              <button class="circle-btn ${btnClass}" aria-label="${escapeHtml(lesson.shortLabel)}">${symbol}</button>
              <div class="node-label-simple">
                <div class="node-lesson-name">${escapeHtml(lesson.shortLabel)}</div>
                <div class="node-lesson-status ${isDone ? "done" : ""}">${isDone ? tr.doneStatus : tr.todoStatus}</div>
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;

  bindPopoverEvents(renderPathScreen);

  document.querySelectorAll("[data-start]").forEach((el) => {
    el.addEventListener("click", () => {
      popoverVisible = false;
      beginLesson(Number(el.getAttribute("data-start")));
    });
  });
}

function renderTasksScreen() {
  screenMode = "tasks";
  syncDock("tasks");
  const tr = t();

  const container = document.getElementById("appContainer");
  container.innerHTML = `
    ${renderStatusBar()}
    ${renderCoursePopover()}

    <div class="unit-banner">
      <div>
        <div class="unit-kicker">${escapeHtml(tr.tasksKicker)}</div>
        <div class="unit-title">${escapeHtml(tr.tasksTitle)}</div>
      </div>
      <div class="unit-badge">${escapeHtml(tr.tasksCount(tasks.length))}</div>
    </div>

    <div class="cards-stack">
      ${tasks.map((task, idx) => {
        const isOpen = openTaskIdx === idx;
        const searchUrl = "https://www.google.com/search?q=" + encodeURIComponent(task.searchQuery || task.title);
        return `
          <div class="card-box">
            <button class="card-head" data-toggle-task="${idx}">
              <div>
                <div class="card-title">${escapeHtml(task.title)}</div>
                <div class="card-sub">${escapeHtml(task.shortDesc || "")}</div>
              </div>
              <span class="card-arrow">${isOpen ? "▲" : "▼"}</span>
            </button>
            ${isOpen ? `
              <div class="card-body">
                ${task.diagram && DIAGRAMS[task.diagram] ? `
                  <div class="diagram-wrap">${DIAGRAMS[task.diagram]}</div>
                ` : ""}
                <p style="margin:12px 0 8px;"><strong>${escapeHtml(tr.conditionLabel)}</strong> ${escapeHtml(task.condition)}</p>
                <div><strong>${escapeHtml(tr.stepsLabel)}</strong></div>
                <ol class="solution-steps">
                  ${(task.steps || []).map((st) => `<li>${escapeHtml(st)}</li>`).join("")}
                </ol>
                ${task.answer ? `<div class="formula-box">${escapeHtml(tr.answerPrefix)} ${escapeHtml(task.answer)}</div>` : ""}
                ${task.note ? `<div class="note-warn">${escapeHtml(task.note)}</div>` : ""}
                <div class="action-row-inline">
                  <a class="small-btn primary" href="${searchUrl}" target="_blank" rel="noopener noreferrer">
                    ${escapeHtml(tr.videoSearch)}
                  </a>
                </div>
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    </div>
  `;

  bindPopoverEvents(renderTasksScreen);

  document.querySelectorAll("[data-toggle-task]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-toggle-task"));
      openTaskIdx = openTaskIdx === idx ? -1 : idx;
      renderTasksScreen();
    });
  });
}

function renderNotesScreen() {
  screenMode = "notes";
  syncDock("notes");
  const tr = t();

  const container = document.getElementById("appContainer");
  container.innerHTML = `
    ${renderStatusBar()}
    ${renderCoursePopover()}

    <div class="unit-banner">
      <div>
        <div class="unit-kicker">${escapeHtml(tr.notesKicker)} · ${escapeHtml(activeCourse?.title || "Техмех")}</div>
        <div class="unit-title">${escapeHtml(tr.notesTitle)}</div>
      </div>
      <div class="unit-badge">${escapeHtml(tr.topicsCount(lessons.length))}</div>
    </div>

    <div class="cards-stack">
      ${lessons.map((lesson, idx) => {
        const theoryBlocks = (lesson.steps || []).filter((s) => s.type === "theory");
        const isOpen = openNoteIdx === idx;
        return `
          <div class="card-box">
            <button class="card-head" data-toggle-note="${idx}">
              <div>
                <div class="card-title">${escapeHtml(lesson.shortLabel)}. ${escapeHtml(lesson.title)}</div>
                <div class="card-sub">${escapeHtml(tr.theoryBlocks(theoryBlocks.length))}</div>
              </div>
              <span class="card-arrow">${isOpen ? "▲" : "▼"}</span>
            </button>
            ${isOpen ? `
              <div class="card-body">
                ${theoryBlocks.map((b) => `
                  <div style="padding-top:12px;">
                    <div style="font-weight:900;margin-bottom:4px;">${escapeHtml(b.title)}</div>
                    <div>${escapeHtml(b.text)}</div>
                    ${b.diagram && DIAGRAMS[b.diagram] ? `
                      <div class="diagram-wrap">${DIAGRAMS[b.diagram]}</div>
                    ` : ""}
                    ${b.formula ? `<div class="formula-box">${escapeHtml(b.formula)}</div>` : ""}
                  </div>
                `).join("")}
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    </div>
  `;

  bindPopoverEvents(renderNotesScreen);

  document.querySelectorAll("[data-toggle-note]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-toggle-note"));
      openNoteIdx = openNoteIdx === idx ? -1 : idx;
      renderNotesScreen();
    });
  });
}

function renderSettingsScreen() {
  screenMode = "settings";
  syncDock("settings");
  applyTheme();
  const tr = t();

  const container = document.getElementById("appContainer");
  container.innerHTML = `
    ${renderStatusBar()}
    ${renderCoursePopover()}

    <div class="settings-hero">
      <div>
        <div class="settings-hero-kicker">${escapeHtml(tr.settingsKicker)}</div>
        <div class="settings-hero-title">${escapeHtml(tr.settingsTitle)}</div>
      </div>
      <div class="settings-hero-icon">⚙️</div>
    </div>

    <div class="profile-card">
      <div class="profile-card-head">
        <div class="profile-card-title">${escapeHtml(tr.profileTitle)}</div>
        <div class="profile-avatar-badge">🧑🏻‍🎓</div>
      </div>

      <label class="field-label" for="profileNameInput">${escapeHtml(tr.nameLabel)}</label>
      <div class="input-wrap">
        <input
          class="input-control"
          id="profileNameInput"
          type="text"
          value="${escapeHtml(data.profileName)}"
        />
        <span class="input-pen">✎</span>
      </div>

      <label class="field-label">${escapeHtml(tr.themeLabel)}</label>
      <div class="theme-pills">
        <button type="button" class="theme-pill ${data.theme !== "dark" ? "active" : ""}" id="themeLightBtn">
          <span>☀️</span>
          <span>${escapeHtml(tr.lightTheme)}</span>
        </button>
        <button type="button" class="theme-pill ${data.theme === "dark" ? "active" : ""}" id="themeDarkBtn">
          <span>🌗</span>
          <span>${escapeHtml(tr.darkTheme)}</span>
        </button>
      </div>

      <label class="field-label" for="langSelect">${escapeHtml(tr.langLabel)}</label>
      <select class="select-control" id="langSelect">
        <option value="ru" ${!isEn() ? "selected" : ""}>Русский 🇷🇺 / English 🇬🇧</option>
        <option value="en" ${isEn() ? "selected" : ""}>English 🇬🇧</option>
      </select>

      <div class="translate-row">
        <div class="translate-meta">
          <div class="translate-badge">文A</div>
          <div>
            <div class="translate-title">${escapeHtml(tr.translateTitle)}</div>
            <div class="translate-sub">${escapeHtml(tr.translateSub)}</div>
          </div>
        </div>
        <button
          type="button"
          class="switch-btn ${isEn() ? "on" : ""}"
          id="translateSwitchBtn"
          aria-label="Translate to English"
        >
          <span class="switch-knob"></span>
        </button>
      </div>

      <div class="stats-section-title">${escapeHtml(tr.statsTitle)}</div>
      <div class="mini-stats-grid">
        <div class="mini-stat-card">
          <div class="mini-stat-label">Streak:</div>
          <div class="mini-stat-val">🔥 ${data.streak} ${escapeHtml(tr.daysUnit)}</div>
        </div>
        <div class="mini-stat-card">
          <div class="mini-stat-label">XP:</div>
          <div class="mini-stat-val">⚡ ${data.xp} XP</div>
        </div>
        <div class="mini-stat-card">
          <div class="mini-stat-label">Lessons:</div>
          <div class="mini-stat-val">📘 ${data.doneIds.length}/${lessons.length}</div>
        </div>
      </div>

      <div class="profile-actions">
        <button type="button" class="btn-save" id="saveSettingsBtn">${escapeHtml(tr.saveBtn)}</button>
        <button type="button" class="btn-reset" id="resetAllBtn">${escapeHtml(tr.resetBtn)}</button>
      </div>
      <div class="save-toast" id="saveToast" style="display:none;">${escapeHtml(tr.savedToast)}</div>
    </div>
  `;

  bindPopoverEvents(renderSettingsScreen);

  document.getElementById("themeLightBtn").addEventListener("click", () => {
    data.theme = "light";
    saveData();
    renderSettingsScreen();
  });

  document.getElementById("themeDarkBtn").addEventListener("click", () => {
    data.theme = "dark";
    saveData();
    renderSettingsScreen();
  });

  document.getElementById("translateSwitchBtn").addEventListener("click", () => {
    const nextEn = !isEn();
    data.autoTranslateEn = nextEn;
    data.lang = nextEn ? "en" : "ru";
    saveData();
    renderSettingsScreen();
  });

  document.getElementById("saveSettingsBtn").addEventListener("click", () => {
    const val = document.getElementById("profileNameInput").value.trim();
    data.profileName = val || t().defaultName;
    const selectedLang = document.getElementById("langSelect").value;
    data.lang = selectedLang;
    data.autoTranslateEn = selectedLang === "en";
    saveData();
    renderSettingsScreen();
    const toast = document.getElementById("saveToast");
    if (toast) toast.style.display = "block";
  });

  document.getElementById("resetAllBtn").addEventListener("click", () => {
    data = {
      xp: 0,
      streak: 0,
      lastDate: null,
      doneIds: [],
      infoOpen: false,
      profileName: data.profileName,
      lang: data.lang,
      autoTranslateEn: data.autoTranslateEn,
      theme: data.theme,
      courseId: data.courseId
    };
    popoverVisible = false;
    saveData();
    renderPathScreen();
  });
}

function renderPickerScreen() {
  screenMode = "picker";
  syncDock("path");
  const tr = t();

  const available = catalog.filter((c) => c.enabled);
  const upcoming = catalog.filter((c) => !c.enabled);

  const container = document.getElementById("appContainer");
  container.innerHTML = `
    <div class="picker-top">
      <button class="close-btn" id="closePicker">✕</button>
    </div>

    <div class="coach-row">
      <div class="coach-avatar">🎓</div>
      <div class="coach-bubble">${escapeHtml(tr.pickerCoach)}</div>
    </div>

    <div class="group-title">${escapeHtml(tr.pickerAvailable)}</div>
    ${available.map((c) => `
      <button class="subject-option ${c.id === activeCourse?.id ? "active" : ""}" data-pick-course="${c.id}">
        <span>${escapeHtml(c.icon || "📐")}</span>
        <span>${escapeHtml(c.pickerLabel || c.title)}</span>
      </button>
    `).join("")}

    ${upcoming.length ? `
      <div class="group-title">${escapeHtml(tr.pickerUpcoming)}</div>
      ${upcoming.map((c) => `
        <div class="subject-option disabled">
          <span>${escapeHtml(c.icon || "📘")}</span>
          <span>${escapeHtml(c.pickerLabel || c.title)}</span>
        </div>
      `).join("")}
    ` : ""}

    <div style="margin-top:20px;">
      <button class="btn-3d btn-blue" style="width:100%;padding:14px;" id="confirmSubject">${escapeHtml(tr.pickerContinue)}</button>
    </div>
  `;

  document.getElementById("closePicker").addEventListener("click", renderPathScreen);
  document.getElementById("confirmSubject").addEventListener("click", renderPathScreen);

  document.querySelectorAll("[data-pick-course]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-pick-course");
      await selectCourse(id);
      renderPathScreen();
    });
  });
}

function beginLesson(idx) {
  const lesson = lessons[idx];
  if (!lesson) return;
  screenMode = "runner";
  syncDock("path");

  session = {
    lesson,
    queue: (lesson.steps || []).map((st) => ({ ...st, isRetry: false })),
    totalBase: (lesson.steps || []).length,
    doneBase: 0,
    mistakes: 0,
    gainedXp: 0,
    answered: false,
    startTime: Date.now()
  };

  renderStepScreen();
}

function renderStepScreen() {
  const container = document.getElementById("appContainer");
  const tr = t();
  const step = session.queue[0];
  const pct = Math.min(100, Math.round((session.doneBase / Math.max(1, session.totalBase)) * 100));
  session.answered = step.type === "theory";

  let badgeCls = "";
  let badgeTxt = tr.badgeTheory;
  if (step.type === "quiz") {
    badgeCls = step.isRetry ? "retry" : "quiz";
    badgeTxt = step.isRetry ? tr.badgeRetry : tr.badgeQuiz;
  }

  container.innerHTML = `
    <div class="runner-header">
      <button class="close-btn" id="quitLessonBtn">✕</button>
      <div class="runner-bar-bg">
        <div class="runner-bar-fill" style="width:${pct}%"></div>
      </div>
    </div>

    <span class="step-badge ${badgeCls}">${escapeHtml(badgeTxt)}</span>

    ${step.type === "theory" ? `
      <h2 class="question-heading">${escapeHtml(step.title)}</h2>
      <div class="theory-box">
        <div>${escapeHtml(step.text)}</div>
        ${step.diagram && DIAGRAMS[step.diagram] ? `
          <div class="diagram-wrap">${DIAGRAMS[step.diagram]}</div>
        ` : ""}
        ${step.formula ? `<div class="formula-box">${escapeHtml(step.formula)}</div>` : ""}
      </div>
    ` : `
      <h2 class="question-heading">${escapeHtml(step.question)}</h2>
      <div class="answers-stack">
        ${(step.options || []).map((opt, i) => `
          <button class="answer-btn" data-choice="${i}">${escapeHtml(opt)}</button>
        `).join("")}
      </div>
      <div class="feedback-box" id="answerFeedback"></div>
    `}

    <div class="runner-actions">
      <button class="btn-3d" id="stepContinueBtn">
        ${escapeHtml(step.type === "theory" ? tr.nextBtn : tr.continueBtn)}
      </button>
    </div>
  `;

  document.getElementById("quitLessonBtn").addEventListener("click", renderPathScreen);
  document.getElementById("stepContinueBtn").addEventListener("click", nextStep);

  if (step.type === "quiz") {
    container.querySelectorAll("[data-choice]").forEach((btn) => {
      btn.addEventListener("click", () => checkChoice(Number(btn.getAttribute("data-choice"))));
    });
  }
}

function checkChoice(choiceIdx) {
  if (session.answered) return;
  session.answered = true;
  const tr = t();

  const step = session.queue[0];
  const buttons = document.querySelectorAll(".answer-btn");
  buttons.forEach((b) => (b.disabled = true));

  const box = document.getElementById("answerFeedback");
  if (choiceIdx === step.correct) {
    buttons[choiceIdx].classList.add("ok");
    session.gainedXp += 15;
    box.className = "feedback-box ok";
    box.innerHTML = `<strong>${escapeHtml(tr.correctPrefix)}</strong> ${escapeHtml(step.explain)}`;
  } else {
    buttons[choiceIdx].classList.add("bad");
    buttons[step.correct].classList.add("ok");
    session.mistakes += 1;
    session.queue.push({ ...step, isRetry: true });
    box.className = "feedback-box bad";
    box.innerHTML = `<strong>${escapeHtml(tr.wrongPrefix)}</strong> ${escapeHtml(step.explain)}`;
  }
}

function nextStep() {
  const step = session.queue[0];
  if (step.type === "quiz" && !session.answered) return;

  if (step.type === "theory") {
    session.gainedXp += 5;
  }

  const isBaseStep = !step.isRetry;
  session.queue.shift();
  if (isBaseStep) {
    session.doneBase += 1;
  }

  if (session.queue.length > 0) {
    renderStepScreen();
  } else {
    const firstTime = !data.doneIds.includes(session.lesson.id);
    session.gainedXp += firstTime ? 20 : 5;
    session.durationMs = Date.now() - session.startTime;
    renderFinishScreen();
  }
}

function renderFinishScreen() {
  screenMode = "finish";
  syncDock("path");
  const tr = t();

  const perfect = session.mistakes === 0;
  const winEmoji = perfect ? "🎉" : "🙌";
  const speedStr = formatDuration(session.durationMs);
  const nextStreak = data.lastDate === new Date().toISOString().slice(0, 10)
    ? Math.max(1, data.streak)
    : data.streak + 1;

  const container = document.getElementById("appContainer");
  container.innerHTML = `
    <div class="finish-screen">
      <div class="win-stage">
        <span class="confetti c1">✨</span>
        <span class="confetti c2">🎊</span>
        <span class="confetti c3">⭐</span>
        <span class="confetti c4">🔥</span>
        <div class="win-glow"></div>
        <div class="win-emoji">${winEmoji}</div>
      </div>

      <h1 class="finish-title">${escapeHtml(perfect ? tr.winPerfectTitle : tr.winGoodTitle)}</h1>
      <p class="finish-sub">${escapeHtml(perfect ? tr.winPerfectSub : tr.winGoodSub)}</p>

      <div class="stat-grid">
        <div class="stat-card xp">
          <div class="stat-top">${escapeHtml(tr.statXp)}</div>
          <div class="stat-val">⚡ ${session.gainedXp}</div>
        </div>
        <div class="stat-card streak">
          <div class="stat-top">${escapeHtml(tr.statStreak)}</div>
          <div class="stat-val">🔥 x${nextStreak}</div>
        </div>
        <div class="stat-card speed">
          <div class="stat-top">${escapeHtml(tr.statSpeed)}</div>
          <div class="stat-val">⏱ ${speedStr}</div>
        </div>
      </div>

      <div class="finish-bar">
        <button class="share-square" id="copyWinBtn" title="Copy">⇪</button>
        <button class="btn-3d btn-blue claim-wide" id="claimRewardBtn">${escapeHtml(tr.claimBtn)}</button>
      </div>
    </div>
  `;

  document.getElementById("copyWinBtn").addEventListener("click", () => {
    const txt = `${activeCourse?.title || "TechMech"} (${session.lesson.shortLabel}): +${session.gainedXp} XP in ${speedStr}!`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(txt).catch(() => {});
    }
  });

  document.getElementById("claimRewardBtn").addEventListener("click", () => {
    data.xp += session.gainedXp;
    updateStreak();
    if (!data.doneIds.includes(session.lesson.id)) {
      data.doneIds.push(session.lesson.id);
    }
    saveData();
    renderPathScreen();
  });
}

async function selectCourse(courseId) {
  const found = catalog.find((c) => c.id === courseId) || catalog[0];
  if (!found) return;
  activeCourse = found;
  data.courseId = found.id;
  saveData();

  const [lessonsRes, tasksRes] = await Promise.all([
    fetch(found.lessonsUrl),
    fetch(found.tasksUrl)
  ]);

  const lessonsJson = await lessonsRes.json();
  const tasksJson = await tasksRes.json();

  lessons = Array.isArray(lessonsJson) ? lessonsJson : (lessonsJson.lessons || []);
  tasks = Array.isArray(tasksJson) ? tasksJson : (tasksJson.tasks || []);
}

async function initApp() {
  applyTheme();
  applyDockTranslations();
  try {
    const res = await fetch("courses/index.json");
    const indexJson = await res.json();
    catalog = Array.isArray(indexJson) ? indexJson : (indexJson.courses || []);
    await selectCourse(data.courseId);
    renderPathScreen();
  } catch {
    document.getElementById("appContainer").innerHTML = `
      <div class="score-box" style="margin-top:24px;">
        <div style="font-weight:900;margin-bottom:8px;">Failed to load course data</div>
        <div style="font-size:13px;color:var(--muted);line-height:1.5;">
          Check <code>courses/index.json</code>, <code>courses/techmech/lessons.json</code>, and <code>courses/techmech/tasks.json</code>.
        </div>
      </div>
    `;
  }
}

document.getElementById("dockPath").addEventListener("click", () => {
  popoverVisible = false;
  renderPathScreen();
});

document.getElementById("dockTasks").addEventListener("click", () => {
  popoverVisible = false;
  renderTasksScreen();
});

document.getElementById("dockNotes").addEventListener("click", () => {
  popoverVisible = false;
  renderNotesScreen();
});

document.getElementById("dockSettings").addEventListener("click", () => {
  popoverVisible = false;
  renderSettingsScreen();
});

initApp();
