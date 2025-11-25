export default class Todo{
    id;
    todoName;
    status;

    constructor(id,todoName,status){
        this.id=id;
        this.todoName=todoName;
        this.status=status;
    }
}