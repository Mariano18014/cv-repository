// Projects shown in the Projects section, most relevant first.
// Screenshots live in public/projects/<project>/ and are 1424×900 (desktop captures without the browser scrollbar).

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
]

export default projects
