const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const db = require('./db');

app.use(express.json());

// GET /api/tasks - Listar todas las tareas
app.get('/api/tasks', (req, res) => {
	db.query('SELECT * FROM tasks', (err, results) => {
		if (err) {
			return res.status(500).json({ error: 'Error al obtener tareas' });
		}
		res.json(results);
	});
});

// POST /api/tasks - Crear una nueva tarea
app.post('/api/tasks', (req, res) => {
	const { title, description } = req.body;
	if (!title || !description) {
		return res.status(400).json({ error: 'title y description son requeridos' });
	}
	const newTask = {
		id: Date.now().toString(),
		title,
		description,
		completed: false,
		createdAt: new Date()
	};
	db.query('INSERT INTO tasks SET ?', newTask, (err) => {
		if (err) {
			return res.status(500).json({ error: 'Error al crear la tarea' });
		}
		res.status(201).json(newTask);
	});
});

// PUT /api/tasks/:id - Actualizar una tarea
app.put('/api/tasks/:id', (req, res) => {
	const { id } = req.params;
	const { title, description, completed } = req.body;
	db.query('SELECT * FROM tasks WHERE id = ?', [id], (err, results) => {
		if (err) return res.status(500).json({ error: 'Error al buscar la tarea' });
		if (results.length === 0) return res.status(404).json({ error: 'Tarea no encontrada' });
		const task = results[0];
		const updatedTask = {
			title: title !== undefined ? title : task.title,
			description: description !== undefined ? description : task.description,
			completed: completed !== undefined ? completed : task.completed
		};
		db.query('UPDATE tasks SET ? WHERE id = ?', [updatedTask, id], (err) => {
			if (err) return res.status(500).json({ error: 'Error al actualizar la tarea' });
			res.json({ ...task, ...updatedTask });
		});
	});
});

// DELETE /api/tasks/:id - Eliminar una tarea
app.delete('/api/tasks/:id', (req, res) => {
	const { id } = req.params;
	db.query('SELECT * FROM tasks WHERE id = ?', [id], (err, results) => {
		if (err) return res.status(500).json({ error: 'Error al buscar la tarea' });
		if (results.length === 0) return res.status(404).json({ error: 'Tarea no encontrada' });
		db.query('DELETE FROM tasks WHERE id = ?', [id], (err) => {
			if (err) return res.status(500).json({ error: 'Error al eliminar la tarea' });
			res.json(results[0]);
		});
	});
});

app.listen(PORT, () => {
	console.log(`To-Do App backend escuchando en puerto ${PORT}`);
});
