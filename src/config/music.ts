/**
 * Background music.
 *
 * Option A (default): built-in music-box renditions of public-domain sacred carols,
 * synthesised in the browser. No audio files, no licensing concerns.
 *
 * Option B: the school's own recordings. Put MP3 files in /public/music and list them here.
 * When this list is not empty it is used instead of the built-in carols.
 * Only use recordings you have the rights to play.
 */
export const customTracks: { title: string; titleEs?: string; src: string }[] = [
  { title: "O Holy Night", titleEs: "Noche sagrada", src: "/music/o-holy-night.mp3" },
  { title: "Silent Night", titleEs: "Noche de paz", src: "/music/silent-night.mp3" },
  { title: "Angels We Have Heard on High", titleEs: "Ángeles cantando están", src: "/music/angels-we-have-heard-on-high.mp3" },
  { title: "O Little Town of Bethlehem", titleEs: "Oh, pueblecito de Belén", src: "/music/o-little-town-of-bethlehem.mp3" },
  { title: "It Came Upon a Midnight Clear", titleEs: "En una noche clara", src: "/music/it-came-upon-a-midnight-clear.mp3" },
  { title: "What Child Is This", titleEs: "¿Qué niño es este?", src: "/music/what-child-is-this.mp3" },
  { title: "O Come, All Ye Faithful", titleEs: "Venid, fieles todos", src: "/music/o-come-all-ye-faithful.mp3" },
  { title: "Jesu, Joy of Man's Desiring", titleEs: "Jesús, alegría de los hombres", src: "/music/jesu-joy-of-mans-desiring.mp3" },
];

/** Shown in the footer whenever customTracks is in use. Required by the CC BY 4.0 license of the tracks above. */
export const musicCredit = {
  en: "Music by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0.",
  es: "Música de Kevin MacLeod (incompetech.com), bajo licencia Creative Commons: Atribución 4.0.",
  url: "https://creativecommons.org/licenses/by/4.0/",
};

/** [midi note, beats]. 0 = rest. Melodies of public-domain carols (compositions pre-1900). */
export type Carol = { title: string; titleEs: string; bpm: number; notes: [number, number][] };

