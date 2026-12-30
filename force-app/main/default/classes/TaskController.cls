public with sharing class TaskController {
    @AuraEnabled(cacheable = true)
    public static List<Task> fetchTaskBySubject(String SubjectString){
        return [Select Id, Description, Status, Subject FROM Task WHERE Subject= :SubjectString];
    }
}