import { LightningElement } from 'lwc';

export default class DataBinding extends LightningElement {
    msg = "Hello";


    HandleChange(event){
       this.msg = event.target.value;
    }
    clickHandle(){
        alert(this.msg);
        console.log(this.msg);
        }
}