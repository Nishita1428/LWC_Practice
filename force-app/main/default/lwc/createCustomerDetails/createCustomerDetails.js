import { LightningElement } from 'lwc';

import createCustomer from
    '@salesforce/apex/CustomerCreationController.createCustomer';

import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CreateCustomerDetails extends LightningElement {

    isLoading = false;

    accountId;
    contactId;
    opportunityId;

    industryOptions = [
        { label: 'Technology', value: 'Technology' },
        { label: 'Banking', value: 'Banking' },
        { label: 'Healthcare', value: 'Healthcare' },
        { label: 'Education', value: 'Education' }
    ];

    stageOptions = [
        { label: 'Prospecting', value: 'Prospecting' },
        { label: 'Qualification', value: 'Qualification' },
        { label: 'Needs Analysis', value: 'Needs Analysis' },
        { label: 'Value Proposition', value: 'Value Proposition' },
        { label: 'Closed Won', value: 'Closed Won' },
        { label: 'Closed Lost', value: 'Closed Lost' }
    ];

    getValue(fieldName) {
        return this.template.querySelector(
            `[data-id="${fieldName}"]`
        ).value;
    }

    async handleCreate() {

        const inputs = [
            ...this.template.querySelectorAll(
                'lightning-input, lightning-combobox'
            )
        ];

        const isValid = inputs.reduce((valid, input) => {
            input.reportValidity();
            return valid && input.checkValidity();
        }, true);

        if (!isValid) {
            return;
        }

        this.isLoading = true;

        try {

            // Collect Account Details
            const accountRecord = {
                Name: this.getValue('accountName'),
                Industry: this.getValue('industry'),
                Phone: this.getValue('accountPhone'),
                AnnualRevenue: this.getValue('annualRevenue')
                    ? Number(this.getValue('annualRevenue'))
                    : null
            };

            // Collect Contact Details
            const contactRecord = {
                FirstName: this.getValue('firstName'),
                LastName: this.getValue('lastName'),
                Email: this.getValue('email'),
                Phone: this.getValue('contactPhone'),
                Title: this.getValue('title')
            };

            // Collect Opportunity Details
            const opportunityRecord = {
                Name: this.getValue('opportunityName'),
                Amount: this.getValue('amount')
                    ? Number(this.getValue('amount'))
                    : null,
                StageName: this.getValue('stage'),
                CloseDate: this.getValue('closeDate')
            };

            // Call Apex method
            const result = await createCustomer({
                accountRecord: accountRecord,
                contactRecord: contactRecord,
                opportunityRecord: opportunityRecord
            });

            // Store returned IDs
            this.accountId = result.accountId;
            this.contactId = result.contactId;
            this.opportunityId = result.opportunityId;

            this.showToast(
                'Success',
                'Account, Contact and Opportunity created successfully!',
                'success'
            );

        } catch (error) {

            this.showToast(
                'Error',
                error.body?.message || 'Something went wrong',
                'error'
            );

        } finally {

            this.isLoading = false;
        }
    }

    showToast(title, message, variant) {

        this.dispatchEvent(
            new ShowToastEvent({
                title: title,
                message: message,
                variant: variant
            })
        );
    }
}
