// ! variables
var imageInput = document.getElementById('imageInput');
var nameInput = document.getElementById('nameInput');
var phoneInput = document.getElementById('phoneInput');
var emailInput = document.getElementById('emailInput');
var addressInput = document.getElementById('addressInput');
var groupInput = document.getElementById('groupInput');
var noteInput = document.getElementById('noteInput');
var favCheckbox = document.getElementById('favCheckbox');
var emergCheckbox = document.getElementById('emergCheckbox');
var searchInput = document.getElementById('searchInput')

var total = document.getElementById('total')
var favoritesNum = document.getElementById('favorites-num')
var emergencyNum = document.getElementById('emergency-num')

var addNewBtn = document.querySelector('button[data-bs-target="#exampleModal"]');
var saveBtn = document.getElementById('saveBtn');
var updateBtn = document.getElementById('updateBtn');
var closeBtn  = document.getElementById('closeBtn');
var contacts = document.getElementById('contacts-content');

var updatedContactValue ;
var patterns =  {
    nameInput:/^[A-Za-z0-9_ ]{2,50}$/,
    phoneInput:/^(?:\+201|00201|01)[0-2,5]{1}[0-9]{8}$/,
    emailInput:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  }; 
var contactList = [];
var favoriteList = [];
var emergencyList = [];
var searchList = [];
var colorList = [
  '--as-red500',
  '--as-orange500',
  '--as-amber500',
  '--as-yellow400',
  '--as-lime700',
  '--as-green600',
  '--as-emerald500',
  '--as-teal600',
  '--as-cyan500',
  '--as-sky700',
  '--as-blue500',
  '--as-indigo500',
  '--as-violet500',
  '--as-purple600',
  '--as-fuchsia500',
  '--as-rose500',
  '--as-slate700',
  '--as-gray500'
]


if(localStorage.getItem('contactList') && JSON.parse(localStorage.getItem('contactList')).length != 0  ){
  contactList = JSON.parse(localStorage.getItem('contactList'));
  displayContact(contactList);

}else{
  emptyList()
}

// ! Events
saveBtn.addEventListener('click',function(){
  if(nameInput.value == ''){
    Swal.fire({
      icon: "error",
      title: "Missing...",
      text: "Please enter a name for the contact!",
    });
  }
  else if(!patterns[`phoneInput`].test(phoneInput.value) ||  phoneInput.value == ''){
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)!",
    });

  }
  else if(!patterns[`emailInput`].test(emailInput.value) && emailInput.value != ''){
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
    });

  }
  else{
    addContact()

  }
});
updateBtn.addEventListener('click',function(){
  updateOldContact()
  nameInput.value

}) ;
addNewBtn.addEventListener('click',function(){
  updateBtn.classList.replace('d-flex', 'd-none')
  saveBtn.classList.replace('d-none', 'd-flex')

}) ;
searchInput.addEventListener('input',function(){
  search(searchInput.value)

  
}) ;

