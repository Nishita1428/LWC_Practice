import { LightningElement, track } from 'lwc';

export default class TrackComp extends LightningElement {
    @track personality = {
        name:'vansh',
        age:22
    };

    changeage(){
        this.personality.age = 24;
    }
}