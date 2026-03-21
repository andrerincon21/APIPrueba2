// Simulación de base de datos en memoria
let usuarios = [];

// REGISTRO
const registrarUsuario = (req, res) => {
    const { usuario, password } = req.body;

    // Validar campos
    if (!usuario || !password) {
        return res.status(400).json({ error: 'Faltan campos' });
    }

    // Verificar si el usuario ya existe
    const existe = usuarios.find(u => u.usuario === usuario);
    if (existe) {
        return res.status(400).json({ error: 'El usuario ya existe' });
    }

    // Crear usuario
    const nuevoUsuario = {
        id: usuarios.length + 1,
        usuario,
        password
    };

    usuarios.push(nuevoUsuario);

    res.status(201).json({ mensaje: 'Usuario registrado correctamente' });
};

// LOGIN
const loginUsuario = (req, res) => {
    const { usuario, password } = req.body;

    // Validar campos
    if (!usuario || !password) {
        return res.status(400).json({ error: 'Faltan campos' });
    }

    // Buscar usuario
    const user = usuarios.find(u => u.usuario === usuario && u.password === password);

    if (!user) {
        return res.status(401).json({ error: 'Error en la autenticación' });
    }

    res.json({ mensaje: 'Autenticación satisfactoria' });
};

// ALMACENAR USUARIOS
const obtenerUsuarios = (req, res) => {
    res.json(usuarios);
};

module.exports = {
    registrarUsuario,
    loginUsuario,
};