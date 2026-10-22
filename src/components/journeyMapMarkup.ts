// Hand-placed journey map (years and positions are fixed on purpose).
export const journeyMapMarkup = `
    <rect x="0" y="0" width="1800" height="920" fill="transparent"/>
    <g>
      <rect class="row" x="0" y="210" width="1800" height="82" fill="#edf0ed"/><rect class="row" x="0" y="292" width="1800" height="82" fill="#f2eadc"/>
      <rect class="row" x="0" y="374" width="1800" height="82" fill="#e8eeea"/><rect class="row" x="0" y="456" width="1800" height="82" fill="#eee9e1"/>
      <rect class="row" x="0" y="538" width="1800" height="82" fill="#e8edf2"/><rect class="row" x="0" y="620" width="1800" height="82" fill="#f0e6e3"/>
      <rect class="row" x="0" y="702" width="1800" height="82" fill="#e8ecec"/><rect class="row" x="0" y="784" width="1800" height="82" fill="#e3eeeb"/>
      <text class="domain" x="16" y="257">Public + Education</text><text class="domain" x="16" y="339">Retail + Consumer</text>
      <text class="domain" x="16" y="421">Military + HR</text><text class="domain" x="16" y="503">Healthcare</text>
      <text class="domain" x="16" y="585">Disability + Accessibility</text><text class="domain" x="16" y="667">Robotics + HRI</text>
      <text class="domain" x="16" y="749">Enterprise</text><text class="domain" x="16" y="831">Simulation + AI</text>
    </g>
    <g>
      <line class="guide" x1="210" y1="120" x2="210" y2="866"/><line class="guide" x1="390" y1="120" x2="390" y2="866"/>
      <line class="guide" x1="570" y1="120" x2="570" y2="866"/><line class="guide" x1="750" y1="120" x2="750" y2="866"/>
      <line class="guide" x1="930" y1="120" x2="930" y2="866"/><line class="guide" x1="1110" y1="120" x2="1110" y2="866"/>
      <line class="guide" x1="1290" y1="120" x2="1290" y2="866"/><line class="guide" x1="1470" y1="120" x2="1470" y2="866"/>
      <line class="guide" x1="1650" y1="120" x2="1650" y2="866"/>
      <text class="year" x="198" y="106">2020</text><text class="year" x="378" y="106">2021</text><text class="year" x="558" y="106">2022</text>
      <text class="year" x="738" y="106">2023</text><text class="year" x="918" y="106">2024</text><text class="year" x="1098" y="106">2025</text>
      <text class="year" x="1278" y="106">2026</text><text class="year" x="1458" y="106">2027</text><text class="year" x="1636" y="106">2028+</text>
    </g>
    <g>
      <text class="domain" x="16" y="151">Career context</text><line x1="210" y1="155" x2="1720" y2="155" stroke="#171714" stroke-width="2"/>
      <path d="M1720 155l-10-6m10 6l-10 6" fill="none" stroke="#171714" stroke-width="2"/>
      <circle cx="210" cy="155" r="5" fill="#171714"/><text class="career" x="210" y="140">Business × Data</text>
      <circle cx="390" cy="155" r="5" fill="#171714"/><text class="career" x="390" y="140">GRU</text>
      <circle cx="470" cy="155" r="5" fill="#171714"/><text class="career" x="470" y="177">SDI Lab</text>
      <circle cx="570" cy="155" r="5" fill="#171714"/><text class="career" x="570" y="140">Army + Master’s</text>
      <circle cx="1110" cy="155" r="5" fill="#171714"/><text class="career" x="1110" y="140">Samsung · Jul 2025</text>
      <circle cx="1290" cy="155" r="5" fill="#171714"/><text class="career" x="1290" y="140">UPenn</text>
      <line class="now" x1="1340" y1="75" x2="1340" y2="866"/><text x="1350" y="88" fill="#b94635" font-family="monospace" font-weight="700">NOW</text>
    </g>
    <g id="routes">
      <path class="route dt" data-route="dt" stroke="var(--dt)" d="M390 251 C420 251 420 333 470 333 C570 333 680 570 930 570 C940 570 940 497 970 497 C1000 497 1000 661 1000 661 C1050 661 1120 743 1180 743 C1220 743 1245 579 1280 579"/>
      <path class="route data" data-route="data" stroke="var(--data)" d="M210 155 C260 210 310 333 470 333 C560 333 560 333 650 333 C750 333 790 415 930 415 C930 415 930 570 1010 570 C1070 570 1080 743 1150 743 C1210 743 1220 579 1290 579 C1310 579 1320 825 1340 825"/>
      <path class="route proto" data-route="proto" stroke="var(--proto)" d="M235 251 C300 251 360 620 650 620 C710 620 740 415 570 415 C700 415 800 497 970 497 C1000 497 950 661 1000 661 C1060 661 1100 743 1180 743 C1220 743 1230 579 1280 579 C1320 579 1320 825 1340 825"/>
      <path class="route agent pre" data-route="agent" stroke="var(--agent)" d="M1010 570 C1080 590 1180 825 1290 825"/>
      <path class="route agent" data-route="agent" stroke="var(--agent)" d="M1290 825 C1310 825 1325 825 1340 825"/>
      <path class="route data future" data-route="data" stroke="var(--data)" d="M1340 579 C1410 579 1400 540 1450 540 M1340 579 C1420 579 1430 575 1510 575"/>
      <path class="route proto future" data-route="proto" stroke="var(--proto)" d="M1340 825 C1400 825 1400 610 1480 610 C1530 610 1530 650 1590 650"/>
      <path class="route agent future" data-route="agent" stroke="var(--agent)" d="M1340 825 C1410 825 1400 825 1470 825 M1470 825 C1510 825 1510 415 1580 415 M1470 825 C1530 825 1530 455 1640 455 M1470 825 C1550 825 1580 825 1660 825"/>
      <path class="route dt future" data-route="dt" stroke="var(--dt)" d="M1340 579 C1410 579 1400 497 1490 497"/>
    </g>
    <g id="nodes">
      <g data-href="/project/undergraduate-works" class="node" data-methods="dt proto" data-title="Undergraduate Works" data-meta="2020–2021 · early service design" transform="translate(235 251)"><circle r="8" stroke="var(--proto)"/><text class="label" x="12" y="-5">Undergraduate</text><text class="label" x="12" y="10">Works</text></g>
      <g data-href="/project/mcst-public-communication" class="node" data-methods="dt" data-title="Public Communication" data-meta="2021 · MCST co-design" transform="translate(390 251)"><circle r="9" stroke="var(--dt)"/><text class="label" x="12" y="-4">Public</text><text class="label" x="12" y="11">Communication</text></g>
      <g data-href="/project/starfield-existing-branch" class="node" data-methods="dt data" data-title="Starfield family" data-meta="2021 onward · 3 distinct projects" transform="translate(470 333)"><circle class="halo" r="17"/><circle r="11" stroke="var(--data)"/><circle r="6" stroke="var(--dt)"/><text class="label major" x="24" y="-12">Starfield</text><line class="family-spoke" x1="17" y1="0" x2="50" y2="0"/><circle cx="58" cy="-13" r="4" fill="var(--paper)" stroke="var(--data)"/><text class="micro" x="68" y="-10">Existing</text><circle cx="58" cy="2" r="4" fill="var(--paper)" stroke="var(--data)"/><text class="micro" x="68" y="5">New #1</text><circle cx="58" cy="17" r="4" fill="var(--paper)" stroke="var(--dt)"/><text class="micro" x="68" y="20">New #2</text></g>
      <g data-href="/project/samsung-lifelog-minifridge" class="node" data-methods="data proto" data-title="Samsung Appliance Research" data-meta="2022–2024 · research-lab projects during Army period" transform="translate(650 333)"><circle class="halo" r="17"/><circle r="11" stroke="var(--data)"/><circle r="6" stroke="var(--proto)"/><text class="label major" x="24" y="-11">Samsung Appliance</text><text class="label major" x="24" y="5">Research</text><circle cx="33" cy="22" r="4" fill="var(--paper)" stroke="var(--data)"/><text class="micro" x="43" y="25">Brand Fandom · Mini-Fridge · Raemian</text></g>
      <g data-href="/project/military-3d-battlefield-mapping" class="node" data-methods="proto dt" data-title="3D Battlefield Map" data-meta="2022 · military spatial-training prototype" transform="translate(570 415)"><circle r="9" stroke="var(--proto)"/><text class="label" x="12" y="4">3D Battlefield Map</text></g>
      <g class="node" data-methods="dt proto" data-title="AIEX" data-meta="2024–2025 · design education and hackathons" transform="translate(900 251)"><circle r="8" stroke="var(--dt)"/><text class="label" x="12" y="4">AIEX</text></g>
      <g data-href="/research/military-life-cycle-pattern" class="node" data-methods="data dt" data-title="Soldier Life-Cycle" data-meta="2024 · published Dec 2024" transform="translate(930 415)"><circle r="9" stroke="var(--data)"/><text class="label" x="12" y="4">Soldier Life-Cycle</text></g>
      <g data-href="/project/disability-as-market" class="node" data-methods="dt data proto" data-title="NRC Rehab Research" data-meta="2024 · rehabilitation/aging research and hackathon" transform="translate(930 570)"><circle class="halo" r="16"/><circle r="11" stroke="var(--dt)"/><circle r="6" stroke="var(--data)"/><text class="label major" x="22" y="-4">NRC Rehab</text><text class="label major" x="22" y="12">Research · 2024</text></g>
      <g data-href="/project/saihst-hospital-metaverse" class="node" data-methods="dt proto" data-title="Hospital App" data-meta="2024–2025 · SAIHST" transform="translate(970 497)"><circle r="10" stroke="var(--proto)"/><text class="label" x="13" y="4">Hospital App</text></g>
      <g data-href="/project/vip-concierge-robot" class="node" data-methods="dt proto" data-title="VIP Robot" data-meta="Oct 2024–Jun 2025 · node originates in 2024" transform="translate(950 661)"><circle r="10" stroke="var(--proto)"/><text class="label" x="13" y="4">VIP Robot · 2024</text></g>
      <g data-href="/research/disability-persona-augmentation" class="node" data-methods="data agent dt" data-title="Master’s Thesis" data-meta="Jun 2025 · disability persona augmentation" transform="translate(1110 570)"><circle class="halo" r="18"/><circle r="12" stroke="var(--data)"/><circle r="7" stroke="var(--agent)"/><text class="label major" x="24" y="-3">Master’s Thesis</text><text class="micro" x="24" y="13">JUN 2025</text></g>
      <g data-href="/project/samsung-ax-dashboard" class="node" data-methods="data proto" data-title="Demand Dashboard" data-meta="2025–2026 · Samsung" transform="translate(1150 743)"><circle r="10" stroke="var(--data)"/><text class="label" x="-6" y="-15">Demand Dashboard</text></g>
      <g data-href="/project/samsung-bixby-cooking-assistant" class="node" data-methods="dt proto" data-title="Bixby Assistant" data-meta="2025–2026 · Samsung" transform="translate(1180 743)"><circle r="10" stroke="var(--dt)"/><text class="label" x="13" y="5">Bixby</text></g>
      <g data-href="/greenhouse" class="node current" data-methods="dt proto data" data-title="Greenhouse" data-meta="2026 · participatory spatial redesign" transform="translate(1260 579)"><circle class="outer" r="15"/><circle r="10" stroke="var(--proto)"/><text class="label" x="17" y="4">Greenhouse</text><rect class="badge" x="92" y="-8" width="15" height="18" rx="2"/><text class="micro" x="96" y="5">P</text></g>
      <g data-href="/disability/tom" class="node current" data-methods="proto dt" data-title="TOM@Penn" data-meta="2026 · provisional method mapping" transform="translate(1290 610)"><circle class="outer" r="14"/><circle r="9" stroke="#777"/><text class="label" x="17" y="4">TOM@Penn ?</text></g>
      <g data-href="/research/idd-agent-simulation" class="node current" data-methods="agent data proto" data-title="IDD Agent Testbed" data-meta="2026 · active research" transform="translate(1290 825)"><circle class="outer" r="18"/><circle r="12" stroke="var(--agent)"/><circle r="6" stroke="var(--data)"/><text class="label major" x="23" y="-4">IDD Agent Testbed</text><text class="micro" x="23" y="12">2026 · active</text></g>
      <g data-href="/research/manufacturing-worker-training-paper" class="node current" data-methods="data proto" data-title="Factory Training" data-meta="2025–2026 · agentic status unverified" transform="translate(1110 825)"><circle class="outer" r="14"/><circle r="9" stroke="#777"/><text class="label" x="13" y="4">Factory Training ?</text></g>
      <g data-href="/research/developmental-disability-paper-1-ijhci" class="node future" data-methods="data" data-title="Vineland Mapping Paper" data-meta="Planned" transform="translate(1450 540)"><circle r="9" stroke="var(--data)"/><text class="label" x="12" y="4">Vineland Mapping Paper</text></g>
      <g data-href="/research/developmental-disability-paper-2-ridd" class="node future" data-methods="data" data-title="Cluster Validation Paper" data-meta="Planned" transform="translate(1510 575)"><circle r="9" stroke="var(--data)"/><text class="label" x="12" y="4">Cluster Validation Paper</text></g>
      <g data-href="/research/hospital-inpatient-persona" class="node future" data-methods="dt data" data-title="Inpatient Persona Study" data-meta="Planned" transform="translate(1490 497)"><circle r="9" stroke="var(--dt)"/><text class="label" x="12" y="4">Inpatient Persona Study</text></g>
      <g data-href="/research/physical-disability-3d-sim" class="node future" data-methods="agent proto data" data-title="Physical Disability 3D Sim" data-meta="Planned" transform="translate(1480 610)"><circle r="9" stroke="var(--proto)"/><text class="label" x="12" y="4">Physical Disability 3D Sim</text></g>
      <g data-href="/research/assistive-device-mapping" class="node future" data-methods="agent proto data" data-title="Assistive-Tech Matching" data-meta="Planned" transform="translate(1590 650)"><circle r="9" stroke="var(--proto)"/><text class="label" x="12" y="4">Assistive-Tech Matching</text></g>
      <g data-href="/research/military-hr-simulation" class="node future" data-methods="agent data" data-title="Military HR Simulation" data-meta="Planned" transform="translate(1580 415)"><circle r="9" stroke="var(--agent)"/><text class="label" x="12" y="4">Military HR Simulation</text></g>
      <g data-href="/research/wargame-simulation" class="node future" data-methods="agent data dt" data-title="Wargame Simulation" data-meta="Planned" transform="translate(1640 455)"><circle r="9" stroke="var(--agent)"/><text class="label" x="12" y="4">Wargame Simulation</text></g>
      <g data-href="/research/consumer-experience-simulation" class="node future" data-methods="agent data" data-title="Consumer Experience Simulation" data-meta="Planned" transform="translate(1660 825)"><circle r="9" stroke="var(--agent)"/><text class="label" x="-154" y="-14">Consumer Experience Simulation</text></g>
    </g>
  `;
