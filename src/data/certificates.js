const assetBase = import.meta.env.BASE_URL;

export const certificates = [
  {
    title: 'The 2020 MET Academy Collegiate Programming Contest',
    name: 'Certificate of Achievement',
    organization: 'ICPC / ACPC · AAST',
    date: 'November 17, 2020',
    dateTime: '2020-11-17',
    distinction: 'Twelfth Place',
    participation: 'Contestant',
    institution: 'Misr Higher Institute for Commerce and Computers',
    description:
      'Awarded to Menna Elsobky for placing twelfth as a contestant representing Misr Higher Institute for Commerce and Computers.',
    tags: ['Problem Solving', 'Competitive Programming'],
    file: `${assetBase}certificates/icpc-2020.pdf`,
    preview: `${assetBase}certificates/icpc-2020.webp`,
  },
];
