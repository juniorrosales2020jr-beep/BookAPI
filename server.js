const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Catálogo de libros
const libros = [
    {
        id: 1,
        titulo: 'Don Quijote de la Mancha',
        autor: 'Miguel de Cervantes',
        descripcion: 'Las aventuras de un hidalgo que decide convertirse en caballero andante.',
        categoria: 'Literatura clásica',
        anio: 1605,
        imagen: 'res://libro'
    },
    {
        id: 2,
        titulo: 'Cien años de soledad',
        autor: 'Gabriel García Márquez',
        descripcion: 'La historia de la familia Buendía en el pueblo ficticio de Macondo.',
        categoria: 'Realismo mágico',
        anio: 1967,
        imagen: 'res://libro'
    },
    {
        id: 3,
        titulo: 'El Principito',
        autor: 'Antoine de Saint-Exupéry',
        descripcion: 'Una historia sobre la amistad, el amor y el sentido de la vida.',
        categoria: 'Fábula',
        anio: 1943,
        imagen: 'res://libro'
    },
    {
        id: 4,
        titulo: '1984',
        autor: 'George Orwell',
        descripcion: 'Una sociedad distópica controlada por un régimen totalitario.',
        categoria: 'Ciencia ficción',
        anio: 1949,
        imagen: 'res://libro'
    },
    {
        id: 5,
        titulo: 'El Hobbit',
        autor: 'J.R.R. Tolkien',
        descripcion: 'Bilbo Bolsón emprende una aventura junto a un grupo de enanos.',
        categoria: 'Fantasía',
        anio: 1937,
        imagen: 'res://libro'
    },
    {
        id: 6,
        titulo: 'Harry Potter y la piedra filosofal',
        autor: 'J.K. Rowling',
        descripcion: 'Un joven descubre sus poderes mágicos e ingresa a Hogwarts.',
        categoria: 'Fantasía',
        anio: 1997,
        imagen: 'res://libro'
    },
    {
        id: 7,
        titulo: 'La Odisea',
        autor: 'Homero',
        descripcion: 'El viaje de Odiseo para regresar a su hogar después de la guerra de Troya.',
        categoria: 'Poesía épica',
        anio: -700,
        imagen: 'res://libro'
    },
    {
        id: 8,
        titulo: 'El Alquimista',
        autor: 'Paulo Coelho',
        descripcion: 'Un joven pastor emprende un viaje en busca de su destino.',
        categoria: 'Novela filosófica',
        anio: 1988,
        imagen: 'res://libro'
    },
    {
        id: 9,
        titulo: 'La Divina Comedia',
        autor: 'Dante Alighieri',
        descripcion: 'Un viaje alegórico por el Infierno, el Purgatorio y el Paraíso.',
        categoria: 'Poesía épica',
        anio: 1321,
        imagen: 'res://libro'
    },
    {
        id: 10,
        titulo: 'Orgullo y prejuicio',
        autor: 'Jane Austen',
        descripcion: 'Una historia sobre el amor, las diferencias sociales y los prejuicios.',
        categoria: 'Romance',
        anio: 1813,
        imagen: 'res://libro'
    }
];

// Normalizar texto para las búsquedas
function normalizarTexto(texto) {
    return String(texto)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        nombre: 'BookAPI',
        version: '1.0.0',
        estado: 'Servidor funcionando correctamente',
        totalLibros: libros.length,
        endpoints: [
            'GET /libros',
            'GET /libros?q=texto',
            'GET /libros/:id'
        ]
    });
});

// Obtener y filtrar libros
app.get('/libros', (req, res) => {

    const consulta = normalizarTexto(
        req.query.q ?? req.query.buscar ?? ''
    );

    const resultados = libros.filter(libro =>
        normalizarTexto(libro.titulo).includes(consulta) ||
        normalizarTexto(libro.autor).includes(consulta) ||
        normalizarTexto(libro.categoria).includes(consulta)
    );

    console.log(
        `GET /libros | Consulta: "${consulta}" | Resultados: ${resultados.length}`
    );

    res.json(resultados);
});

// Obtener un libro por ID
app.get('/libros/:id', (req, res) => {

    const id = Number(req.params.id);

    const libro = libros.find(
        elemento => elemento.id === id
    );

    if (!libro) {
        return res.status(404).json({
            mensaje: 'Libro no encontrado'
        });
    }

    res.json(libro);
});

// Manejar rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        mensaje: 'Ruta no encontrada'
    });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
    console.log('====================================');
    console.log('          BOOKAPI v1.0.0');
    console.log('====================================');
    console.log(`Servidor: http://localhost:${PORT}`);
    console.log(`Libros disponibles: ${libros.length}`);
    console.log('Estado: En ejecución');
    console.log('====================================');
});