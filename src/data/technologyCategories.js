// Tech stack shown in the Technology section.
// "badge" categories render shields.io badges; "text" categories render plain tags.

const technologyCategories = [
    {
        title: 'Backend',
        type: 'badge',
        items: [
            { name: 'Node.js', color: '339933', logo: 'nodedotjs', logoColor: 'white' },
            { name: 'TypeScript', color: '3178C6', logo: 'typescript', logoColor: 'white' },
            { name: 'Express.js', color: '000000', logo: 'express', logoColor: 'white' },
            { name: 'Java', color: 'ED8B00', logo: 'openjdk', logoColor: 'white' },
        ],
    },
    {
        title: 'Frontend',
        type: 'badge',
        items: [
            { name: 'React', color: '20232A', logo: 'react', logoColor: '61DAFB' },
            { name: 'Next.js', color: '000000', logo: 'nextdotjs', logoColor: 'white' },
            { name: 'HTML5', color: 'E34F26', logo: 'html5', logoColor: 'white' },
            { name: 'CSS3', color: '1572B6', logo: 'css', logoColor: 'white' },
            { name: 'Tailwind CSS', color: '06B6D4', logo: 'tailwindcss', logoColor: 'white' },
        ],
    },
    {
        title: 'Mobile',
        type: 'badge',
        items: [
            { name: 'Flutter', color: '02569B', logo: 'flutter', logoColor: 'white' },
            { name: 'Dart', color: '0175C2', logo: 'dart', logoColor: 'white' },
        ],
    },
    {
        title: 'Base de datos',
        type: 'badge',
        items: [
            { name: 'PostgreSQL', color: '4169E1', logo: 'postgresql', logoColor: 'white' },
            { name: 'Drizzle ORM', color: 'C5F74F', logo: 'drizzle', logoColor: 'black' },
            { name: 'Microsoft SQL Server', color: 'CC2927', logo: 'microsoftsqlserver', logoColor: 'white' },
            { name: 'MongoDB', color: '4EA94B', logo: 'mongodb', logoColor: 'white' },
            { name: 'Firebase', color: 'DD2C00', logo: 'firebase', logoColor: 'white' },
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
        type: 'badge',
        items: [
            { name: 'Git', color: 'F05032', logo: 'git', logoColor: 'white' },
            { name: 'GitHub', color: '181717', logo: 'github', logoColor: 'white' },
            { name: 'GitLab', color: 'FC6D26', logo: 'gitlab', logoColor: 'white' },
            { name: 'Postman', color: 'FF6C37', logo: 'postman', logoColor: 'white' },
            { name: 'Jira', color: '0052CC', logo: 'jira', logoColor: 'white' },
            { name: 'Figma', color: 'F24E1E', logo: 'figma', logoColor: 'white' },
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
