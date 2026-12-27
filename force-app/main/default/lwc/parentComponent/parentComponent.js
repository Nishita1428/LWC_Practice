import { LightningElement, api } from 'lwc';

export default class ParentComponent extends LightningElement {
    //private variable
    name = "nishi";
    
    //public variable
    @api name="vansh";
}