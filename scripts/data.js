/* =========================================================
   PORTFOLIO DATA
   Edit this file to update the content of the site.
   ========================================================= */
window.PORTFOLIO_DATA = {

    /* ---------- EXPERIENCE (quests) ---------- */
    experience: [
        {
            kind: 'MAIN QUEST',
            company: 'SEPLAN — State Secretariat of Planning of Piauí',
            role: 'Intern Developer',
            period: 'SEP 2025 → NOW',
            summary: 'Web solutions for strategic public projects: design, implementation and evolution of institutional systems of the Government of Piauí.',
            missions: [
                'Interfaces in Next.js with Mantine and Tailwind CSS — modern, responsive and accessible screens.',
                'Implementation and integration of APIs in Django, with data managed in PostgreSQL.',
                'Docker for containerization and standardized environments, from development to deploy.',
                'Full development cycle — from concept to production monitoring — together with other developers.'
            ],
            systems: [
                'GIP — Public Investment Management',
                'Diálogos pelo Piauí',
                'OPA — Participatory Budget',
                'Pacto pela Economia — Economic Pact',
                'Balanços — fiscal / financial reports'
            ],
            tools: ['Next.js', 'Mantine', 'Tailwind CSS', 'Django', 'PostgreSQL', 'Docker']
        },
        {
            kind: 'SIDE QUEST · FREELANCE',
            company: 'Seu Canto Imobiliária',
            role: 'Full Stack Developer (Freelancer)',
            period: 'SEP 2026 → NOW · REMOTE',
            summary: 'Development of SeuCanto, a multi-tenant real estate SaaS platform where each agency has its own subdomain and isolated data.',
            missions: [
                'Financial module: bank account screens with per-bank validation.',
                'Generation and download of bank remittance files (CNAB 240/400 standard).',
                'Upload of bank return files with automatic reconciliation tracking.',
                'Owner payouts — from calculation to approval and payment registration.',
                'Team workflow with pull requests, code review, component tests and role-based permissions.'
            ],
            systems: [],
            tools: ['Next.js', 'React', 'TypeScript', 'Mantine', 'Tailwind CSS', 'Django REST Framework', 'PostgreSQL', 'Docker', 'OpenAPI']
        }
    ],

    /* ---------- TOOLS (inventory) ---------- */
    skills: [
        { group: 'FRONT-END', items: [
            ['JavaScript', 'JS'], ['TypeScript', 'TS'], ['React', 'RE'], ['Next.js', 'NX'],
            ['Tailwind CSS', 'TW'], ['Mantine', 'MA']
        ] },
        { group: 'BACK-END', items: [
            ['Python', 'PY'], ['Django', 'DJ'], ['Django REST Framework', 'DRF'], ['Node.js', 'ND'], ['OpenAPI', 'API']
        ] },
        { group: 'DATA', items: [
            ['SQL', 'SQL'], ['PostgreSQL', 'PG'], ['MySQL', 'MY'], ['Power BI', 'BI']
        ] },
        { group: 'DEVOPS & TOOLS', items: [
            ['Docker', 'DK'], ['Git', 'GIT']
        ] }
    ],

    /* ---------- PROJECTS (save files) ---------- */
    projects: [
        {
            title: 'Agende Aqui — Scheduling for Health Professionals',
            img: 'Imagens/agendeaqui.png',
            legendary: true,
            cats: ['web'],
            tags: ['TCC', 'REACT', 'NODE.JS', 'MYSQL'],
            desc: 'Final thesis: web platform for health appointments with non-emergency urgencies, pre-consultation forms and reuse of cancelled slots. Tested with 10 professionals and 11 patients — 81.5 and 89.3 on the SUS usability scale. Published in Revista Tópicos (Nov 2026).',
            links: [
                ['CODE', 'https://github.com/Gabrilinard/agendaweb'],
                ['API', 'https://github.com/Gabrilinard/apis-agenda-web'],
                ['PAPER', 'https://revistatopicos.com.br/artigos/desenvolvimento-de-uma-plataforma-digital-para-agendamento-de-consultas-na-area-da-saude']
            ]
        },
        {
            title: 'Cybercrimes in Piauí (2019–2022)',
            img: 'Imagens/crimecibernetico.png',
            legendary: true,
            cats: ['data'],
            tags: ['PAPER', 'PYTHON', 'CRISP-DM'],
            desc: 'Statistical analysis of official SSP-PI data following CRISP-DM: most frequent cybercrimes, victim age groups, most vulnerable professions and regions with the highest concentration. Published at ENUCOMPI with 5 co-authors.',
            links: [['PAPER', 'https://sol.sbc.org.br/index.php/enucompi/article/view/35672']]
        },
        {
            title: 'Decision Tree Analysis',
            img: 'Imagens/arvoredecisao.png',
            legendary: true,
            cats: ['data'],
            tags: ['ML', 'REPORT'],
            desc: 'Supervised machine learning with decision trees applied to a real prediction problem.',
            links: [['REPORT', 'Imagens/arvore-decisao.pdf']]
        },
        {
            title: 'Bayesian Network Analysis',
            img: 'Imagens/redebayesiana.png',
            legendary: true,
            cats: ['data'],
            tags: ['ML', 'PYTHON', 'REPORT'],
            desc: 'Bayesian Network built with Hill Climb Search to predict Titanic passenger survival from age, sex and ticket class — about 78% accuracy, robust even with incomplete data.',
            links: [['REPORT', 'Imagens/redes-bayesianas.pdf'], ['CODE', 'https://github.com/Gabrilinard/Academia']]
        },
        {
            title: 'Synapse — TEA Website',
            img: 'Imagens/Captura%20de%20Tela%20(28).png',
            cats: ['web'],
            tags: ['EXTENSION PROJECT', 'WEB'],
            desc: 'Website for autistic people and their families: entertainment, learning, meetups, events and supporting articles.',
            links: [['CODE', 'https://github.com/Gabrilinard/Synapsee']]
        },
        {
            title: 'Web Scraping with Python',
            img: 'Imagens/Captura%20de%20Tela%20(87).png',
            cats: ['data'],
            tags: ['PYTHON', 'AUTOMATION'],
            desc: 'Python automation for collecting data from the web.',
            links: [['VIDEO', 'https://youtu.be/tJ0NGpGNijA?si=srsulBTSLmaVCmOE']]
        },
        {
            title: 'Secret Word Game',
            img: 'Imagens/Captura%20de%20Tela%20(2).png',
            cats: ['web', 'game'],
            tags: ['GAME', 'WEB'],
            desc: 'Word-guessing browser game.',
            links: [['PLAY', 'https://meek-basbousa-d48605.netlify.app']]
        },
        {
            title: 'Medication Traceability in Hospital Logistics',
            img: 'Imagens/remedios.png',
            cats: ['data'],
            tags: ['RFID', 'REPORT'],
            desc: 'Study on RFID-based traceability of medication in hospital logistics.',
            links: [['REPORT', 'Imagens/rfid-hu.pdf']]
        },
        {
            title: 'Samba Heads Game',
            img: 'Imagens/sambaheads.png',
            cats: ['game'],
            tags: ['GAME', 'GDD'],
            desc: 'Game design document for a college assignment.',
            links: [['GDD', 'Imagens/samba-heads-gdd.html']]
        }
    ],

    /* ---------- ACHIEVEMENTS ---------- */
    achievements: [
        { icon: '✎', title: 'Published Author', text: 'Co-authored a paper at ENUCOMPI on cybercrime trends in Piauí.' },
        { icon: '✦', title: 'Combo x2', text: 'Agende Aqui published in Revista Tópicos (Nov 2026).' },
        { icon: '⚑', title: 'Joined the Guild', text: 'Intern developer at SEPLAN since September 2025.' },
        { icon: '⌂', title: 'Contract Signed', text: 'Full stack freelancer on the SeuCanto real estate SaaS.' },
        { icon: '⌬', title: 'Machine Learner', text: 'Decision trees and Bayesian networks on real prediction problems.' },
        { icon: '⚙', title: 'Freelancer', text: 'Scraping automations, Power BI dashboards and full websites.' },
        { icon: '⛨', title: 'Security Shield', text: 'ISO 27001 course for the EXIN ISFS information security certification.' },
        { icon: '?', title: '???', text: "Hidden achievement: your team's next project.", locked: true }
    ]
};
