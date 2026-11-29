/** The salon behind the door: arched windows over the night skyline, a chandelier and the long candlelit table. */
export default function SalonVista() {
  const skyline = "M172 620V522H194V620ZM196 620V542H210V620ZM214 620V467H228V620ZM232 620V431H246V620ZM246 620V538H260V620ZM262 620V543H288V620ZM288 620V452H302V620ZM302 620V529H332V620ZM332 620V545H362V620ZM366 620V459H388V620ZM482 620V565H500V620ZM504 620V533H522V620ZM524 620V501H542V620ZM542 620V531H572V620ZM576 620V557H594V620ZM598 620V489H628V620ZM628 620V558H650V620ZM654 620V498H668V620ZM668 620V544H698V620ZM700 620V516H718V620ZM583 620V470h4v-70h4v-66h3.5v-58h3l2.5-76 2.5 76h3v58h3.5v66h4v70h4V620ZM812 620V434H838V620ZM840 620V487H862V620ZM862 620V530H880V620ZM884 620V416H906V620ZM908 620V436H930V620ZM932 620V532H962V620ZM962 620V443H992V620ZM992 620V512H1014V620ZM1016 620V540H1028V620Z";
  return (
    <svg className="sn-vista" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="sn-wall" cx="600" cy="560" r="760" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6b4330" />
          <stop offset="0.45" stopColor="#331e20" />
          <stop offset="1" stopColor="#120b10" />
        </radialGradient>
        <linearGradient id="sn-sky" x1="0" y1="130" x2="0" y2="620" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#070b22" />
          <stop offset="0.6" stopColor="#1b2553" />
          <stop offset="1" stopColor="#6d4a5e" />
        </linearGradient>
        <radialGradient id="sn-glow">
          <stop offset="0" stopColor="#ffd08a" stopOpacity="0.85" />
          <stop offset="0.3" stopColor="#ffb466" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ffb466" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sn-stick" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a5630" />
          <stop offset="0.5" stopColor="#f3dcae" />
          <stop offset="1" stopColor="#7a5630" />
        </linearGradient>
        <radialGradient id="sn-cloth" cx="600" cy="668" r="560" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 440) scale(1 0.34)">
          <stop offset="0" stopColor="#fbeccf" />
          <stop offset="0.45" stopColor="#c59b72" />
          <stop offset="1" stopColor="#3d2a25" />
        </radialGradient>
        <linearGradient id="sn-drape" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1d0a12" />
          <stop offset="0.3" stopColor="#4d1c2b" />
          <stop offset="0.5" stopColor="#260d17" />
          <stop offset="0.75" stopColor="#5a2232" />
          <stop offset="1" stopColor="#1d0a12" />
        </linearGradient>
        <pattern id="sn-lights" width="13" height="17" patternUnits="userSpaceOnUse">
          <rect x="2" y="3" width="1.3" height="1.8" fill="#ffcf8a" fillOpacity="0.75" />
          <rect x="8" y="7" width="1.1" height="1.5" fill="#fff0cf" fillOpacity="0.45" />
          <rect x="5" y="13" width="1.2" height="1.6" fill="#ffcf8a" fillOpacity="0.55" />
        </pattern>
        <radialGradient id="sn-vignette" cx="600" cy="430" r="720" gradientUnits="userSpaceOnUse">
          <stop offset="0.45" stopColor="#0a0709" stopOpacity="0" />
          <stop offset="1" stopColor="#0a0709" stopOpacity="0.9" />
        </radialGradient>
      </defs>

      <rect width="1200" height="800" fill="url(#sn-wall)" />
      <path d="M170 620V250a110 110 0 0 1 220 0V620Z M480 620V250a120 120 0 0 1 240 0V620Z M810 620V250a110 110 0 0 1 220 0V620Z" fill="url(#sn-sky)" />
      <path d="M262 226a22 22 0 1 0 22 30a17 17 0 0 1-22-30Z" fill="#f6ead0" fillOpacity="0.9" />
      <path d={skyline} fill="#080a1c" />
      <path d={skyline} fill="url(#sn-lights)" />
      <path d="M170 622V250a110 110 0 0 1 220 0V622 M480 622V250a120 120 0 0 1 240 0V622 M810 622V250a110 110 0 0 1 220 0V622" fill="none" stroke="url(#sn-stick)" strokeWidth="5" />
      <path d="M280 140V620M170 250H390M170 440H390 M600 130V620M480 250H720M480 440H720 M920 140V620M810 250H1030M810 440H1030" fill="none" stroke="#c99e67" strokeOpacity="0.7" strokeWidth="2" />

      <g className="sn-vista-sconces">
        <circle cx="435" cy="352" r="78" fill="url(#sn-glow)" className="sn-vista-glow" />
        <circle cx="765" cy="352" r="78" fill="url(#sn-glow)" className="sn-vista-glow" />
        <path d="M435 420v-44m-10 0h20M765 420v-44m-10 0h20" fill="none" stroke="url(#sn-stick)" strokeWidth="3" />
        <path d="M435 374c-4-5-3-10 0-16 3 6 4 11 0 16ZM765 374c-4-5-3-10 0-16 3 6 4 11 0 16Z" fill="#ffe6ad" />
      </g>
      <rect y="620" width="1200" height="180" fill="#150d11" />
      <path d="M170 620h220l40 180H110Z M480 620h240l50 180H430Z M810 620h220l60 180H770Z" fill="#33407a" fillOpacity="0.14" />
      <path d="M0 0H150C128 220 168 430 96 800H0Z M1200 0H1050c22 220-18 430 54 800h96Z" fill="url(#sn-drape)" />
      <path d="M96 800C140 560 150 300 150 0M1104 800C1060 560 1050 300 1050 0" fill="none" stroke="#c99e67" strokeOpacity="0.35" strokeWidth="1.5" />

      <circle cx="600" cy="160" r="270" fill="url(#sn-glow)" className="sn-vista-glow" />
      <path d="M600 0V96M600 222v16" stroke="#c99e67" strokeWidth="2" />
      <path d="M516 118q84 32 168 0M472 164q128 32 256 0M524 206q76 32 152 0" fill="none" stroke="url(#sn-stick)" strokeWidth="3" />
      <g fill="#fff6dc">
          <circle cx="516" cy="118" r="2.6" /><circle cx="537" cy="125" r="2.6" /><circle cx="558" cy="130" r="2.6" /><circle cx="579" cy="133" r="2.6" />
          <circle cx="600" cy="134" r="2.6" /><circle cx="621" cy="133" r="2.6" /><circle cx="642" cy="130" r="2.6" /><circle cx="663" cy="125" r="2.6" />
          <circle cx="684" cy="118" r="2.6" /><circle cx="472" cy="164" r="2.6" /><circle cx="493.3" cy="168.9" r="2.6" /><circle cx="514.7" cy="172.9" r="2.6" />
          <circle cx="536" cy="176" r="2.6" /><circle cx="557.3" cy="178.2" r="2.6" /><circle cx="578.7" cy="179.6" r="2.6" /><circle cx="600" cy="180" r="2.6" />
          <circle cx="621.3" cy="179.6" r="2.6" /><circle cx="642.7" cy="178.2" r="2.6" /><circle cx="664" cy="176" r="2.6" /><circle cx="685.3" cy="172.9" r="2.6" />
          <circle cx="706.7" cy="168.9" r="2.6" /><circle cx="728" cy="164" r="2.6" /><circle cx="524" cy="206" r="2.6" /><circle cx="549.3" cy="214.9" r="2.6" />
          <circle cx="574.7" cy="220.2" r="2.6" /><circle cx="600" cy="222" r="2.6" /><circle cx="625.3" cy="220.2" r="2.6" /><circle cx="650.7" cy="214.9" r="2.6" />
          <circle cx="676" cy="206" r="2.6" />
        <circle cx="600" cy="244" r="5" />
      </g>

      <g fill="#1d1216" stroke="#c99e67" strokeOpacity="0.5" strokeWidth="1.5">
        <path d="M244 650V572c0-20 16-34 35-34s35 14 35 34V650Z" />
        <path d="M364 650V572c0-20 16-34 35-34s35 14 35 34V650Z" />
        <path d="M484 650V572c0-20 16-34 35-34s35 14 35 34V650Z" />
        <path d="M646 650V572c0-20 16-34 35-34s35 14 35 34V650Z" />
        <path d="M766 650V572c0-20 16-34 35-34s35 14 35 34V650Z" />
        <path d="M886 650V572c0-20 16-34 35-34s35 14 35 34V650Z" />
      </g>
      <path d="M40 800 250 640H950L1160 800Z" fill="url(#sn-cloth)" />
      <path d="M250 640H950" stroke="#fff8e6" strokeOpacity="0.55" strokeWidth="1.5" />
      <g fill="none" stroke="#fff8e6" strokeOpacity="0.6" strokeWidth="1.3">
        <path d="M383 656c0 20 4 26 9 26s9-6 9-26Z M392 682V696M384 696h16" />
        <path d="M799 656c0 20 4 26 9 26s9-6 9-26Z M808 682V696M800 696h16" />
        <path d="M309 708c0 20 4 26 9 26s9-6 9-26Z M318 734V748M310 748h16" />
        <path d="M873 708c0 20 4 26 9 26s9-6 9-26Z M882 734V748M874 748h16" />
        <path d="M543 682c0 20 4 26 9 26s9-6 9-26Z M552 708V722M544 722h16" />
        <path d="M639 682c0 20 4 26 9 26s9-6 9-26Z M648 708V722M640 722h16" />
      </g>
      <ellipse cx="330" cy="706" rx="50" ry="12" fill="#e6d6ba" fillOpacity="0.8" stroke="#c99e67" strokeWidth="1.6" />
      <ellipse cx="870" cy="706" rx="50" ry="12" fill="#e6d6ba" fillOpacity="0.8" stroke="#c99e67" strokeWidth="1.6" />
      <ellipse cx="250" cy="762" rx="62" ry="14.9" fill="#e6d6ba" fillOpacity="0.8" stroke="#c99e67" strokeWidth="1.6" />
      <ellipse cx="950" cy="762" rx="62" ry="14.9" fill="#e6d6ba" fillOpacity="0.8" stroke="#c99e67" strokeWidth="1.6" />
      <g>
        <circle cx="408" cy="558" r="74" fill="url(#sn-glow)" className="sn-vista-glow" />
        <ellipse cx="408" cy="670" rx="70" ry="13" fill="url(#sn-glow)" />
        <path d="M394 668h28l-5-8h-18Z M405 660V592h6V660Z M400 620h16l-2 5h-12Z" fill="url(#sn-stick)" />
        <rect x="403.5" y="572" width="9" height="48" rx="1.5" fill="#f4e4c6" />
        <path className="sn-vista-flame" d="M408 571c-7-7.5-5-16.5 0-27 5 10.5 7 19.5 0 27Z" fill="#ffdc96" />
        <path d="M408 570c-3-4.5-2.5-9 0-14 2.5 5 3 9.5 0 14Z" fill="#fffaf0" />
      </g>
      <g>
        <circle cx="504" cy="538" r="74" fill="url(#sn-glow)" className="sn-vista-glow" />
        <ellipse cx="504" cy="686" rx="70" ry="13" fill="url(#sn-glow)" />
        <path d="M490 684h28l-5-8h-18Z M501 676V572h6V676Z M496 618h16l-2 5h-12Z" fill="url(#sn-stick)" />
        <rect x="499.5" y="552" width="9" height="66" rx="1.5" fill="#f4e4c6" />
        <path className="sn-vista-flame" d="M504 551c-7-7.5-5-16.5 0-27 5 10.5 7 19.5 0 27Z" fill="#ffdc96" />
        <path d="M504 550c-3-4.5-2.5-9 0-14 2.5 5 3 9.5 0 14Z" fill="#fffaf0" />
      </g>
      <g>
        <circle cx="600" cy="550" r="74" fill="url(#sn-glow)" className="sn-vista-glow" />
        <ellipse cx="600" cy="678" rx="70" ry="13" fill="url(#sn-glow)" />
        <path d="M586 676h28l-5-8h-18Z M597 668V584h6V668Z M592 620h16l-2 5h-12Z" fill="url(#sn-stick)" />
        <rect x="595.5" y="564" width="9" height="56" rx="1.5" fill="#f4e4c6" />
        <path className="sn-vista-flame" d="M600 563c-7-7.5-5-16.5 0-27 5 10.5 7 19.5 0 27Z" fill="#ffdc96" />
        <path d="M600 562c-3-4.5-2.5-9 0-14 2.5 5 3 9.5 0 14Z" fill="#fffaf0" />
      </g>
      <g>
        <circle cx="696" cy="530" r="74" fill="url(#sn-glow)" className="sn-vista-glow" />
        <ellipse cx="696" cy="686" rx="70" ry="13" fill="url(#sn-glow)" />
        <path d="M682 684h28l-5-8h-18Z M693 676V564h6V676Z M688 614h16l-2 5h-12Z" fill="url(#sn-stick)" />
        <rect x="691.5" y="544" width="9" height="70" rx="1.5" fill="#f4e4c6" />
        <path className="sn-vista-flame" d="M696 543c-7-7.5-5-16.5 0-27 5 10.5 7 19.5 0 27Z" fill="#ffdc96" />
        <path d="M696 542c-3-4.5-2.5-9 0-14 2.5 5 3 9.5 0 14Z" fill="#fffaf0" />
      </g>
      <g>
        <circle cx="792" cy="554" r="74" fill="url(#sn-glow)" className="sn-vista-glow" />
        <ellipse cx="792" cy="670" rx="70" ry="13" fill="url(#sn-glow)" />
        <path d="M778 668h28l-5-8h-18Z M789 660V588h6V660Z M784 618h16l-2 5h-12Z" fill="url(#sn-stick)" />
        <rect x="787.5" y="568" width="9" height="50" rx="1.5" fill="#f4e4c6" />
        <path className="sn-vista-flame" d="M792 567c-7-7.5-5-16.5 0-27 5 10.5 7 19.5 0 27Z" fill="#ffdc96" />
        <path d="M792 566c-3-4.5-2.5-9 0-14 2.5 5 3 9.5 0 14Z" fill="#fffaf0" />
      </g>
      <rect width="1200" height="800" fill="url(#sn-vignette)" />
    </svg>
  );
}
