// Personal presentation shared by the website (Home, About me) and the generated CV.
// Rich text is a list of segments: a plain string is normal text,
// and { strong: '...' } is a highlighted fragment.

const profile = {
    name: 'Mariano Hasan',
    title: 'Desarrollador Fullstack · Orientado a Backend',

    introduction: [
        'Desarrollador ',
        { strong: 'fullstack' },
        ' especializado en ',
        { strong: 'e-commerce' },
        ', con foco en el ',
        { strong: 'backend' },
        ': creación de ',
        { strong: 'APIs REST' },
        ', manejo de bases de datos e interfaces web, construyendo soluciones para seguir creciendo profesionalmente en el área IT.',
    ],

    about: [
        [
            'Soy Analista de Sistemas y ',
            { strong: 'Desarrollador Fullstack' },
            ' especializado en ',
            { strong: 'e-commerce' },
            ', orientado principalmente al ',
            { strong: 'backend' },
            ', con experiencia en la creación de ',
            { strong: 'APIs REST' },
            ', el manejo de bases de datos y el desarrollo de interfaces web y móviles.',
        ],
        [
            'Poseo conocimientos en tecnologías como ',
            { strong: 'Java' },
            ', ',
            { strong: 'Node.js' },
            ', ',
            { strong: 'MongoDB' },
            ' y ',
            { strong: 'SQL Server' },
            ', desarrollando proyectos personales para continuar fortaleciendo mis habilidades técnicas.',
        ],
        [
            'También me interesa el uso de herramientas relacionadas con ',
            { strong: 'inteligencia artificial' },
            ' aplicadas al desarrollo y la productividad.',
        ],
        [
            'Me caracterizo por las ganas de ',
            { strong: 'aprendizaje constante' },
            ', la ',
            { strong: 'organización' },
            ' y la capacidad de adaptarme a nuevos desafíos y tecnologías.',
        ],
    ],
}

export default profile
