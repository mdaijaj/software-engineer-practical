var leastBricks = function(wall) {
  let main_arr=[];
  let map= {}
  for(let i=0; i<wall.length; i++){
    let sum=0;
    for(let j=0; j<wall[i].length-1; j++){
      sum+=wall[i][j]
      if(!map[sum]){
        map[sum]=1
      }else{
        map[sum]+=1
      }
    }
  } 

  // No internal edges
  if (Object.keys(map).length === 0) {
      return wall.length;
  }
  let maximum_edge_count = Math.max(...Object.values(map));

  let minimum_crossed_bricks =wall.length - maximum_edge_count
  return minimum_crossed_bricks
};

let wall = [[1,2,2,1],[3,1,2],[1,3,2],[1],[1],[1]]
console.log(leastBricks(wall))


// algo;-
// loop in 2d array and find sum of each row length -1.
// then count each sum which are max sum return .
// then fine calculation for this formulla   let minimum_crossed_bricks =wall.length - maximum_edge_count


