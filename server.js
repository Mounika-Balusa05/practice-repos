const input = document.getElementById("input");

function reverse(value){
    return value.split("").reverse().join("");
}

function check(){
    const value = input.value
    const reversed = reverse(value);

    if(value===reversed){
        alert("Yes!!! It is palindrome")
    }
    else{
        alert("Oh no!!!! please enter again")
    }
}