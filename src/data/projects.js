// Projects shown in the Projects section, most relevant first.
// Screenshots live in public/projects/<project>/: desktop captures of about 1440×900, shown at 16:10.

const projects = [
    {
        name: 'Vinoteca',
        type: 'Tienda online · Proyecto freelance',
        status: 'No llegó a lanzarse',
        summary:
            'Tienda online para una vinoteca de alta gama, hecha para un cliente. Incluye la compra completa, un club de suscripción mensual y todo lo que exige la ley para vender online en Argentina.',
        highlights: [
            'Catálogo, carrito y checkout con envío a domicilio o retiro en el local.',
            'Pagos con Mercado Pago en cuotas y suscripción mensual con débito automático.',
            'Facturación electrónica con ARCA (facturas A, B y C).',
            'Botón de arrepentimiento y verificación de edad, como pide la ley.',
            'Cuentas de usuario, cupones de descuento y emails automáticos.',
            'Preparada para producción con Docker, HTTPS automático y copias de seguridad.',
        ],
        stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker', 'Mercado Pago'],
        screenshots: [
            { src: '/projects/vinoteca/home.png', label: 'Inicio', alt: 'Página de inicio de la tienda Vinoteca' },
            { src: '/projects/vinoteca/product.png', label: 'Producto', alt: 'Ficha de un vino con selector de añada, precio y cuotas con Mercado Pago' },
            { src: '/projects/vinoteca/checkout.png', label: 'Checkout', alt: 'Checkout con datos de entrega, resumen del pedido y cupón de descuento' },
            { src: '/projects/vinoteca/club-plans.png', label: 'Club', alt: 'Planes de suscripción mensual del club de vinos' },
        ],
    },
    {
        name: 'BoardFlow',
        type: 'Aplicación web · SaaS',
        status: 'Terminado',
        summary:
            'Aplicación para gestionar proyectos con Scrum, pensada para equipos de trabajo. Cada empresa tiene su propio espacio con proyectos, backlog y sprints, y decide qué puede ver o hacer cada integrante.',
        highlights: [
            'Varias organizaciones por usuario, cada una con sus propios proyectos y equipo.',
            'Tablero del sprint con arrastrar y soltar, backlog priorizable y planificación de sprints.',
            'Roles y permisos configurables por organización: quién puede ver o editar cada cosa.',
            'Reportes de velocidad y burndown para seguir el avance del equipo.',
            'Invitaciones por email, etiquetas, comentarios e historial de actividad.',
            'Tests de punta a punta con Playwright y entorno completo con Docker.',
        ],
        stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker'],
        screenshots: [
            { src: '/projects/boardflow/board.png', label: 'Tablero', alt: 'Tablero del sprint con tareas en columnas Por hacer, En progreso, Revisión y Terminado' },
            { src: '/projects/boardflow/backlog.png', label: 'Backlog', alt: 'Backlog del proyecto con tareas ordenables, etiquetas, puntos y prioridad' },
            { src: '/projects/boardflow/reports.png', label: 'Reportes', alt: 'Gráfico de velocidad del equipo por sprint' },
            { src: '/projects/boardflow/landing.png', label: 'Landing', alt: 'Página de presentación de BoardFlow con sus funciones principales' },
        ],
    },
]

export default projects
