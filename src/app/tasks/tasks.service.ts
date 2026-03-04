import { Injectable } from "@angular/core";
import { NewTaskData } from "./task/task.model";

@Injectable({
  providedIn: 'root'
})
 export class TaskService{
   private tasks= [
    {
    id: 't1',
    userId: 'u1',
    title: 'Master Angular',
    summary: 'Learn the basics of Angular framework',
    dueDate: '2024-12-31'
  },
   {
    id: 't2',
    userId: 'u2',
    title: 'Build first prototype',
    summary: 'Build a first prototype of the online shop website',
    dueDate: '2024-05-31',
  },
  {
    id: 't3',
    userId: 'u3',
    title: 'Prepare issue template',
    summary:
      'Prepare and describe an issue template which will help with project management',
    dueDate: '2024-06-15',
  },
  {
     id: 't4',
    userId: 'u4',
    title: 'I want another Task',
    summary:
      'Prepare and describe an issue template which will help with project management',
    dueDate: '2024-06-15',
  },
  {
     id: 't5',
    userId: 'u5',
    title: 'Prepare issue template',
    summary:
      'Prepare and describe an issue template which will help with project management',
    dueDate: '2024-06-15',
  },
  {
     id: 't6',
    userId: 'u6',
    title: 'Prepare issue template',
    summary:
      'Prepare and describe an issue template which will help with project management',
    dueDate: '2024-06-15',
  }
];

constructor(){
  const tasks = localStorage.getItem('tasks');
  localStorage.removeItem('tasks');
  if(tasks) {
    this.tasks = JSON.parse(tasks);
}
}

getUserTasks(userId: string){
  return this.tasks.filter((task) => task.userId === userId);
}

addTask(taskData: NewTaskData, userId: string) {
this.tasks.unshift({
      id: 't' + (this.tasks.length + 1),
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.date,
    });
    this.saveTask();
}

removeTask(id: string){
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.saveTask();

}
  private saveTask(){
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}