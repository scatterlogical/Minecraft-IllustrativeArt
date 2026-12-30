const marker=require('../../Workshop/waypoints.cjs')
const aliases={
 'waypoint-death-icon':'skull','waypoint-house-1':'house_empty','waypoint-house-2':'house_full','waypoint-icon':'pin'
}
module.exports=()=>key=>{
 const name=key.split('/').pop().replace(/^jwi\d+/,'')
 return marker(aliases[name]||name)
}
