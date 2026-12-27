import { LightningElement } from 'lwc';

export default class ConditionalRendering2 extends LightningElement {
    displaynobuttons = true;
    displaybtn1 = false;
    displaybtn2 = false;
    displaybtn3 = false;

    taskList = [
        {taskId:1, taskName:'task1'},
        {taskId:2, taskName:'task2'},
        {taskId:3, taskName:'task3'}
    ]
    
    handleClick1(event){
       this.displaybtn1 = true;
       this.displaybtn2 = false;
       this.displaybtn3 = false;
    }

    handleClick2(event){
        this.displaybtn2 = true;
        this.displaybtn1 = false;
        this.displaybtn3 = false;
    }

    handleClick3(event){
        this.displaybtn3 = true;
        this.displaybtn1 = false;
        this.displaybtn2 = false;
    }
    
}