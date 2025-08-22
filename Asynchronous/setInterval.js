function hello(){
    console.log('Hello')
}

let timer = setInterval(hello, 1000)

setTimeout(()=>{
    clearInterval(timer)

}, 3000)