const taskService = require('../services/taskService');

const getRequestBody = (req) => {
    return new Promise((resolve) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            if (!body) {
                return resolve({});
            }

            try {
                const parsed = JSON.parse(body);
                resolve(parsed);
            } catch (error) {
                console.log('Erro ao fazer parse do JSON:', body);
                resolve({});
            }
        });
    });
};

// Criar
const createTask = async (req, res) => {
    let body = '';

    req.on('data', chunk => {
        body += chunk;
    });

    req.on('end', () => {
        console.log("BODY BRUTO:", body);

        let parsed;

        try {
            parsed = JSON.parse(body);
        } catch (e) {
            parsed = {};
        }

        console.log("BODY PARSEADO:", parsed);

        if (!parsed.title) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ message: 'Título é obrigatório' }));
        }

        const task = taskService.addTask(parsed.title);

        res.statusCode = 201;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(task));
    });
};

// Listar
const listTasks = (req, res) => {
    const tasks = taskService.getTasks();

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(tasks));
};

// Atualizar
const updateTask = async (req, res, id) => {
    const body = await getRequestBody(req);

    const task = taskService.updateTask(id, body.title);

    if (!task) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ message: 'Não encontrada' }));
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(task));
};

// Deletar
const deleteTask = (req, res, id) => {
    const success = taskService.deleteTask(id);

    if (!success) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ message: 'Não encontrada' }));
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ message: 'Removida' }));
};

module.exports = {
    createTask,
    listTasks,
    updateTask,
    deleteTask
};