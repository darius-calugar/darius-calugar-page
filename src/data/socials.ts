import { siArtstation, siGithub, siItchdotio } from 'simple-icons';

export interface Social {
  name: string;
  handle: string;
  url: string;
  /** SVG path data for a 24×24 view box. */
  icon: string;
}

// Material Symbols "mail" icon.
const mailPath =
  'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z';

// simple-icons does not include LinkedIn, so its path is kept here.
const linkedinPath =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

export const socials: Social[] = [
  { name: 'GitHub', handle: 'darius-calugar', url: 'https://github.com/darius-calugar', icon: siGithub.path },
  { name: 'itch.io', handle: 'dariuscalugar', url: 'https://dariuscalugar.itch.io/', icon: siItchdotio.path },
  { name: 'ArtStation', handle: 'darius-calugar', url: 'https://www.artstation.com/darius-calugar', icon: siArtstation.path },
  { name: 'LinkedIn', handle: 'darius-calugar', url: 'https://www.linkedin.com/in/darius-calugar-996752171/', icon: linkedinPath },
  { name: 'Email', handle: 'dariuscalugar55@gmail.com', url: 'mailto:dariuscalugar55@gmail.com', icon: mailPath },
];