function addContact(){
  var newContact = {
    fullName:nameInput.value,
    initials: getInitials(nameInput.value),
    phone:phoneInput.value,
    email:emailInput.value,
    address:addressInput.value,
    group:groupInput.value,
    note:noteInput.value,
    inFavorites:favCheckbox.checked,
    inEmergency: emergCheckbox.checked,
    profileColors:profileColors()
  } 
  validation(newContact)
  contactList.push(newContact);
  localStorage.setItem('contactList',JSON.stringify(contactList));
  displayContact(contactList)
  clear()
  closeBtn.click()
  Swal.fire({
 icon: "success",
  title: "Contact Added",
  showConfirmButton: false,
  timer: 1500
    
  });


}
function displayContact(list) {
  var cartona = ''
  for(var i =0 ; i<list.length; i++){
    if(list[i].inFavorites && !favoriteList.includes(list[i])){
    favoriteList.push(list[i]);
    
    }
    if(list[i].inEmergency && !emergencyList.includes(list[i])){
      emergencyList.push(list[i]);
      
    }

    cartona += `   <div class="contact-item col-12 col-sm-6">
                    <div
                      class="inner d-flex flex-column gap-3 border border-1 as-border-gray100 bg-white pt-3 rounded-4 shadow-sm overflow-hidden"
                    >
                      <header class="inner-header px-3 d-flex gap-3">
                        <div class="position-relative">
                          <div
                            style="${list[i].profileColors}"
                            class="inner-profile d-flex align-items-center justify-content-center as-rounded12 shadow-sm"
                          >
                            <h3
                              class="text-white fw-bold as-fsa8 as-ff1 fw-medium"
                            >
                              ${list[i].initials}
                            </h3>
                            <img class="d-none" src="" alt="" />
                          </div>
                          <span
                            class="${list[i].inFavorites?"d-flex":"d-none"} favorite-icon position-absolute end-0 top-0 as-bgamber400 border border-3 rounded-circle border-white  justify-content-center align-items-center"
                          >
                            <i class="fa-solid fa-star text-white"></i>
                          </span>
                          <span
                            class="${list[i].inEmergency?"d-flex":"d-none"} emergency-icon position-absolute end-0 bottom-0 as-bgrose500 border border-3 rounded-circle border-white  justify-content-center align-items-center"
                          >
                            <i class="fa-solid fa-heart-pulse text-white"></i>
                          </span>
                        </div>
                        <div class="d-flex flex-column gap-2">
                          <span class="d-flex flex-column">
                            <h2 class="as-gray900 fw-semibold as-fsa8 as-ff1">
                              ${list[i].fullName}
                            </h2>
                          </span>
                          <span
                            class="phone-container d-flex gap-2 align-items-center"
                          >
                            <div
                              class="as-bgblue100 p-2 rounded-2 d-flex justify-content-center align-items-center"
                            >
                              <i
                                class="fa-solid fa-phone as-blue600 as-fsa1 as-ff1"
                              ></i>
                            </div>
                            <p
                              class="inner-phone as-fsa4 as-ff1 as-gray500 fw-medium"
                            >
                              ${list[i].phone}
                            </p>
                          </span>
                        </div>
                      </header>
                      <section
                        class="inner-content px-3 d-flex flex-column gap-2"
                      >
                        <span
                          class="email-container d-flex gap-2 align-items-center"
                        >
                          <div
                            class="as-bgviolet100 p-2 rounded-2 d-flex justify-content-center align-items-center"
                          >
                            <i
                              class="fa-solid fa-envelope as-violet600 as-fsa1 as-ff1"
                            ></i>
                          </div>
                          <p
                            class="inner-email as-fsa4 as-ff1 as-gray500 fw-medium"
                          >
                            ${list[i].email}
                          </p>
                        </span>
                        <span
                          class="location-container d-flex gap-2 align-items-center"
                        >
                          <div
                            class="as-bgemerald100 py-1 px-2 rounded-2 d-flex justify-content-center align-items-center"
                          >
                            <i
                              class="fa-solid fa-location-dot as-green600 as-fsa1 as-ff1"
                            ></i>
                          </div>
                          <p
                            class="inner-location as-fsa4 as-ff1 as-gray500 fw-medium"
                          >
                            ${list[i].address}
                          </p>
                        </span>
                        <div
                          class="mt-1 inner-tags d-flex align-items-start flex-wrap gap-2"
                        >
                          <span 
                            class="${list[i].group}  py-1 px-2 rounded-2 d-flex justify-content-center align-items-center  as-fsa1 as-ff1 fw-bold"
                          >
                            ${list[i].group}
                          </span>
                          <span
                            class="${list[i].inEmergency?"d-flex":"d-none"} as-bgrose100 as-rose700 py-1 px-2 rounded-2 gap-1 justify-content-center align-items-center  as-fsa1 as-ff1 fw-bold"
                          >
                            <i class="fa-solid fa-heart-pulse"></i> Emergency
                          </span>
                        </div>
                      </section>
                      <footer
                        class="px-3 as-bggray50 as-border-gray100 py-3 border-top border-1 d-flex gap-1"
                      >
                        <div class="footer-left d-flex gap-1">
                          <a
                            href="tel:${list[i].phone}"
                            class="fleft-icon1  as-bgemerald50 p-2 rounded-2 d-flex justify-content-center align-items-center"
                          >
                            <i
                              class="fa-solid flex-grow-0 fa-phone as-emerald600 as-fsa4 as-ff1"
                            ></i>
                          </a>
                          <a
                            href="mailto:${list[i].email}"
                            class="fleft-icon2 as-bgviolet50 p-2 rounded-2 d-flex justify-content-center align-items-center"
                          >
                            <i
                              class="fa-solid flex-grow-0 fa-envelope as-violet600 as-fsa4 as-ff1"
                            ></i>
                          </a>
                        </div>
                        <div class="footer-right d-flex ms-auto gap-1">
                          <button
                            onclick="toggleFavorites(${i})"
                            class="fright-icon1 border-0 bg-transparent p-2 rounded-2 d-flex justify-content-center align-items-center"
                          >
                            <i
                              class="${favoriteList.includes(list[i])?"d-block fa-solid as-amber400":"fa-regular as-gray400"}  flex-grow-0 fa-star  as-fsa6 as-ff1"
                            ></i>
                          </button>
                          <button
                            onclick="toggleEmergency(${i})"
                            class="fright-icon2 border-0 bg-transparent p-2 rounded-2 d-flex justify-content-center align-items-center"
                          >
                            <i
                              class="${emergencyList.includes(list[i])?"d-block fa-solid fa-heart-pulse as-rose500":"fa-regular fa-heart as-gray400"} flex-grow-0  as-fsa6 as-ff1"
                            ></i>
                          </button>
                          <button
                            data-bs-toggle="modal"
                            data-bs-target="#exampleModal"
                            onclick="updateContact(${i})"
                            class="fright-icon3 border-0 bg-transparent  p-2 rounded-2 d-flex justify-content-center align-items-center"
                          >
                            <i
                              class="fa-solid flex-grow-0 fa-pen as-gray400 as-fsa6 as-ff1"
                            ></i>
                          </button>
                          <button
                            onclick="deleteContact('${list[i].phone}')"
                            class="fright-icon4 border-0 bg-transparent p-2 rounded-2 d-flex justify-content-center align-items-center"
                          >
                            <i
                              class="fa-solid flex-grow-0 fa-trash as-gray400 as-fsa6 as-ff1"
                            ></i>
                          </button>
                        </div>
                      </footer>
                    </div>
                  </div>

    `
  }

  contacts.innerHTML = cartona;
      if(list == ""){
       emptyList()
        total.innerText = contactList.length;
        favoritesNum.innerText = favoriteList.length;
        emergencyNum.innerText = emergencyList.length;
        displayList('favorites-list', favoriteList)
        displayList('emergency-list', emergencyList)

      return
    }
  displayList('favorites-list', favoriteList)
  displayList('emergency-list', emergencyList)
  total.innerText = contactList.length;
  favoritesNum.innerText = favoriteList.length;
  emergencyNum.innerText = emergencyList.length;

}
function displayList(id,list){
 var cartona = "";
  for (var i = 0 ; i<list.length; i++){

    switch (id) {
      case "favorites-list":
        cartona += `<div class="favorites-item col-12 col-sm-6 col-xl-12">
                        <a href="tel:${list[i].phone}"
                          class="d-flex justify-content-between align-items-center border border-1 as-border-gray100 bg-white rounded-4 p-2"
                        >
                          <div class="d-flex align-items-center gap-2">
                            <div
                              style="${list[i].profileColors}"
                              class="inner-profile d-flex align-items-center justify-content-center rounded-3 shadow-sm"
                            >
                              <h3
                                class="text-white fw-bold as-fsa4 as-ff1 fw-normal"
                              >
                                ${list[i].initials}
                              </h3>
                              <img class="d-none" src="" alt="" />
                            </div>
                            <div class="d-flex flex-column">
                              <span class="d-flex flex-column">
                                <h2
                                  class="as-gray900 fw-semibold as-fsa1 as-ff1"
                                >
                                  ${list[i].fullName}
                                </h2>
                              </span>
                              <span
                                class="phone-container d-flex gap-2 align-items-center"
                              >
                                <p
                                  class="inner-phone as-fsa1 as-ff1 as-gray500 fw-medium"
                                >
                                  ${list[i].phone}
                                </p>
                              </span>
                            </div>
                          </div>
                          <div
                            class="as-bgemerald100 p-2 rounded-2 d-flex justify-content-center align-items-center"
                          >
                            <i
                              class="fa-solid fa-phone as-emerald600 as-fsa1 as-ff1"
                            ></i>
                          </div>
                        </a>
                      </div>
        `
        
        break;
      case 'emergency-list':
        cartona += `<div class="emergency-item col-12 col-sm-6 col-xl-12">
                        <a href="tel:${list[i].phone}"
                          class="d-flex justify-content-between align-items-center border border-1 as-border-gray100 bg-white rounded-4 p-2"
                        >
                          <div class="d-flex align-items-center gap-2">
                            <div
                            style="${list[i].profileColors}"
                              class="inner-profile d-flex align-items-center justify-content-center rounded-3 shadow-sm"
                            >
                              <h3
                                class="text-white fw-bold as-fsa4 as-ff1 fw-normal"
                              >
                                ${list[i].initials}
                              </h3>
                              <img class="d-none" src="" alt="" />
                            </div>
                            <div class="d-flex flex-column">
                              <span class="d-flex flex-column">
                                <h2
                                  class="as-gray900 fw-semibold as-fsa1 as-ff1"
                                >
                                  ${list[i].fullName}
                                </h2>
                              </span>
                              <span
                                class="phone-container d-flex gap-2 align-items-center"
                              >
                                <p
                                  class="inner-phone as-fsa1 as-ff1 as-gray500 fw-medium"
                                >
                                  ${list[i].phone}
                                </p>
                              </span>
                            </div>
                          </div>
                          <div
                            class="as-bgrose100 p-2 rounded-2 d-flex justify-content-center align-items-center"
                          >
                            <i
                              class="fa-solid fa-phone as-rose600 as-fsa1 as-ff1"
                            ></i>
                          </div>
                        </a>
                      </div>`
      break;
                      
    }
 }
 document.getElementById(id).innerHTML = cartona;
}


