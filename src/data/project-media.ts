export interface ProjectScreen { src: string; label: string; width: number; height: number }
export interface ScreenGroup { title: string; screens: ProjectScreen[] }
const phone = (name: string, label: string, width = 592, height = 1281): ProjectScreen => ({ src: `/images/media/petsense-${name}.jpeg`, label, width, height });
export const projectMedia = {
  petsense: {
    name: 'PetSense', kind: 'Mobile application', logo: '/images/media/petsense-brand.jpeg',
    groups: [
      { title: 'Daily care & insights', screens: [phone('home', 'Home'), phone('analysis', 'Emotion analysis'), phone('care', 'Daily care')] },
      { title: 'Care & community', screens: [phone('community', 'Community'), phone('adoption', 'Adoption'), phone('details', 'Adoption details')] },
      { title: 'Account access', screens: [phone('login', 'Sign in'), phone('register', 'Create an account', 1264, 2736)] },
    ] satisfies ScreenGroup[],
  },
  sawa: {
    name: 'SAWA', kind: 'Travel platform', logo: '/images/media/sawa-brand.png',
    groups: [{ title: 'The travel experience', screens: [{ src: '/images/media/sawa-desktop.png', label: 'SAWA desktop interface', width: 1521, height: 900 }] }] satisfies ScreenGroup[],
  },
} as const;
export type ProjectMediaId = keyof typeof projectMedia;
