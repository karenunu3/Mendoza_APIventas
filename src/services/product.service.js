const productRepo = require('../repositories/product.repository');

// Obtener todos los productos
exports.getAll = () => {
    return productRepo.getAll();
};

// Buscar producto por ID
exports.getById = (id) => {
    return productRepo.getById(id);
};

// Crear nuevo producto
exports.create = (producto) => {

    if (!producto.nombre) throw new Error("El campo 'nombre' es obligatorio");
    if (!producto.descripcion) throw new Error("El campo 'descripcion' es obligatorio");

    if (producto.stock === undefined || producto.stock === null) {
        throw new Error("El stock es un dato obligatorio");
    }
    if (producto.stock < 0) {
        throw new Error("El stock no puede ser negativo");
    }

    if (producto.precio === undefined || producto.precio === null) {
        throw new Error("El precio es un dato obligatorio");
    }
    if (producto.precio <= 0) {
        throw new Error("El precio debe ser mayor a cero");
    }

    return productRepo.create(producto);
};

// Actualizar producto
exports.update = (id, datos) => {

    if (!datos.nombre) throw new Error("El campo 'nombre' es obligatorio");
    if (!datos.descripcion) throw new Error("El campo 'descripcion' es obligatorio");

    if (datos.stock === undefined || datos.stock === null) {
        throw new Error("El stock es obligatorio");
    }
    if (datos.stock < 0) {
        throw new Error("El stock no puede ser negativo");
    }

    if (datos.precio === undefined || datos.precio === null) {
        throw new Error("El precio es obligatorio");
    }
    if (datos.precio <= 0) {
        throw new Error("El precio debe ser mayor a cero");
    }

    return productRepo.update(id, datos);
};

// Eliminar producto
exports.delete = (id) => {
    return productRepo.delete(id);
};
