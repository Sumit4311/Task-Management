import { Component, OnInit, Input } from '@angular/core';
import { NgIf } from '@angular/common';
import { TaskComponent } from './task/task.component';
import { NewTaskComponent } from './new-task/new-task.component';
import { NewTaskData } from './task/task.model';
import {TaskService} from './tasks.service';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css'],
  //standalone: true,
  //imports: [TaskComponent],
})
export class TasksComponent implements OnInit {
  @Input() name!: string;
  @Input() userId!: string;
  isAddingTask = false;
 // private taskService = new TaskService();
  
  constructor(private taskService: TaskService) { }

  get selectedUserTasks(){
    return this.taskService.getUserTasks(this.userId)
  }


  ngOnInit(): void {
  }

  onCompleteTask(id: string){
    
  }
  
  onStartAddTask() {
    this.isAddingTask = true;
  }

  onCloseAddTask() {
    this.isAddingTask = false;
  }

}
