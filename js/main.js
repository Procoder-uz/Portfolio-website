
  // Selecting elements correctly
  let burger = document.getElementById('burger'); // Corrected: removed '#' from id selector
  let navBar = document.querySelector(".header-nav"); // Using querySelector for the first element with class 'header-nav'
  let span = document.getElementById("span"); // Using querySelector for the first element with class 'header-nav'
  let span_2 = document.getElementById("span-2"); // Using querySelector for the first element with class 'header-nav'



  // Adding click event listener
  burger.addEventListener("click", () => {
    console.log("clicked");

    // Checking the current style property
    let computedStyle = window.getComputedStyle(navBar); // Getting computed styles

    if (computedStyle.left == "-1000px") { // Checking the current bottom position
      navBar.style.left = "0px"; // Corrected: setting style directly
      span.style.rotate = "90deg";
      span.style.transform = "translateX(5px)";
      burger.style.rotate = "-130deg";
      span_2.style.display = "none";
    } else {
      navBar.style.left = "-1000px"; 
      span.style.rotate = "0deg";
      span.style.transform = "translateX(0)";
      burger.style.rotate = "0deg";
      span_2.style.display = "block";
    }});

    function linkClick() {
      navBar.style.left = "-1000px";
      span.style.rotate = "0deg";
      span.style.transform = "translateX(0)";
      burger.style.rotate = "0deg";
      span_2.style.display = "block";
    };

