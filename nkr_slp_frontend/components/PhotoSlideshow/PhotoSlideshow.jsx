'use client';

import { useEffect, useState } from 'react';
import { Box, IconButton } from '@mui/material';
import PauseIcon from '@mui/icons-material/Pause';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import styles from './PhotoSlideshow.module.css';

const SLIDE_INTERVAL_MS = 5000;

export default function PhotoSlideshow({ photos, label, pauseLabel, playLabel }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => setActiveIndex((index) => (index + 1) % photos.length), SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [playing, photos.length]);

  return <Box className={styles.slideshow}>
    <Box role="img" aria-label={label}>
      {photos.map(({ src, position }, index) => <img
        key={src}
        src={src}
        alt=""
        loading="lazy"
        style={{ objectPosition: position }}
        className={`${styles.slide} ${index === activeIndex ? styles.active : ''}`}
      />)}
    </Box>
    <IconButton className={styles.toggle} onClick={() => setPlaying((value) => !value)} aria-label={playing ? pauseLabel : playLabel}>
      {playing ? <PauseIcon /> : <PlayArrowIcon />}
    </IconButton>
  </Box>;
}