export const carols: Carol[] = [
  {
    title: "Silent Night",
    titleEs: "Noche de paz",
    bpm: 80,
    notes: [
      [67, 1.5], [69, 0.5], [67, 1], [64, 3],
      [67, 1.5], [69, 0.5], [67, 1], [64, 3],
      [74, 2], [74, 1], [71, 3],
      [72, 2], [72, 1], [67, 3],
      [69, 2], [69, 1], [72, 1.5], [71, 0.5], [69, 1],
      [67, 1.5], [69, 0.5], [67, 1], [64, 3],
      [69, 2], [69, 1], [72, 1.5], [71, 0.5], [69, 1],
      [67, 1.5], [69, 0.5], [67, 1], [64, 3],
      [74, 2], [74, 1], [77, 1.5], [74, 0.5], [71, 1],
      [72, 3], [76, 3],
      [72, 1], [67, 1], [64, 1], [67, 1.5], [65, 0.5], [62, 1],
      [60, 6], [0, 3],
    ],
  },
  {
    title: "Joy to the World",
    titleEs: "Al mundo paz",
    bpm: 104,
    notes: [
      [72, 1.5], [71, 0.5], [69, 1], [67, 1.5], [65, 0.5], [64, 1], [62, 1], [60, 1.5],
      [67, 0.5], [69, 1.5], [69, 0.5], [71, 1.5], [71, 0.5], [72, 3],
      [72, 0.5], [72, 0.5], [71, 0.5], [69, 0.5], [67, 0.5], [67, 0.75], [65, 0.25], [64, 0.5],
      [72, 0.5], [72, 0.5], [71, 0.5], [69, 0.5], [67, 0.5], [67, 0.75], [65, 0.25], [64, 0.5],
      [64, 0.5], [64, 0.5], [64, 0.5], [64, 0.5], [64, 0.25], [65, 0.25], [67, 1.5], [65, 0.25], [64, 0.25],
      [62, 0.5], [62, 0.5], [62, 0.25], [64, 0.25], [65, 1.5], [64, 0.25], [62, 0.25],
      [64, 1], [72, 2], [69, 1], [67, 0.75], [65, 0.25], [64, 0.5], [65, 0.5], [64, 1], [62, 1], [60, 2], [0, 2],
    ],
  },
  {
    title: "The First Noel",
    titleEs: "El primer Noel",
    bpm: 96,
    notes: [
      [64, 1], [62, 1],
      [60, 1.5], [62, 0.5], [64, 1], [65, 1], [67, 2], [69, 1], [71, 1],
      [72, 1], [71, 1], [69, 1], [67, 2], [69, 1], [71, 1],
      [72, 1], [71, 1], [69, 1], [67, 1], [69, 1], [71, 1], [72, 1], [67, 1], [65, 1],
      [64, 2], [64, 1], [62, 1],
      [60, 1.5], [62, 0.5], [64, 1], [65, 1], [67, 2], [69, 1], [71, 1],
      [72, 1], [71, 1], [69, 1], [67, 2], [69, 1], [71, 1],
      [72, 1], [71, 1], [69, 1], [67, 1], [69, 1], [71, 1], [72, 1], [67, 1], [65, 1],
      [64, 3], [0, 1],
      // refrain
      [64, 1], [62, 1], [60, 1.5], [62, 0.5], [64, 1], [65, 1], [67, 3],
      [67, 1], [72, 1], [71, 1], [69, 1], [67, 2], [69, 1], [71, 1],
      [72, 1], [71, 1], [69, 1], [67, 1], [69, 1], [71, 1], [72, 1], [67, 1], [65, 1],
      [64, 3], [0, 2],
    ],
  },
  {
    title: "O Come, All Ye Faithful",
    titleEs: "Venid, fieles todos",
    bpm: 100,
    notes: [
      [67, 2], [67, 1], [62, 1], [67, 2], [69, 2],
      [62, 2], [71, 1], [69, 1], [71, 2], [72, 2],
      [71, 2], [69, 1], [67, 1], [67, 2], [66, 1], [64, 1],
      [66, 1], [67, 1], [69, 1], [71, 1], [66, 2], [64, 1], [62, 1], [62, 3], [0, 1],
      [74, 2], [72, 1], [71, 1], [72, 2], [71, 2],
      [69, 1], [71, 1], [67, 1], [69, 1], [66, 1], [64, 1], [62, 2],
      // refrain
      [62, 1], [67, 2], [67, 1], [66, 1], [67, 2], [69, 1], [62, 1],
      [69, 2], [69, 1], [67, 1], [69, 2], [71, 1], [67, 1],
      [74, 2], [72, 1], [71, 1], [72, 2], [71, 2],
      [69, 1], [71, 1], [67, 1], [69, 1], [66, 1], [64, 1], [62, 1], [67, 1], [69, 1], [67, 3], [0, 2],
    ],
  },
  {
    title: "Angels We Have Heard on High",
    titleEs: "Ángeles cantando están",
    bpm: 104,
    notes: [
      [65, 1], [65, 1], [65, 1], [70, 1], [69, 1], [65, 1], [72, 1], [70, 1],
      [65, 1], [65, 1], [65, 1], [70, 1], [69, 1], [65, 1], [72, 1], [70, 1], [0, 1],
      [65, 1], [65, 1], [65, 1], [70, 1], [69, 1], [65, 1], [72, 1], [70, 1],
      [65, 1], [65, 1], [65, 1], [70, 1], [69, 1], [65, 1], [72, 1], [70, 1], [0, 1],
      // Gloria
      [74, 1.5], [76, 0.5], [74, 0.5], [72, 0.5], [70, 0.5], [72, 0.5], [74, 1.5], [72, 0.5], [70, 0.5], [69, 0.5], [67, 0.5], [69, 0.5],
      [72, 1.5], [74, 0.5], [72, 0.5], [70, 0.5], [69, 0.5], [70, 0.5], [72, 1.5], [70, 0.5], [69, 0.5], [67, 0.5], [65, 0.5], [67, 0.5],
      [69, 1], [67, 1], [65, 1], [70, 1], [69, 1], [67, 1], [65, 2], [0, 2],
    ],
  },
];
