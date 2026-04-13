const createTaskModel = (title) => {
    return {
        id: null,
        title: title,
        completed: false
    };
};

module.exports = {
    createTaskModel
};