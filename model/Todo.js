export default class Todo {
    id;
    todoName;
    status;
    date;

    constructor(id, todoName, status, date) {
        this.id = id;
        this.todoName = todoName;
        this.status = status;
        this.date = date;
    }
}