function getInitials(fullName){
  var fullNameList = fullName.split(" ");
  if(fullNameList.length == 1){
    return fullNameList[0][0]
  }else{
    return fullNameList[0][0].toUpperCase() + fullNameList[1][0].toUpperCase()
  }
}
function toggleFavorites(index){
  // console.log(favoriteList.indexOf(contactList[index]))
  // console.log(contactList[index])
  // console.log(favoriteList.includes(contactList[index]))
  if(favoriteList.includes(contactList[index])){
    contactList[index].inFavorites = false
    favoriteList.splice(favoriteList.indexOf(contactList[index]),1)
  }else{
    // console.log("??");
    
    contactList[index].inFavorites = true
    favoriteList.push(contactList[index])
  }
  // console.log("favoriteList",favoriteList)
  
    localStorage.setItem('contactList',JSON.stringify(contactList));

  displayContact(contactList)
}
function toggleEmergency(index){
  if(emergencyList.includes(contactList[index])){
    contactList[index].inEmergency = false
    emergencyList.splice(emergencyList.indexOf(contactList[index]),1)
  }else{
    contactList[index].inEmergency = true
    emergencyList.push(contactList[index])
  }
  // console.log("emergencyList:",emergencyList)
  localStorage.setItem('contactList',JSON.stringify(contactList));
  displayContact(contactList)
  
}
function updateContact(index){
  // imageInput.value = contactList[index].image
  nameInput.value = contactList[index].fullName
  phoneInput.value = contactList[index].phone
  emailInput.value = contactList[index].email
  addressInput.value = contactList[index].address
  groupInput.value = contactList[index].group
  noteInput.value = contactList[index].note
  favCheckbox.checked= contactList[index].inFavorites
  emergCheckbox.checked = contactList[index].inEmergency
  updatedContactValue = index;
  saveBtn.classList.replace('d-flex', 'd-none')
  updateBtn.classList.replace('d-none', 'd-flex')
  
}
function updateOldContact(){
  // console.log("hi")
  var index = updatedContactValue;
  contactList[index].fullName = nameInput.value;
  contactList[index].phone = phoneInput.value;
  contactList[index].email = emailInput.value;
  contactList[index].address = addressInput.value;
  contactList[index].group = groupInput.value;
  contactList[index].note = noteInput.value;
  contactList[index].inFavorites = favCheckbox.checked;
  if(favCheckbox.checked && !favoriteList.includes(contactList[index])){
    favoriteList.push(contactList[index])
  }else if(!favCheckbox.checked && favoriteList.includes(contactList[index])){
    favoriteList.splice(favoriteList.indexOf(contactList[index]),1)
  }
  // console.log(favoriteList)
  contactList[index].inEmergency = emergCheckbox.checked;
  if(emergCheckbox.checked && !emergencyList.includes(contactList[index])){
    emergencyList.push(contactList[index])
  }else if(!emergCheckbox.checked && emergencyList.includes(contactList[index])){
    emergencyList.splice(emergencyList.indexOf(contactList[index]),1)
  }
  // console.log(emergencyList)
    localStorage.setItem('contactList',JSON.stringify(contactList));
    closeBtn.click()
  displayContact(contactList)
  clear()
    Swal.fire({
 icon: "success",
  title: "Contact Updated",
  showConfirmButton: false,
  timer: 1500
    
  });
}

