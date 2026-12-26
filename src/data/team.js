// Loads every image in src/assets/team/ eagerly as a bundled URL
const photoModules = import.meta.glob(
    '../assets/team/*.{png,jpg,jpeg,webp}',
    { eager: true, import: 'default' }
)

const getPhoto = (filename) => photoModules[`../assets/team/${filename}`] ?? null

export const TEAM_MEMBERS = [
    { name: 'Deepshikha Gogoi', designation: 'Ph.D. Scholar', photo: getPhoto('Deepshikha.jpg') },
    { name: 'Siddharth Hajong', designation: 'Ph.D. Scholar', photo: getPhoto('Siddharth.jpg') },
    { name: 'Asheesh Abcd', designation: 'Senior Project Associate', photo: getPhoto('Asheesh.jpg') },
    { name: 'Ekta Abcd', designation: 'Senior Project Associate', photo: getPhoto('ekta.jpeg') },
    { name: 'Anurag Paul', designation: 'Project Associate', photo: getPhoto('Anurag.jpg') },
    { name: 'Mayisha Hushain', designation: 'Project Associate', photo: getPhoto('Mayisha.jpeg') },
    { name: 'Supriya', designation: 'Project Associate', photo: getPhoto('supriya.jpg') },
      { name: 'Nitish Goswami', designation: 'Project Associate', photo: getPhoto('Nitish.png') },
    { name: 'Dibyajyoti Mudoi', designation: 'Project Associate', photo: getPhoto('Dibyajyoti.jpg') },
      { name: 'Bidyabrat Goswami', designation: 'Project Associate', photo: getPhoto('Bidyabrat.jpeg') },
  
]