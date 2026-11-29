/**
 * Structure of the live udruga-penkala.hr site.
 *
 * This pass creates the complete page/menu skeleton with the original URLs.
 * Content is deliberately not migrated yet — pages use short leads plus a stub
 * notice until the content migration pass.
 */

export interface StructureNode {
  /** Croatian URL, matching the current website (leading and trailing slash). */
  path: string;
  title: string;
  titleEn: string;
  lead?: string;
  leadEn?: string;
  children?: StructureNode[];
}

export const homePath = '/';
export const contactPath = '/kontakt/';

export const siteStructure: StructureNode[] = [
  {
    path: '/udruga-penkala/',
    title: 'Udruga Penkala',
    titleEn: 'Association Penkala',
    lead: 'Upoznajte udrugu, njezinu misiju, odbor i načine na koje se možete uključiti.',
    leadEn: 'Learn about the association, its mission, board and ways to get involved.',
    children: [
      {
        path: '/o-nama/',
        title: 'Misija i vizija',
        titleEn: 'Mission and vision',
        lead:
          'Penkala, neprofitna organizacija osnovana 2017. godine, nastala je iz inicijative 20 prijatelja koji su željeli povezati i ojačati hrvatsku znanstvenu zajednicu.',
        leadEn:
          'Penkala, a non-profit organisation founded in 2017, began with 20 friends who wanted to connect and strengthen the Croatian scientific community.',
      },
      {
        path: '/iza-penkale/',
        title: 'Iza Penkale',
        titleEn: 'Behind Penkala',
        children: [
          { path: '/odbor-2026/', title: 'Odbor 2026.', titleEn: 'Board 2026' },
          { path: '/odbor-2025/', title: 'Odbor 2025.', titleEn: 'Board 2025' },
        ],
      },
      { path: '/ukljuci-se/', title: 'Uključi se!', titleEn: 'Join us!' },
      { path: '/podrzi-nas/', title: 'Podrži nas!', titleEn: 'Support us!' },
      {
        path: '/partneri-sponzori-i-donatori/',
        title: 'Partneri, sponzori i donatori',
        titleEn: 'Partners, sponsors and donors',
      },
      { path: '/godisnji-izvjestaji/', title: 'Godišnji izvještaji', titleEn: 'Annual reports' },
    ],
  },
  {
    path: '/mutimir/',
    title: 'Mutimir',
    titleEn: 'Mutimir',
    lead: 'Najveća godišnja interdisciplinarna konferencija mladih hrvatskih istraživača.',
    leadEn: 'The largest annual interdisciplinary conference for young Croatian researchers.',
    children: [
      { path: '/zlatna-penkala/', title: 'Zlatna Penkala', titleEn: 'Golden Penkala' },
      { path: '/mutimir-2026/', title: 'Mutimir 2026', titleEn: 'Mutimir 2026' },
      {
        path: '/mutimir-2025/',
        title: 'Mutimir 2025',
        titleEn: 'Mutimir 2025',
        children: [
          { path: '/mutimir-bilten-2025/', title: 'Sudionici 2025', titleEn: 'Participants 2025' },
          { path: '/raspored-2025/', title: 'Raspored 2025', titleEn: 'Programme 2025' },
          { path: '/mutimir-sponzori-2025/', title: 'Sponzori 2025', titleEn: 'Sponsors 2025' },
        ],
      },
      {
        path: '/mutimir-2024/',
        title: 'Mutimir 2024',
        titleEn: 'Mutimir 2024',
        children: [
          { path: '/mutimir-bilten-2024/', title: 'Sudionici 2024', titleEn: 'Participants 2024' },
          { path: '/raspored-2024/', title: 'Raspored 2024', titleEn: 'Programme 2024' },
          { path: '/sponzori-2024/', title: 'Sponzori 2024', titleEn: 'Sponsors 2024' },
        ],
      },
      {
        path: '/mutimir2023/',
        title: 'Mutimir 2023',
        titleEn: 'Mutimir 2023',
        children: [
          { path: '/mutimir-bilten-2023/', title: 'Sudionici 2023', titleEn: 'Participants 2023' },
          { path: '/raspored-2023/', title: 'Raspored 2023', titleEn: 'Programme 2023' },
          { path: '/sponzori-2023/', title: 'Sponzori 2023', titleEn: 'Sponsors 2023' },
        ],
      },
      {
        path: '/mutimir-2022/',
        title: 'Mutimir 2022',
        titleEn: 'Mutimir 2022',
        children: [
          { path: '/mutimir-bilten-2022/', title: 'Sudionici 2022', titleEn: 'Participants 2022' },
          { path: '/sadrzaj-2022/', title: 'Raspored 2022', titleEn: 'Programme 2022' },
          { path: '/sponzori-2022/', title: 'Sponzori 2022', titleEn: 'Sponsors 2022' },
        ],
      },
      {
        path: '/mutimir-2021/',
        title: 'Mutimir 2021',
        titleEn: 'Mutimir 2021',
        children: [
          { path: '/mutimir-bilten-2021/', title: 'Sudionici 2021', titleEn: 'Participants 2021' },
          { path: '/sadrzaj-2021/', title: 'Raspored 2021', titleEn: 'Programme 2021' },
          { path: '/sponzori-2021/', title: 'Sponzori 2021', titleEn: 'Sponsors 2021' },
        ],
      },
      {
        path: '/mutimir-2020/',
        title: 'Mutimir 2020',
        titleEn: 'Mutimir 2020',
        children: [
          { path: '/mutimir-bilten-2020/', title: 'Sudionici 2020', titleEn: 'Participants 2020' },
          { path: '/raspored/', title: 'Raspored 2020', titleEn: 'Programme 2020' },
          { path: '/predavaci/', title: 'Predavači 2020', titleEn: 'Speakers 2020' },
          { path: '/sponzori-2020/', title: 'Sponzori 2020', titleEn: 'Sponsors 2020' },
        ],
      },
      { path: '/mutimir-arhiva/', title: 'Mutimir 2016–2019', titleEn: 'Mutimir 2016–2019' },
    ],
  },
  {
    path: '/category/penkalin-blog/',
    title: 'Penkalin blog',
    titleEn: 'Penkala blog',
    children: [
      {
        path: '/category/penkalin-blog/znanstvene-teme/',
        title: 'Znanstvene teme',
        titleEn: 'Science topics',
      },
      {
        path: '/category/penkalin-blog/teme-iz-industrije/',
        title: 'Teme iz industrije',
        titleEn: 'Industry topics',
      },
      {
        path: '/category/penkalin-blog/vodic-kroz-doktorate/',
        title: 'Vodič kroz doktorate',
        titleEn: 'PhD guide',
      },
    ],
  },
  {
    path: '/podcast/',
    title: 'Podcast',
    titleEn: 'Podcast',
    lead: 'Penkalin znanstveni podcast: razgovori sa znanstvenicima, akademske teme i aktualni specijali.',
    leadEn: 'The Penkala science podcast: conversations with scientists, academic topics and special series.',
    children: [
      {
        path: '/category/podcast/hrvatske-znanstvenice-i-znanstvenici/',
        title: 'Hrvatske znanstvenice i znanstvenici',
        titleEn: 'Croatian women and men in science',
        lead:
          'U svakoj epizodi razgovaramo s jednom osobom i donosimo njezinu životnu i znanstvenu priču.',
        leadEn: 'In each episode we talk to one person and share their life and research story.',
      },
      {
        path: '/category/podcast/akademske-teme/',
        title: 'Akademske teme',
        titleEn: 'Academic topics',
        lead: 'Podcasti o akademskim, znanstvenim i edukacijskim temama te udrugama i događajima u Hrvatskoj.',
        leadEn: 'Podcasts on academic, scientific and educational topics, associations and events in Croatia.',
      },
      {
        path: '/category/podcast/podcast-specijali/',
        title: 'Specijali',
        titleEn: 'Specials',
        lead: 'Specijal podcasti fokusiraju se na jednu aktualnu temu iz znanstvene perspektive.',
        leadEn: 'Special series focus on one current topic from a scientific perspective.',
        children: [
          {
            path: '/category/podcast/podcast-specijali/umjetna-inteligencija-podcast-specijali/',
            title: 'Umjetna inteligencija',
            titleEn: 'Artificial intelligence',
          },
          {
            path: '/category/podcast/znanstvenici-povratnici/',
            title: 'Znanstvenici povratnici',
            titleEn: 'Returning scientists',
          },
          {
            path: '/category/podcast/ekoloske-teme/',
            title: 'Ekološke teme',
            titleEn: 'Environmental topics',
          },
        ],
      },
      {
        path: '/category/podcast/podcast-znanost-i-industrija/',
        title: 'Znanost i industrija',
        titleEn: 'Science and industry',
        lead: 'Pregled znanja i prilika koje startupove i industriju približavaju znanstvenicima.',
        leadEn: 'An overview of knowledge and opportunities bringing startups and industry closer to researchers.',
      },
    ],
  },
  {
    path: '/znanstvena-spajalica/',
    title: 'Projekti',
    titleEn: 'Projects',
    lead: 'Mapiranje dijaspore, vodiči za povratnike, ScienceUp, otvorena znanost i ostali Penkalini projekti.',
    leadEn: 'Diaspora mapping, guides for returnees, ScienceUp, open science and other Penkala projects.',
    children: [
      {
        path: '/mapa-hrvatskih-znanstvenika-u-svijetu/',
        title: 'Mapa hrvatskih znanstvenika u svijetu',
        titleEn: 'Map of Croatian scientists in the world',
        children: [
          {
            path: '/projekt-mapa-hrvatskih-znanstvenika-povezivanje-i-povratak/',
            title: 'Projekt „Mapa hrvatskih znanstvenika: povezivanje i povratak“',
            titleEn: 'Project “Map of Croatian scientists: connection and return”',
          },
          {
            path: '/mapping-croatian-science-diaspora-survey-202/',
            title: 'Mapping Croatian Science Diaspora – Survey 202',
            titleEn: 'Mapping Croatian Science Diaspora – Survey 202',
          },
          { path: '/networking-program/', title: 'Networking program', titleEn: 'Networking programme' },
          {
            path: '/mapiranje-hrvatskih-znanstvenika-u-uk-u/',
            title: 'Mapiranje hrvatskih znanstvenika u UK-u',
            titleEn: 'Mapping Croatian scientists in the UK',
          },
          { path: '/faq-cesta-pitanja/', title: 'FAQ / Česta pitanja', titleEn: 'FAQ / Frequently asked questions' },
        ],
      },
      {
        path: '/vodic-za-znanstvenike-povratnike-u-hrvatsku/',
        title: 'Vodič za znanstvenike povratnike u Hrvatsku',
        titleEn: 'Guide for scientists returning to Croatia',
      },
      {
        path: '/scienceup-kad-znanost-sretne-startup-ekosustav/',
        title: 'ScienceUp – kad znanost sretne startup ekosustav',
        titleEn: 'ScienceUp – when science meets the startup ecosystem',
        children: [
          { path: '/category/scienceup-dogadaji/', title: 'ScienceUp događaji', titleEn: 'ScienceUp events' },
          {
            path: '/scienceup-repozitorij-materijala/',
            title: 'ScienceUp repozitorij materijala',
            titleEn: 'ScienceUp materials repository',
          },
        ],
      },
      {
        path: '/popis-znanstvenih-prilika/',
        title: 'Istražilica: Popis znanstvenih prilika',
        titleEn: 'Istražilica: Research opportunities',
      },
      { path: '/eurodoc/', title: 'Eurodoc', titleEn: 'Eurodoc' },
      {
        path: '/otvorena-znanost/',
        title: 'Otvorena znanost',
        titleEn: 'Open science',
        children: [
          {
            path: '/open-access-week/',
            title: 'Open Access Week',
            titleEn: 'Open Access Week',
            children: [
              {
                path: '/oaweek2025/',
                title: 'Međunarodni open access week 2025',
                titleEn: 'International Open Access Week 2025',
              },
            ],
          },
          {
            path: '/osistrazivanje/',
            title: 'Istraživanje o stavovima i praksama u otvorenoj znanosti u Hrvatskoj',
            titleEn: 'Survey on attitudes and practices in open science in Croatia',
          },
        ],
      },
      { path: '/suradnja-medu-udrugama/', title: 'Suradnja među udrugama', titleEn: 'Collaboration between associations' },
    ],
  },
  {
    path: '/dogadaji/',
    title: 'Događaji',
    titleEn: 'Events',
    lead: 'Nadolazeći događaji, Science@Home, akademske spike, okrugli stolovi i radionice.',
    leadEn: 'Upcoming events, Science@Home, Academic Chats, roundtables and workshops.',
    children: [
      { path: '/nadolazeci/', title: 'Nadolazeći!', titleEn: 'Upcoming!' },
      { path: '/category/sciencehome/', title: 'Science@Home', titleEn: 'Science@Home' },
      {
        path: '/category/znanstvene-spike/',
        title: 'Akademske spike',
        titleEn: 'Academic Chats',
        lead:
          'Online večeri na teme zajedničke znanstvenicima, doktorandima i studentima — više razmjene iskustava nego striktnih predavanja.',
        leadEn:
          'Online evenings on topics shared by researchers, PhD candidates and students — more experience exchange than lectures.',
      },
      { path: '/category/okrugli-stolovi/', title: 'Okrugli stolovi', titleEn: 'Roundtables' },
      { path: '/category/radionice/', title: 'Radionice', titleEn: 'Workshops' },
      {
        path: '/zup/',
        title: 'Znanost u prolazu',
        titleEn: 'Science on the go',
        children: [
          {
            path: '/znanost-u-prolazu-info/',
            title: 'Informacije za znanstvenice',
            titleEn: 'Information for researchers',
          },
        ],
      },
      { path: '/category/sponzorske-novosti/', title: 'Sponzorske novosti', titleEn: 'Sponsor news' },
      { path: '/znanstveni-kvizovi/', title: 'Znanstveni kvizovi', titleEn: 'Science quizzes' },
    ],
  },
];

/** Pages that exist on the live site but are not in the main menu. */
export const utilityPages: StructureNode[] = [
  { path: contactPath, title: 'Kontakt', titleEn: 'Contact' },
];

export interface StructureItem {
  node: StructureNode;
  depth: number;
  parent?: StructureNode;
}

function flatten(nodes: StructureNode[], depth = 0, parent?: StructureNode): StructureItem[] {
  return nodes.flatMap((node) => [
    { node, depth, parent },
    ...flatten(node.children ?? [], depth + 1, node),
  ]);
}

export const structureItems: StructureItem[] = [
  ...flatten(siteStructure),
  ...utilityPages.map((node) => ({ node, depth: 0 })),
];

export const structurePages: StructureNode[] = structureItems.map((item) => item.node);

export function structureTitle(node: StructureNode, locale: 'hr' | 'en'): string {
  return locale === 'hr' ? node.title : node.titleEn;
}

export function structureLead(node: StructureNode, locale: 'hr' | 'en'): string | undefined {
  return locale === 'hr' ? node.lead : node.leadEn;
}

export function descendantsOf(node: StructureNode): StructureItem[] {
  return flatten(node.children ?? [], 1, node);
}
