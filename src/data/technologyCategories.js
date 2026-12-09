// Tech stack shown in the Technology section.
// "icon" categories show each technology with its monochrome logo (from simple-icons); "text" categories show plain tags.

import {
    siNodedotjs,
    siTypescript,
    siExpress,
    siOpenjdk,
    siReact,
    siNextdotjs,
    siHtml5,
    siCss,
    siTailwindcss,
    siFlutter,
    siDart,
    siPostgresql,
    siDrizzle,
    siMongodb,
    siFirebase,
    siGit,
    siGithub,
    siGitlab,
    siPostman,
    siJira,
    siFigma,
} from 'simple-icons'
import { databaseIcon } from './customIcons'

const technologyCategories = [
    {
        title: 'Backend',
        type: 'icon',
        items: [
            { name: 'Node.js', icon: siNodedotjs },
            { name: 'TypeScript', icon: siTypescript },
            { name: 'Express.js', icon: siExpress },
            { name: 'Java', icon: siOpenjdk },
        ],
    },
    {
        title: 'Frontend',
        type: 'icon',
        items: [
            { name: 'React', icon: siReact },
            { name: 'Next.js', icon: siNextdotjs },
            { name: 'HTML5', icon: siHtml5 },
            { name: 'CSS3', icon: siCss },
            { name: 'Tailwind CSS', icon: siTailwindcss },
        ],
    },
    {
        title: 'Mobile',
        type: 'icon',
        items: [
            { name: 'Flutter', icon: siFlutter },
            { name: 'Dart', icon: siDart },
        ],
    },
    {
        title: 'Base de datos',
        type: 'icon',
        items: [
            { name: 'PostgreSQL', icon: siPostgresql },
            { name: 'Drizzle ORM', icon: siDrizzle },
            { name: 'Microsoft SQL Server', icon: databaseIcon },
            { name: 'MongoDB', icon: siMongodb },
            { name: 'Firebase', icon: siFirebase },
        ],
    },
    {
        title: 'APIs y arquitectura',
        type: 'text',
        items: [
            'APIs REST',
            'RESTful',
            'JSON',
            'Arquitectura MVC',
            'Principios SOLID',
        ],
    },
    {
        title: 'Herramientas',
        type: 'icon',
        items: [
            { name: 'Git', icon: siGit },
            { name: 'GitHub', icon: siGithub },
            { name: 'GitLab', icon: siGitlab },
            { name: 'Postman', icon: siPostman },
            { name: 'Jira', icon: siJira },
            { name: 'Figma', icon: siFigma },
        ],
    },
    {
        title: 'Metodologías',
        type: 'text',
        items: [
            'Scrum',
            'Metodologías ágiles',
            'Trabajo colaborativo',
            'Control de versiones',
        ],
    },
]

export default technologyCategories
