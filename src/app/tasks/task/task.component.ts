import { Component, OnInit, Input,Output, EventEmitter,inject } from '@angular/core';
import { TasksComponent } from '../tasks.component';
import { CardComponent } from 'src/app/shared/card/card.component';
import { DatePipe } from '@angular/common';

import {Task} from  '../task/task.model';
import { TaskService } from '../tasks.service';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css'],
  //imports: [DatePipe],
  
})
export class TaskComponent implements OnInit {
  @Input() task!: Task;

  private taskService = inject(TaskService)

  constructor() { }

  ngOnInit(): void {
  }

  onCompleteTask() {
    this.taskService.removeTask(this.task.id);
  }

}