function deleteContact(x){
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#a0abb6a2",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
      });

      var itemIndex = getIndex(contactList, x)
      console.log(x)
      console.log(itemIndex)
      console.log(contactList[itemIndex])
      if(favoriteList.includes(contactList[itemIndex])){
        favoriteList.splice(favoriteList.indexOf(contactList[itemIndex]),1)
        favoritesNum.innerText = favoriteList.length;
        
      }
      if(emergencyList.includes(contactList[itemIndex])){
        emergencyList.splice(emergencyList.indexOf(contactList[itemIndex]),1)
        emergencyNum.innerText = emergencyList.length;
      }
      contactList.splice(itemIndex,1)
      localStorage.setItem('contactList',JSON.stringify(contactList));
      // displayContact(contactList)
      search(searchInput.value)
    }
  });
  
  
}

function getIndex(list, phone){
  for(var x = 0; x<list.length ; x++){
    console.log(list[x].phone.includes(phone),list[x].phone, phone , x)
    if(list[x].phone.includes(phone)){
      console.log(x)
      return x
    }

  }
  
  
}


function clear(){
  nameInput.value =""
  phoneInput.value =""
  emailInput.value =""
  addressInput.value =""
  groupInput.value =""
  noteInput.value =""
  favCheckbox.checked=false
  emergCheckbox.checked =false

}


