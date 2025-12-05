const db = require('../database/index.db');

exports.getAll = async () => {
    const result = await db.query("SELECT * FROM productos");
    return result.rows;
};

exports.getById = async (id) => {
    const result = await db.query("SELECT * FROM productos WHERE id = $1", [id]);
    return result.rows[0];
};

exports.create = async (product) => {
    const { nombre, descripcion, stock } = product;

    const result = await db.query(
        "INSERT INTO productos (nombre, descripcion, stock) VALUES ($1, $2, $3) RETURNING *",
        [nombre, descripcion, stock]
    );

    return result.rows[0];
};

exports.update = async (id, product) => {
    const { nombre, descripcion, stock } = product;

    const result = await db.query(
        `UPDATE productos 
         SET nombre = $1, descripcion = $2, stock = $3 
         WHERE id = $4 
         RETURNING *`,
        [nombre, descripcion, stock, id]
    );

    return result.rows[0];
};

exports.delete = async (id) => {
    await db.query("DELETE FROM productos WHERE id = $1", [id]);
    return { message: "Producto eliminado" };
};
