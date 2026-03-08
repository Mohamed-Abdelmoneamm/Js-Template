// Local Storage Colors Li's
let mainColor = localStorage.getItem("l-storage_color");

if (mainColor !== null) {
  document.documentElement.style.setProperty("--main-color", mainColor);

  //Remove Active Class From colors list items
  document.querySelectorAll(".colors-list li").forEach((element) => {
    element.classList.remove("active");

    if (element.dataset.color === mainColor) {
      element.classList.add("active");
    }
  });
}

let backgroundOption = true;
let backgroundInterval;

let backgroundLocalItem = localStorage.getItem("l-s-background");
if (backgroundLocalItem !== null) {
  // Remove Active Class From All Spans
  document.querySelectorAll(".random-backgrounds span").forEach((element) => {
    element.classList.remove("active");
  });

  if (backgroundLocalItem === "true") {
    backgroundOption = true;

    document.querySelector(".random-backgrounds .yes").classList.add("active");
  } else {
    backgroundOption = false;

    document.querySelector(".random-backgrounds .no").classList.add("active");
  }
}

// Click On Toggle Settings Gear
document.querySelector(".toggle-settings .fa-gear").onclick = function () {
  // Toggle Class Fa-spin For Rotation on Self
  this.classList.toggle("fa-spin");

  // Toggle Class Open On Main Settings Box
  document.querySelector(".settings-box").classList.toggle("open");
};

///////////////////////////////////////////////////////////////////////////////////////////////////////////

// Switch Colors
//Select Li
const colorsLi = document.querySelectorAll(".colors-list li");

// Loop On All List Items
colorsLi.forEach((li) => {
  // Click On Every List Items
  li.addEventListener("click", (e) => {
    // Set Color On Root
    document.documentElement.style.setProperty(
      "--main-color",
      e.target.dataset.color
    );

    // Set Color On Local Storage
    localStorage.setItem("l-storage_color", e.target.dataset.color);

    // Remove Active Class From li
    e.target.parentElement.querySelectorAll(".active").forEach((element) => {
      element.classList.remove("active");
    });

    //add class
    e.target.classList.add("active");

    handleActive(e);
  });
});

///////////////////////////////////////////////////////////////////////////////////////////////////////////
// Switch Back ground

// Switch Random Background Option
const randomBackEl = document.querySelectorAll(".random-backgrounds span");

// Loop On All Spans
randomBackEl.forEach((span) => {
  // Click On Every Span
  span.addEventListener("click", (e) => {
    // handleActive(e);
    e.target.parentElement.querySelectorAll(".active").forEach((elament) => {
      elament.classList.remove("active");
    });

    e.target.classList.add("active");

    if (e.target.dataset.background === "yes") {
      backgroundOption = true;

      randomizeImgs();

      localStorage.setItem("l-s-background", true);
    } else {
      backgroundOption = false;

      clearInterval(backgroundInterval);

      localStorage.setItem("l-s-background", false);
    }
  });
});
/////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Bg op

function randomizeImgs() {
  if (backgroundOption === true) {
    //Select HTML Element
    let landingPage = document.querySelector(".landing-page");

    //Get Arry With Elements
    let imgsArray = ["01.jpg", "02.jpg", "011.jpg", "04.jpg", "05.jpg"];

    //Set
    backgroundInterval = setInterval(() => {
      //Get Random Num
      let randNum = Math.floor(Math.random() * imgsArray.length);

      //Change BG Url
      landingPage.style.backgroundImage =
        'url("imgs/' + imgsArray[randNum] + '")';
    }, 1000);
  }
}
randomizeImgs();

///////////////////////////////////////////////////////////////////////////////////////////////////////////

//End Landing Page

// Skillls Section

let ourSkills = document.querySelector(".skills");
window.onscroll = function () {
  let ofSetTop = ourSkills.offsetTop; //الارتفاع من فوق العنصر
  let SkilOuterHeight = ourSkills.offsetHeight; //ارتفاع العنصر
  let winHeight = window.innerHeight; //ارتفاع الصفحه
  let scroll = window.pageYOffset;

  if (scroll > ofSetTop + SkilOuterHeight - winHeight) {
    let allSkills = document.querySelectorAll(
      ".skill-box .skill-progress span"
    );

    allSkills.forEach((s) => {
      s.style.width = s.dataset.progress;
    });
  }
};

///////////////////////////////////////////////////////////////////////////////////////////////////////////

//Gallery Section & popup

