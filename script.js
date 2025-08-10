let count=0;
function increse(){
    count++;
    document.getElementById("data_container").innerHTML = count;
}
function decrese(){
   if(count>=1){
        count--;
        document.getElementById("data_container").innerHTML = count;
        }
}