public with sharing class CaseController {
    @AuraEnabled(cacheable = true)
    public static List<Case> getCasesInSeq(string SubjectString){
        
        return [Select Id, Origin, Reason, Priority, Subject FROM Case ORDER BY CreatedDate LIMIT 10];

        
    }
}