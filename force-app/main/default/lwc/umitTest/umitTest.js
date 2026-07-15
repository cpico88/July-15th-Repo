import { LightningElement, api, track, wire } from 'lwc';
import { label, schema, statics } from './constants';
import { getRecord } from "lightning/uiRecordApi";
const FIELDS = ["ID"];

export default class UmitTest extends LightningElement {
    @api recordId;
    @api relationshipField;
    @track isStory = false;

    label = label;
    schema = schema;
    statics = statics;

    hasRecords = true;

    @wire(getRecord, { recordId: "$recordId", fields: FIELDS})
    wiredRecord({ error, data }) {
        if (data) {
            if(statics.fieldApis[data.apiName]){
                this.relationshipField = statics.fieldApis[data.apiName];
            }
            if(data.apiName == statics.objectApis.userStory){
                this.isStory = true;
            }
        } else if(error){
            console.error(error);
        }
    }

    handleRetrievedRows(event) {
        const numberOfRecordsRetrieved = event.detail.numberOfRecordsRetrieved;
        this.hasRecords = numberOfRecordsRetrieved > 0 ? true : false;
    }

    handleStartReviewModal() {
        const startReview = this.template.querySelector('copadoquality-start-user-story-functional-review');
        if (startReview) {
            startReview.show();
        }
    } 
}