let ourGallery = document.querySelectorAll(".gallery img");
//Loop
ourGallery.forEach((img) => {
  img.addEventListener("click", (e) => {
    //Main Overlay
    let overlay = document.createElement("div");
    overlay.className = "popup-overlay";
    document.body.appendChild(overlay);

    //Create popupbox
    let popupBox = document.createElement("div");
    popupBox.className = "popup-box";

    if (img.alt !== null) {
      let imgHeadind = document.createElement("h3");
      let headingTxt = document.createTextNode(img.alt);
      imgHeadind.appendChild(headingTxt);
      popupBox.appendChild(imgHeadind);
    }

    //Create Img
    let popupImg = document.createElement("img");

    //Set img Src
    popupImg.src = img.src;
    //Append img to box
    popupBox.appendChild(popupImg);

    //Append box to body
    document.body.appendChild(popupBox);

    let closeButton = document.createElement("span");
    let CloseSpanText = document.createTextNode("X");
    closeButton.appendChild(CloseSpanText);
    closeButton.className = "close-button";
    popupBox.appendChild(closeButton);

    document.addEventListener("click", (e) => {
      if (e.target.className == "close-button") {
        e.target.parentNode.remove();

        document.querySelector(".popup-overlay").remove();
      }
    });
  });
});

//Gallery Section & popup Ended

///////////////////////////////////////////////////////////////////////////////////////////////////////////
//Bullets Logic

let allBullets = document.querySelectorAll(".nav-bullets .bullet");

// allBullets.forEach((bullet) => {
//   bullet.addEventListener("click", (e) => {
//     document.querySelector(e.target.dataset.section).scrollIntoView({
//       behavior: "smooth",
//     });
//   });
// });
///////////////////////////////////////////////////////////////////////////////////////////////////////////
//Links on header
let allLinks = document.querySelectorAll(".links a");

function scrollToSomeWhere(elements) {
  elements.forEach((ele) => {
    ele.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelector(e.target.dataset.section).scrollIntoView({
        behavior: "smooth",
      });
    });
  });
}

scrollToSomeWhere(allBullets);
scrollToSomeWhere(allLinks);

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Handle Active State
function handleActive(ev) {

  // Remove Active Class From All Childrens
  ev.target.parentElement.querySelectorAll(".active").forEach(element => {

    element.classList.remove("active");

  });

  // Add Active Class On Self
  ev.target.classList.add("active");

}

let bulletsSpan = document.querySelectorAll(".bullets-option span");

let bulletsContainer = document.querySelector(".nav-bullets");

let bulletLocalItem = localStorage.getItem("bullets_option");

if (bulletLocalItem !== null) {
  bulletsSpan.forEach((span) => {
    span.classList.remove("active");
  });

  if (bulletLocalItem === "block") {
    bulletsContainer.style.display = "block";

    document.querySelector(".bullets-option .yes").classList.add("active");
  } else {
    bulletsContainer.style.display = "none";

    document.querySelector(".bullets-option .no").classList.add("active");
  }
}

bulletsSpan.forEach((span) => {
  span.addEventListener("click", (e) => {
    if (span.dataset.display === "show") {
      bulletsContainer.style.display = "block";

      localStorage.setItem("bullets_option", "block");
    } else {
      bulletsContainer.style.display = "none";

      localStorage.setItem("bullets_option", "none");
    }

    handleActive(e);
  });
});

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//Reset Button


document.querySelector(".reset-options").onclick = ()=>{


  // localStorage.clear()

    localStorage.removeItem("l-storage_color");
   localStorage.removeItem("l-s-background");
   localStorage.removeItem("bullets_option");


  window.location.reload()
}





/////////////////////////////////////////////////////////////////////////////////////////////////////
//Menu
// Toggle Menu 
let toggleBtn = document.querySelector(".toggle-menu");
let tLinks = document.querySelector(".links");

toggleBtn.onclick = function (e) {

  // Stop Propagation
  e.stopPropagation();

  // Toggle Class "menu-active" On Button
  this.classList.toggle("menu-active");

  // Toggle Class "open" On Links
  tLinks.classList.toggle("open");

};

// Click Anywhere Outside Menu And Toggle Button
document.addEventListener("click", (e) => {

  if (e.target !== toggleBtn && e.target !== tLinks) {

    // Check If Menu Is Open
    if (tLinks.classList.contains("open")) {

      // Toggle Class "menu-active" On Button
      toggleBtn.classList.toggle("menu-active");

      // Toggle Class "open" On Links
      tLinks.classList.toggle("open");

    }

  }

});

// Stop Propagation On Menu 
tLinks.onclick = function (e) {
  e.stopPropagation();
}
