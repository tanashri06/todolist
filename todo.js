let button = document.getElementById("addbtn");
let inputfield = document.getElementById("inputfield")
let listcontainer = document.getElementById("listcontainer")

button.addEventListener('click',function()
{

    if(inputfield.value.trim()=== ""){

        alert("please add task")
        
    }
    else{
        let li = document.createElement('li')
        li.innerHTML = inputfield.value
        //listcontainer.appendChild(li)
        document.body.appendChild(li)
    }
})