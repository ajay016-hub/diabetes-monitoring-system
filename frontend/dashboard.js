function openPage(page){

  if(!page){
    console.error("Page not specified");
    return;
  }

  // small click animation effect
  document.body.style.cursor = "wait";

  setTimeout(() => {
    window.location.href = page;
  }, 200);

}


function logout(){

  const confirmLogout = confirm("Are you sure you want to logout?");

  if(confirmLogout){

    localStorage.removeItem("token");


    window.location.href = "login.html";

  }

}