const dbImageModules = import.meta.glob(
  '../assets/db-img/*.{png,jpg,jpeg,webp}',
  { eager: true, import: 'default' }
)

const getDbImage = (filename) =>
  dbImageModules[`../assets/db-img/${filename}`] ?? null

export const DATABASES = [
  {
    id: 'db-1',
    code: 'DB-01',
    name: 'OSADHI',
    summary: 'Curated repository of medicinal plants and bioactive compounds for chemoinformatics and drug-discovery workflows.',
    image: getDbImage('osadhi.jpg'),
    url: '#',
  },
  {
    id: 'db-2',
    code: 'DB-02',
    name: 'NEI-MPDB',
    summary: 'North-East India Medicinal Plant Database documenting regional ethnobotanical records, taxonomy, and phytochemical profiles.',
    image: getDbImage('nei-mpdb.jpg'),
    url: '#',
  },
  {
    id: 'db-3',
    code: 'DB-03',
    name: 'ORCHID',
    summary: 'Structured dataset and reference catalog supporting orchid diversity analysis and comparative computational studies.',
    image: getDbImage('orchid.jpg'),
    url: '#',
  },
]