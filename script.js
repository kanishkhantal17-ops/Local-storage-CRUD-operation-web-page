let add=document.getElementById("btn1");
let get=document.getElementById("btn2");
let remove=document.getElementById("btn3");
let showData=document.getElementById("output");


const studentData={
    firstName:"Kanish",lastName:"Khantal",age:21,gender:"Male",
    course:"B.tech",CGPA:7.9,address:{
        city:"Gadarwara",state:"Madhya Pradesh",pinCode:487551,
    },
};


const addData=()=>{
    localStorage.setItem("Data",JSON.stringify(studentData));
    showData.innerHTML="Data Added Successfully";
};

const getData=()=>{
   const retriveData=JSON.parse(localStorage.getItem("Data"));
//    console.log(retriveData); 
if(retriveData)showData.innerText = JSON.stringify(retriveData, null, 2);
else showData.innerHTML="No Data Found";
};

const removeData=()=>{
    const deleteData=localStorage.removeItem("Data");
    // console.log(deleteData);
    showData.innerHTML="Data Removed";
};



add.addEventListener("click",()=>{
    addData();
});
get.addEventListener("click",()=>{
    getData();
});
remove.addEventListener("click",()=>{
    removeData();
})