import type { Request, Response } from 'express';

import type { ResultSetHeader, RowDataPacket } from 'mysql2';

import pool from './db.js';

interface User extends RowDataPacket {
  id: number;
  name: string;
  email: string;
}

// Home
export const getHome = (req: Request, res: Response): void => {
  try {
    res.status(200).json({ message: ' API working ok' });
    console.log('   - request home api -');
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Create
export const createUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { nombre, email }: { nombre: string; email: string } = req.body;

  try {
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO usuarios (nombre, email) VALUES (?,?)',
      [nombre, email],
    );
    res.status(201).json({ id: result.insertId, nombre, email });
    console.log('   Creación de usuario: ', nombre);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Read: busca por id o name (a través de query con '?')
export const getUsers = async (req: Request, res: Response): Promise<void> => {
  const { id, nombre } = req.query;

  try {
    let sql = 'SELECT * FROM usuarios';
    const params: any[] = [];

    if (id) {
      sql += ' WHERE id = ?';
      params.push(id);
    } else if (nombre) {
      sql += ' WHERE name = ?';
      params.push(nombre);
    }

    const [rows] = await pool.query<User[]>(sql, params);
    res.json(rows);
    console.log('   Get usuarios');
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Updates
export const updateUser = async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  const { nombre, email }: { nombre?: string; email?: string } = req.body;

  if (!nombre && !email) {
    return res.status(400).json({
      message: 'Debe proporcionar al menos nombre o email para actualizar.',
    });
  }

  try {
    const [rows] = await pool.query<User[]>(
      `SELECT nombre, email FROM usuarios WHERE id = ?`,
      [id],
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado.' });
    }

    const updates: string[] = [];
    const params: any[] = [];

    if (nombre !== undefined) {
      updates.push('nombre = ?');
      params.push(nombre);
    }
    if (email !== undefined) {
      updates.push('email = ?');
      params.push(email);
    }

    params.push(id);

    await pool.query<ResultSetHeader>(
      `UPDATE usuarios SET ${updates.join(', ')} WHERE id = ?`,
      params,
    );

    // Obtener el usuario actualizado
    const [updatedRows] = await pool.query<User[]>(
      'SELECT id, nombre, email FROM usuarios WHERE id = ?',
      [id],
    );

    res.status(200).json(updatedRows[0]);
    console.log('   Actualización de usuario: ', updatedRows[0]);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Delete
export const deleteUser = async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query<User[]>(
      `SELECT nombre FROM usuarios WHERE id = ${id}`,
    );
    if (rows.length === 0)
      return res.status(404).json({ message: '   Usuario no encontrado.' });
    console.log(' usuario ', rows, ' encontrado');

    await pool.query<ResultSetHeader>('DELETE FROM usuarios WHERE id = ?', [
      id,
    ]);
    res.status(201).json({ message: ` Usuario id: ${id} eliminado.` });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
