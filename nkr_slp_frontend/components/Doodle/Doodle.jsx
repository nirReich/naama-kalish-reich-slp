import styles from './Doodle.module.css';

const DOODLES = {
  squiggle: {
    viewBox: '0 0 120 60',
    paths: ['M5 38C14 14 30 12 33 28C36 44 20 48 21 35C23 15 49 10 54 27C58 43 42 48 43 35C45 15 71 10 76 27C80 43 64 48 65 35C67 18 90 12 115 24'],
  },
  speech: {
    viewBox: '0 0 100 84',
    paths: [
      'M30 66C13 62 5 51 6 37C8 17 27 7 51 7C76 7 94 18 94 37C94 56 75 67 48 67C42 71 34 77 23 78C28 74 31 70 30 66',
      'M28 39C32 29 38 29 41 38C44 47 50 47 53 38C56 29 62 29 65 38C67 44 71 45 74 40',
    ],
  },
  waves: {
    viewBox: '0 0 100 64',
    paths: ['M20 25C24 29 24 36 20 41', 'M35 17C43 25 43 40 36 49', 'M51 10C63 22 63 43 52 56', 'M68 4C84 19 84 45 69 61'],
  },
  bubbles: {
    viewBox: '0 0 90 90',
    paths: [
      'M32 34C48 33 58 43 57 58C56 73 45 82 31 81C16 80 7 70 8 56C9 43 18 35 34 35',
      'M18 55C19 49 23 45 28 44',
      'M67 13C76 12 82 18 81 26C80 34 74 38 67 37C59 36 55 31 56 24C57 17 62 13 69 14',
      'M75 52C80 52 83 55 82 60C81 64 78 66 74 65C70 64 68 61 69 57C70 54 72 52 76 53',
    ],
  },
  plane: {
    viewBox: '0 0 140 74',
    paths: ['M88 28L134 6L112 50L101 35Z', 'M134 6L101 35L99 51L107 43', 'M88 46C74 62 52 66 45 53C39 41 55 35 58 47C61 62 32 72 6 60'],
  },
};

export default function Doodle({ name, className = '' }) {
  const { viewBox, paths } = DOODLES[name];

  return (
    <svg className={`${styles.doodle} ${className}`} viewBox={viewBox} data-doodle={name} aria-hidden="true" focusable="false">
      {paths.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
