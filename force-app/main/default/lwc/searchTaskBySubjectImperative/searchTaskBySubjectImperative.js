import { LightningElement } from 'lwc';
import fetchTaskBySubject from  '@salesforce/apex/TaskController.fetchTaskBySubject'

export default class SearchTaskBySubjectImperative extends LightningElement {
    Subject='';
    taskList;
    errMessage;
    ListShow = false;

    handleSubjectChnage(e){
       this.Subject = e.target.value;
    }
    searchTask(){
       //imperative call
       fetchTaskBySubject({SubjectString : this.Subject})
       .then((result)=>{
         this.taskList = result;
         this.ListShow = true;
       })
       
       .catch((error)=>{
          this.errMessage = error.body.message ;
       });
       
    }
}