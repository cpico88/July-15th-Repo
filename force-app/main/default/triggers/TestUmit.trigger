trigger TestUmit on copado__Data_Change_Event__e (after insert) {
    for(copado__Data_Change_Event__e newItem : Trigger.new){
        System.debug('=====> '+newItem);
    }
}