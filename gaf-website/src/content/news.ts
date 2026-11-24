import { site } from '../config/site';

export type NewsBlock = {
  /** Optional section heading shown above this paragraph. */
  heading?: string;
  text: string;
  /** Emphasis for a closing line the announcement marks as bold. */
  strong?: boolean;
};

export type NewsImage = {
  src: string;
  alt: string;
};

export type NewsUpdate = {
  publishedOn: string;
  title: string;
  text: string;
  /** Structured body. When present, this is shown instead of the single `text` paragraph. */
  blocks?: NewsBlock[];
  /** Phrases in `text` that link to another page. Match the visible phrase, without italic markers. */
  links?: { text: string; href: string }[];
  image?: NewsImage;
};

/**
 * News & Updates.
 * Add a complete announcement here. Items are listed newest first.
 * Do not invent dates, headlines, or announcement text.
 */
export const newsContent = {
  metaDescription:
    'News and updates from Golden Archive Foundation about projects, publications, programs, and institutional announcements.',
  intro:
    'Follow the latest news from Golden Archive Foundation, including our projects, research, publications, and opportunities to get involved.',
  empty: 'There are no updates to show yet. New items will appear here as they are published.',
  items: [
    {
      publishedOn: '2026-11-23',
      title: 'Fellow Readers Continues Weekly: Silent Reading Night on November 21',
      text: `On Saturday, November 21, Fellow Readers gathered again for a virtual Silent Reading Night organized by Golden Archive Foundation.`,
      image: {
        src: '/assets/news/fellow-readers-november-21.jpg',
        alt: 'Participants in the Fellow Readers Silent Reading Night hold up their books during the online gathering, beside the Golden Archive Foundation logo.',
      },
      blocks: [
        {
          text: `On Saturday, November 21, Fellow Readers gathered again for a virtual Silent Reading Night organized by Golden Archive Foundation. Readers joined from their own homes, each with a book of their choosing, for a shared evening devoted to quiet reading.`,
        },
        {
          text: `Following this gathering, Fellow Readers will now meet every Saturday evening. The format remains the same: participants bring their own books, read in company online, and enjoy a calm, welcoming space dedicated to reading—without assigned titles or required discussion.`,
        },
        {
          text: `Registration for upcoming Silent Reading Nights is open on Eventbrite.`,
        },
        {
          text: `View Event & Register on Eventbrite`,
          strong: true,
        },
      ],
      links: [
        {
          text: 'View Event & Register on Eventbrite',
          href: 'https://www.eventbrite.com/e/fellow-readers-virtual-silent-reading-night-tickets-2005207484565',
        },
      ],
    },
    {
      publishedOn: '2026-11-13',
      title: 'Fellow Readers Gathered for an Evening of Silent Reading',
      text: `On November 12, Fellow Readers, an online silent reading gathering organized by Golden Archive Foundation, brought readers together for an evening dedicated to books and the simple pleasure of reading.`,
      image: {
        src: '/assets/news/fellow-readers-november-12.jpg',
        alt: 'Participants in the Fellow Readers online gathering hold up their books: The Night Battles, The Magus, The Written World, and Slow Productivity, beside the Golden Archive Foundation logo.',
      },
      blocks: [
        {
          text: `On November 12, Fellow Readers, an online silent reading gathering organized by Golden Archive Foundation, brought readers together for an evening dedicated to books and the simple pleasure of reading.`,
        },
        {
          text: `The idea behind Fellow Readers is straightforward: people can come together to read without having to read the same book, follow a prescribed reading list, or participate in a formal discussion. Each reader brings their own book and enjoys a quiet reading session in the company of others.`,
        },
        {
          text: `Although the gathering takes place online, it offers something that solitary reading does not always provide: a shared time and space devoted entirely to reading.`,
        },
        {
          text: `We thank everyone who joined us and look forward to welcoming readers to future Fellow Readers gatherings.`,
        },
      ],
    },
    {
      publishedOn: '2026-11-10',
      title: 'Golden Archive Foundation Launches Its First Public Event: Fellow Readers',
      text: `Golden Archive Foundation is launching its first public event, Fellow Readers: Virtual Silent Reading Club, an online gathering that brings readers together to enjoy the simple pleasure of reading in shared company.`,
      blocks: [
        {
          text: `Golden Archive Foundation is launching its first public event, **Fellow Readers: Virtual Silent Reading Club**, an online gathering that brings readers together to enjoy the simple pleasure of reading in shared company.`,
        },
        {
          text: `Unlike traditional book clubs, a silent reading club does not require participants to read the same book. Everyone can bring a book of their own choosing and spend time reading alongside others in a relaxed virtual setting. The emphasis is on making time for reading rather than following an assigned reading list or preparing for a discussion.`,
        },
        {
          text: `Fellow Readers is part of the Foundation's commitment to public education, literature, and community engagement. Through this initiative, Golden Archive Foundation hopes to encourage regular reading habits and create a welcoming space for people who share an interest in books.`,
        },
        {
          text: `Readers interested in joining can find event details and registration information on Eventbrite.`,
        },
        {
          text: `View Event & Register on Eventbrite`,
          strong: true,
        },
      ],
      links: [
        {
          text: 'View Event & Register on Eventbrite',
          href: 'https://www.eventbrite.com/e/fellow-readers-virtual-silent-reading-club-tickets-2004509873993',
        },
      ],
    },
    {
      publishedOn: '2026-10-28',
      title: 'Golden Archive Foundation Launches Its Official Substack Publication',
      text: `Golden Archive Foundation is pleased to announce the launch of its official publication on Substack, expanding opportunities for readers to engage with the Foundation's research, publications, and cultural heritage initiatives.`,
      blocks: [
        {
          text: `Golden Archive Foundation is pleased to announce the launch of its official publication on Substack, expanding opportunities for readers to engage with the Foundation's research, publications, and cultural heritage initiatives.`,
        },
        {
          text: `As a nonprofit organization dedicated to preserving cultural heritage and bringing greater visibility to overlooked literary works, Golden Archive Foundation seeks to make historical knowledge and literary research accessible to a wider audience.`,
        },
        {
          text: `The new Substack publication will serve as an additional channel for sharing research articles, stories from literary history, perspectives on translation and cultural transmission, and updates on the Foundation's ongoing initiatives.`,
        },
        {
          heading: 'Our First Publication',
          text: `The launch includes “The Lost Books That Were Never Lost,” an article exploring how works of literature can survive for centuries while remaining unfamiliar to readers beyond their original languages and cultural traditions.`,
        },
        {
          text: `Through examples drawn from the histories of the Brothers Grimm, Pinocchio, *The Sarashina Diary*, and *The Book of Dede Korkut*, the article examines how translation, adaptation, and publishing decisions influence the circulation and recognition of literary works.`,
        },
        {
          heading: 'Expanding Our Community',
          text: `Through Substack, Golden Archive Foundation hopes to connect with readers, researchers, historians, translators, librarians, and others interested in literature and cultural heritage.`,
        },
        {
          text: `The Foundation also welcomes individuals who wish to contribute their time, knowledge, and skills through volunteer opportunities supporting its cultural and research initiatives.`,
        },
        {
          text: `The Foundation's official website will remain the primary home for its projects, research publications, and institutional information, while Substack will provide an additional way to discover and follow its work.`,
        },
        {
          text: `Visit our official Substack publication to explore our articles and follow future updates.`,
          strong: true,
        },
      ],
      links: [
        {
          text: 'The Lost Books That Were Never Lost',
          href: '/research/articles/the-lost-books-that-were-never-lost',
        },
        { text: 'volunteer opportunities', href: '/volunteer' },
        ...(site.socialLinks.substack
          ? [{ text: 'official Substack publication', href: site.socialLinks.substack }]
          : []),
      ],
    },
    {
      publishedOn: '2026-10-16',
      title: 'Online Donations Now Available',
      text: `The online donation page is now open. A contribution may be made once, or each month, toward the Foundation's work in cultural preservation, historical research, and public education.`,
    },
    {
      publishedOn: '2026-10-05',
      title: 'Worlds Imagined Project Launched',
      text: `*Worlds Imagined* is a new initiative exploring the creative imagination and its expression in literature, art, and cultural heritage. Further developments will be shared as the work progresses.`,
      links: [{ text: 'Worlds Imagined', href: '/projects/worlds' }],
    },
    {
      publishedOn: '2026-09-30',
      title: 'Hidden Works Discovery Project Launched',
      text: `*Hidden Works* is devoted to identifying historically significant works that deserve renewed attention and wider accessibility. It invites the discovery of overlooked cultural and literary treasures.`,
      links: [{ text: 'Hidden Works', href: '/projects/hidden-works' }],
    },
    {
      publishedOn: '2026-09-29',
      title: 'Golden Archive Foundation Joins Facebook and Instagram',
      text: `Official pages are now open on Facebook and Instagram. Follow them for news of projects, research, publications, and ways to take part in preserving and sharing cultural heritage.`,
      links: [
        ...(site.socialLinks.facebook
          ? [{ text: 'Facebook', href: site.socialLinks.facebook }]
          : []),
        ...(site.socialLinks.instagram
          ? [{ text: 'Instagram', href: site.socialLinks.instagram }]
          : []),
      ],
    },
    {
      publishedOn: '2026-09-28',
      title: 'Volunteer Opportunities Now Open',
      text: `Volunteer applications are open. Anyone who wishes to give time or expertise to cultural preservation, research, education, or the Foundation's other activities is welcome to take part.`,
    },
    {
      publishedOn: '2026-09-26',
      title: 'Golden Archive Foundation Website Goes Live',
      text: `The official website is live. It is a home for the Foundation's work in cultural preservation, historical research, and public education, where visitors can read about the mission, explore the projects, and follow upcoming research and publications.`,
    },
  ] satisfies NewsUpdate[],
};

