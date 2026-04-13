const taskController = require('../controllers/taskController');

const taskRoutes = (req, res) => {
    const url = req.url;
    const method = req.method;

    // GET /tasks
    if ((url === '/tasks' || url === '/tasks/') && method === 'GET') {
        return taskController.listTasks(req, res);
    }

    // POST /tasks
    if ((url === '/tasks' || url === '/tasks/') && method === 'POST') {
        return taskController.createTask(req, res);
    }

    // PUT /tasks/:id
    if (url.startsWith('/tasks/') && method === 'PUT') {
        const id = parseInt(url.split('/')[2]);
        return taskController.updateTask(req, res, id);
    }

    // DELETE /tasks/:id
    if (url.startsWith('/tasks/') && method === 'DELETE') {
        const id = parseInt(url.split('/')[2]);
        return taskController.deleteTask(req, res, id);
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Rota não encontrada' }));
};

module.exports = taskRoutes;