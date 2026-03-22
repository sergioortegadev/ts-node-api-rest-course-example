import express from 'express';
import {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
  getHome,
} from './useController.js';

const app = express();
const PORT = process.env.PORT || 3010;

app.use(express.json());

// Routes
app.get('/', getHome);
app.post('/users', createUser);
app.get('/users', getUsers);
app.put('/users/:id', updateUser);
app.delete('/users/:id', deleteUser);

app.listen(PORT, () => {
  console.log(`\n   🚀 Servidor corriendo en http://localhost:${PORT}\n`);
});
