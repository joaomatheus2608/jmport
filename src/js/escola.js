/**
 * escola.js
 * Ponto de entrada da página /escola (Hero minimalista apenas com fundo, nome e foto).
 */

import { initCursor }     from './cursor.js';
import { initAsciiField } from './ascii-field.js';
import { initHero }       from './hero.js';

document.addEventListener('DOMContentLoaded', () => {
  initCursor();

  const canvas = document.getElementById('ascii-canvas');
  if (canvas) initAsciiField(canvas);

  initHero();
});
