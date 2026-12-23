export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectDownload {
  platform: string;
  label: string;
  /** Leave out when the build is not available. */
  url?: string;
  size?: string;
}

export interface Project {
  slug: string;
  name: string;
  year?: string;
  status: string;
  summary: string;
  description: string[];
  tags: string[];
  platforms: string[];
  logo?: string;
  images: string[];
  /** URL of a web build. The project page embeds it. */
  playUrl?: string;
  links: ProjectLink[];
  downloads?: ProjectDownload[];
}

const chessBuilds = 'https://darius-calugar.github.io/chess-auto-chess';

const allProjects: Project[] = [
  {
    slug: 'chess-auto-chess',
    name: 'Chess: Auto-Chess',
    year: '2022',
    status: 'v0.1 Alpha',
    summary: 'Defend the king from waves of enemies. Chess pieces, but the rules are different.',
    description: [
      'A casual strategy game in which the player must defend the king from increasingly dangerous waves of enemies.',
      'Usual chess rules do not apply. Player pieces cannot move, and they attack all enemies in range. Pieces apply exotic effects that help allies or impair enemies.',
    ],
    tags: ['Game', 'Flutter'],
    platforms: ['Web', 'Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    logo: '/images/chess/logo.png',
    images: ['/images/chess/screen-1.png', '/images/chess/screen-2.png'],
    playUrl: 'https://darius-calugar.github.io/chess-auto-chess/web/',
    links: [],
    downloads: [
      { platform: 'Windows', label: 'x64 · .zip', size: '16 MB', url: `${chessBuilds}/windows/chess_auto_chess_x64.zip` },
      { platform: 'macOS', label: '.zip', size: '27 MB', url: `${chessBuilds}/macos/chess_auto_chess.zip` },
      { platform: 'Linux', label: 'x64 · .zip', size: '16 MB', url: `${chessBuilds}/linux/chess_auto_chess_x64.zip` },
      { platform: 'Android', label: '.apk', size: '28 MB', url: `${chessBuilds}/android/chess_auto_chess.apk` },
      { platform: 'iOS', label: '.ipa' },
    ],
  },
  {
    slug: 'super-pong',
    name: 'Super Pong',
    year: '2016',
    status: 'Released',
    summary: 'An intense and fast-paced 3D take on the classic Pong.',
    description: [
      'Super Pong is a modern take on the classic Pong game, with a shift in perspective.',
      'Use powerups and combos to defeat your opponent. Play against an AI that gets more difficult, or against friends in local multiplayer.',
    ],
    tags: ['Game', 'Unity'],
    platforms: ['Windows'],
    images: [
      '/images/superpong/screen-1.png',
      '/images/superpong/screen-2.png',
      '/images/superpong/screen-3.png',
    ],
    links: [{ label: 'Get it on itch.io ↗', url: 'https://dariuscalugar.itch.io/superpong' }],
  },
];

/** Projects in reverse chronological order. */
export const projects = [...allProjects].sort((a, b) => (b.year ?? '').localeCompare(a.year ?? ''));