export function newsTextSegments(
  text: string,
): Array<{ text: string; italic: boolean; strong: boolean }> {
  const segments: Array<{ text: string; italic: boolean; strong: boolean }> = [];
  const pattern = /\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) {
      segments.push({ text: text.slice(last, index), italic: false, strong: false });
    }
    const strong = match[1] !== undefined;
    segments.push({
      text: (strong ? match[1] : match[2]) ?? '',
      italic: !strong,
      strong,
    });
    last = index + match[0].length;
  }
  if (last < text.length) {
    segments.push({ text: text.slice(last), italic: false, strong: false });
  }
  return segments;
}

export function linkedParts(
  text: string,
  links: { text: string; href: string }[] = [],
): Array<{ text: string; href?: string }> {
  const usable = links.filter((link) => link.text && link.href);
  if (usable.length === 0) return [{ text }];
  const parts: Array<{ text: string; href?: string }> = [];
  let rest = text;
  while (rest.length > 0) {
    let earliest: { index: number; link: { text: string; href: string } } | null = null;
    for (const link of usable) {
      const index = rest.indexOf(link.text);
      if (index === -1) continue;
      if (
        !earliest ||
        index < earliest.index ||
        (index === earliest.index && link.text.length > earliest.link.text.length)
      ) {
        earliest = { index, link };
      }
    }
    if (!earliest) {
      parts.push({ text: rest });
      break;
    }
    if (earliest.index > 0) parts.push({ text: rest.slice(0, earliest.index) });
    parts.push({ text: earliest.link.text, href: earliest.link.href });
    rest = rest.slice(earliest.index + earliest.link.text.length);
  }
  return parts;
}

export function newsInDateOrder(items: NewsUpdate[]): NewsUpdate[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const aDate = a.item.publishedOn.trim();
      const bDate = b.item.publishedOn.trim();
      if (aDate && bDate && aDate !== bDate) return bDate.localeCompare(aDate);
      if (aDate && !bDate) return -1;
      if (!aDate && bDate) return 1;
      return a.index - b.index;
    })
    .map(({ item }) => item);
}

export function formatNewsDate(iso: string): string {
  const value = iso.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const [year, month, day] = value.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
