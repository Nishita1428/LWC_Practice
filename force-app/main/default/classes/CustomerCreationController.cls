
public with sharing class CustomerCreationController {

    @AuraEnabled
    public static Map<String, Id> createCustomer(
        Account accountRecord,
        Contact contactRecord,
        Opportunity opportunityRecord
    ) {

        Savepoint sp = Database.setSavepoint();

        try {

            insert accountRecord;

            contactRecord.AccountId = accountRecord.Id;
            insert contactRecord;

            opportunityRecord.AccountId = accountRecord.Id;
            insert opportunityRecord;

            return new Map<String, Id>{
                'accountId' => accountRecord.Id,
                'contactId' => contactRecord.Id,
                'opportunityId' => opportunityRecord.Id
            };

        } catch (Exception e) {

            Database.rollback(sp);

            throw new AuraHandledException(
                'Customer creation failed: ' + e.getMessage()
            );
        }
    }
}
