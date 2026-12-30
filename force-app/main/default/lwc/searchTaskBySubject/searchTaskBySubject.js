import { LightningElement, wire } from 'lwc';
import fetchTaskBySubject from  '@salesforce/apex/TaskController.fetchTaskBySubject'

export default class SearchTaskBySubject extends LightningElement {
    taskList;
    SubjectText = 'Follow Up';

    @wire(fetchTaskBySubject, {SubjectString:'$SubjectText'})
    wiredTask({data, error}){
        if(data){
            
          this.taskList = data;
        }
        if(error){
            console.log(error);
        }
    }
}