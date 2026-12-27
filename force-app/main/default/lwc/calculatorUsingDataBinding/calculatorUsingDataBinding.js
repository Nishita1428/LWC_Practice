import { LightningElement } from 'lwc';

export default class CalculatorUsingDataBinding extends LightningElement {
    num1 = 0;
    num2 = 0;
    result = 0;

    handleNum1(event){
        this.num1 = Number(event.target.value);
    }

    handleNum2(event){
        this.num2 = Number(event.target.value);
    }

    add(){
         this.result = this.num1 + this.num2;
    }
    subtract(){
         this.result = this.num1 - this.num2;
    }
    mul(){
        this.result = this.num1 * this.num2;
    }
    divide(){
        if(this.num2 === 0){
            alert("Division by zero is not allowed.");
        }else{
            this.result = this.num1 / this.num2;
        }
    }
}