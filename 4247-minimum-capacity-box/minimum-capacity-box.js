/**
 * @param {number[]} capacity
 * @param {number} itemSize
 * @return {number}
 */
var minimumIndex = function(capacity, itemSize) {
     let bestIndex=-1;
     
    for(i=0;i<capacity.length;i++){
        if(capacity[i]>=itemSize){
        if(bestIndex==-1||capacity[i]<capacity[bestIndex]){
            bestIndex=i;
        }
    }}
    return bestIndex;
    
    };