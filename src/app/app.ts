import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private toastr: ToastrService) { }

  task = "";
  // selectedTask = "";
  selectedTaskId = 0;
  taskList: { id: number, task: string }[] = [];

  // addTask() {
  //   if (this.task == "") {
  //     alert("Please enter a task");
  //     return;
  //   }
  //   console.log('id: ', this.taskList.length + 1);
  //   this.taskList.push({id: this.taskList.length + 1, task: this.task});
  //   this.task = "";
  // }

  //   addTask() {
  //   const trimmedTask = this.task.trim();

  //   if (trimmedTask === "") {
  //     alert("Please enter a task");
  //     return;
  //   }

  //   const taskExists = this.taskList.some(t => t.task.toLowerCase() === trimmedTask.toLowerCase());

  //   if (taskExists) {
  //     alert("This task already exists!");
  //     return;
  //   }

  //   const newId = this.taskList.length > 0 ? Math.max(...this.taskList.map(t => t.id)) + 1 : 1;

  //   this.taskList.push({
  //     id: newId,
  //     task: trimmedTask
  //   });

  //   this.task = "";
  // }

  addTask(id?: number) {
    if (id) {
      this.taskList = this.taskList.map(task =>
        task.id === id
          ? { ...task, task: this.task }  // only update the desired property
          : task
      );
      this.toastr.success("Task Updated Successfully!")
      console.log('Task updated successfully at ID: ' + id);     
      this.task = "";
      // this.selectedTask = "";
      this.selectedTaskId = 0;
    }
    else {
      if (this.task.trim() === "") {
        this.toastr.warning("Please Enter a Task");
        return;
      }

      const taskExists = this.taskList.some(t => t.task.toLowerCase() === this.task.trim().toLowerCase());
      if (taskExists) {
        this.toastr.error("This Task Already Exists!");
        return;
      }
      console.log('id: ', this.taskList.length + 1);
      this.taskList.push({ id: this.taskList.length + 1, task: this.task.trim() });
      this.task = "";
      this.toastr.success("Task Added!");
    }
  }

  // deleteTask(i: number) {
  //   console.log('delete task id: ', i);
  //   this.taskList = this.taskList.filter((task)=> task.id !== i);
  // }
  deleteTask(id: number) {
    console.log('delete task id: ', id);
    this.taskList = this.taskList.filter(task => task.id !== id);
    this.toastr.info('Task Deleted Successfully');
    this.selectedTaskId = 0; // Reset selected task ID after deletion
  }

  updateTask(id: number) {
    // if(!this.selectedTask) {
    //   console.log('About to update task id: ', id);
    //   this.selectedTask = this.taskList.filter(task => task.id === id)[0].task;
    //   console.log('Selected task: ', this.selectedTask);
    //   this.selectedTaskId = this.taskList.filter(task => task.id === id)[0].id;
    //   console.log('Selected task id: ', this.selectedTaskId);
    //   this.task = this.selectedTask; 
    // }
    if(!this.task) {
      console.log('About to update task id: ', id);
      this.task = this.taskList.filter(task => task.id === id)[0].task;
      console.log('Selected task: ', this.task);
      this.selectedTaskId = this.taskList.filter(task => task.id === id)[0].id;
      console.log('Selected task id: ', this.selectedTaskId); 
    } 
  }
  
  replaceTask(){
    if (this.selectedTaskId){
      this.addTask(this.selectedTaskId);
    }
  }
}


