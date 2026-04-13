document.getElementById("btn").addEventListener("Click", function(){
    let n = document.getElementById("num").value;
    let sum = 0;
    if(isNaN(n)||n<=0){
        document.getElementById("resullts").innerText="Please enter a valisd number";
        return;
        
    }
        for (let i = 1; i <= n; i++) {
        sum += i;
    }

    document.getElementById("result").innerText = "Sum = " + sum;
});