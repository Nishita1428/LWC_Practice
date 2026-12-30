import { LightningElement, wire } from 'lwc';
import getCasesInSeq from '@salesforce/apex/CaseController.getCasesInSeq';

export default class CaseListUsingWire extends LightningElement {
    caseList;
    @wire(getCasesInSeq)
    wiredCases({data, error}){
        console.log('reached');
       if(data){
        console.log('data reached');
         this.caseList = data;
          console.log('Case List:', JSON.stringify(this.caseList));
        console.log('Number of records:', this.caseList.length);
    }

    if(error) {
        console.log('Error:', JSON.stringify(error));
    }
    }
}