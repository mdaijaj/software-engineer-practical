    /**
 * @param {number[]} score
 * @return {string[]}
 */  506
var findRelativeRanks = function(score) {
  let max = score[0];
  let secondMax = 0; 
  let thirdMax= 0;
  let sortscore=[...score]
  sortscore.sort((a,b)=>b-a)
  for (var i = 0; i < score.length; i++) {
    if (score[i] > max) {
      thirdMax = secondMax;
      secondMax = max;
      max = score[i];
    }
    if (score[i] > secondMax && score[i] != max) {
      thirdMax= secondMax;
      secondMax=score[i]
    }
     if (score[i] > thirdMax && score[i] != secondMax && score[i] != max) {
      thirdMax =score[i];
    }
  }
  score[score.indexOf(max)]="Gold Medal";
  score[score.indexOf(secondMax)]="Silver Medal";
  score[score.indexOf(thirdMax)]="Bronze Medal";
  console.log(sortscore)
  
  for (let i=0; i<score.length; i++){
    if(typeof(score[i])!="string"){
      let index=sortscore.indexOf(score[i])+1
      score[i]=index.toString();
    }
  }
  return score;
}