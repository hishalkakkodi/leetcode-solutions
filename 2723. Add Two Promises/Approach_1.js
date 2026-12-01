var addTwoPromises=async function(promise1,promise2){
let result=await Promise.all([promise1,promise2])
return result[0]+result[1]
}
let promise1=new Promise(reslove=>{
    setTimeout(()=>{
        reslove(2)
    },20)
})
let promise2=new Promise(reslove=>{
    setTimeout(()=>{
        reslove(5)
    },60)
})
addTwoPromises(promise1,promise2)
.then((result)=>{
    console.log(result)
})
