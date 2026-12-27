import { getRecord, getFieldValue } from 'lightning/uiRecordApi';

import { LightningElement, api, wire } from 'lwc';

import CASE_NUMBER_FIELD from '@salesforce/schema/Case.CaseNumber';
import PRIORITY_FIELD from '@salesforce/schema/Case.Priority';


export default class LoadARecordWithoutOutputField extends LightningElement {
    @api recordId;
    // recordId = '500gL00001qyz6zQAA';
    
    fields = [CASE_NUMBER_FIELD, PRIORITY_FIELD];

    @wire(getRecord, { recordId: '$recordId', fields: '$fields' }) caseVar;
    

    get caseNumber(){
        
        return this.caseVar.data
            ? getFieldValue(this.caseVar.data, CASE_NUMBER_FIELD)
            : '';
            
    }

    get casePriority(){
        return this.caseVar.data
            ? getFieldValue(this.caseVar.data, PRIORITY_FIELD)
            : '';
    }

     

}