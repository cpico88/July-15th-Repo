import START_REVIEW from '@salesforce/label/copadoQuality.StartReview';
import FUNCTIONAL_REVIEW_USER_STORY_FIELD from '@salesforce/schema/copadoQuality__Functional_Review__c.copadoQuality__User_Story__c';
import FUNCTIONAL_REVIEW_EPIC_FIELD from '@salesforce/schema/copadoQuality__Functional_Review__c.copadoQuality__Epic__c';
import FUNCTIONAL_REVIEW_FEATURE_FIELD from '@salesforce/schema/copadoQuality__Functional_Review__c.copadoQuality__Feature__c';

export const label = {
    START_REVIEW
};

export const schema = {
    FUNCTIONAL_REVIEW_USER_STORY_FIELD,
    FUNCTIONAL_REVIEW_EPIC_FIELD,
    FUNCTIONAL_REVIEW_FEATURE_FIELD
}

export const statics = {
    objectApis: {
        userStory: 'copado__User_Story__c'
    },
    fieldApis: {
        'copado__User_Story__c': FUNCTIONAL_REVIEW_USER_STORY_FIELD.fieldApiName,
        'copado__Epic__c': FUNCTIONAL_REVIEW_EPIC_FIELD.fieldApiName,
        'copado__Feature__c': FUNCTIONAL_REVIEW_FEATURE_FIELD.fieldApiName
    }
}