function search(value){
  searchList = []
  for(var i = 0 ; i < contactList.length ; i++){
    // console.log(contactList[i].fullName.includes(value))
    
    var isIncludedName =  contactList[i].fullName.toLowerCase().includes(value) 
    var isIncludedPhone  = contactList[i].phone.toLowerCase().includes(value) 
     var isIncludedemail =   contactList[i].email.toLowerCase().includes(value)
    if (isIncludedName || isIncludedPhone || isIncludedemail ){
      searchList.push(contactList[i])
      // console.log(searchList)
    }
  }
  
  displayContact(searchList)
}




function emptyList(){
    contacts.innerHTML = `
          <div class="w-100 d-flex p-5 gap-3 flex-column align-items-center justify-content-center ">
            <span
              class="as-bggray100 rounded-4 d-flex justify-content-center align-items-center " style="width:80px;height:80px;"
            >
              <i class="fa-solid as-fsb8 as-ff1 fa-address-book as-gray300"></i>
            </span>
            <div class="d-flex flex-column justify-content-center align-items-center gap-2">
              <h2 class="as-gray500 fw-medium as-fsa6 as-ff1">No contacts found</h2>
              <p class="as-gray400 as-fsa4 as-ff1">Click "Add Contact" to get started</p>
            </div>

          </div>
  `
}

function validation(id){
  var input =  document.getElementById(id);
  var error = document.getElementById(id+'-error')

  

  // console.log(input)
  removeValidation(input, error)
  if(input){
      if(patterns[id].test(input.value) || input.value == ""){
    // input.classList.add("is-valid")
    error.classList.add('d-none')
    return
  }else{
      input.classList.add("is-invalid")

  }
  }

}


function removeValidation(input, error){
  if(input && error){
      input.classList.remove( "is-invalid")
      error.classList.remove('d-none')
  }

}

function profileColors(){
  var randomDeg = Math.floor(
      Math.random() * 360 + 0
    );
    
  return `background-image: linear-gradient(${145}deg, var(${colorList[randomColor()]})  , var(${colorList[randomColor()]}) 60% );`
}
function randomColor(){
 return Math.floor(
        Math.random() * colorList.length + 0
      );
}
