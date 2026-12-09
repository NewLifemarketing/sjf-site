// Client before-and-after photos from the "SJF Marketing" folder (36 files, 10 duplicates dropped; the SJF-watermarked version was kept where both existed).
// TODO before launch: every client needs to have agreed to their photos being on the website. Photos marked faceVisible show the client's face: get written consent for those first, or swap in a face-covered version like Sam's SJF-branded edits.
export type ResultPhoto = { src: string; w: number; h: number; view: string; who: 'women' | 'men'; faceVisible?: boolean }

export const RESULTS: ResultPhoto[] = [
  { src: '/images/results/result-01.jpg', w: 1109, h: 1400, view: 'front', who: 'women' },
  { src: '/images/results/result-02.jpg', w: 1113, h: 1400, view: 'front', who: 'women', faceVisible: true },
  { src: '/images/results/result-03.jpg', w: 1107, h: 1400, view: 'front', who: 'women' },
  { src: '/images/results/result-04.jpg', w: 1108, h: 1400, view: 'front', who: 'women' },
  { src: '/images/results/result-05.jpg', w: 1159, h: 1400, view: 'front', who: 'women' },
  { src: '/images/results/result-06.jpg', w: 1200, h: 1200, view: 'front', who: 'men', faceVisible: true },
  { src: '/images/results/result-07.jpg', w: 1110, h: 1400, view: 'front and side', who: 'women' },
  { src: '/images/results/result-08.jpg', w: 1108, h: 1400, view: 'front', who: 'women' },
  { src: '/images/results/result-09.jpg', w: 1200, h: 1202, view: 'front', who: 'women' },
  { src: '/images/results/result-10.jpg', w: 1200, h: 1200, view: 'front', who: 'men', faceVisible: true },
  { src: '/images/results/result-11.jpg', w: 1111, h: 1400, view: 'front and back', who: 'women' },
  { src: '/images/results/result-12.jpg', w: 1110, h: 1400, view: 'back', who: 'women' },
  { src: '/images/results/result-13.jpg', w: 1111, h: 1400, view: 'back', who: 'women' },
  { src: '/images/results/result-14.jpg', w: 1200, h: 1200, view: 'side', who: 'men', faceVisible: true },
  { src: '/images/results/result-15.jpg', w: 1119, h: 1400, view: 'side', who: 'women' },
  { src: '/images/results/result-16.jpg', w: 1126, h: 1400, view: 'side', who: 'women' },
  { src: '/images/results/result-17.jpg', w: 1114, h: 1400, view: 'side', who: 'women' },
  { src: '/images/results/result-18.jpg', w: 1200, h: 1203, view: 'back', who: 'women' },
  { src: '/images/results/result-19.jpg', w: 1200, h: 1200, view: 'side', who: 'men', faceVisible: true },
  { src: '/images/results/result-20.jpg', w: 1110, h: 1400, view: 'back', who: 'women' },
  { src: '/images/results/result-21.jpg', w: 1126, h: 1400, view: 'back and side', who: 'women' },
  { src: '/images/results/result-22.jpg', w: 786, h: 1400, view: 'front and back', who: 'women' },
  { src: '/images/results/result-23.jpg', w: 1120, h: 1400, view: 'side', who: 'women', faceVisible: true },
  { src: '/images/results/result-24.jpg', w: 1120, h: 1400, view: 'side', who: 'women' },
  { src: '/images/results/result-25.jpg', w: 1120, h: 1400, view: 'side', who: 'women' },
  { src: '/images/results/result-26.jpg', w: 1200, h: 1200, view: 'front', who: 'women', faceVisible: true },
]
