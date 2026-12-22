const destinations = {
  Ooty: [
    ["Botanical Garden","4.6","₹50","9:00 AM – 6:00 PM","2 km","A beautiful garden with a wide collection of plants, flowers and trees. A lovely stop for nature lovers.","https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1100&q=90"],
    ["Ooty Lake","4.4","₹20 onwards","9:00 AM – 6:00 PM","2 km","Enjoy boating and a relaxing walk beside the lake.","https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=90"],
    ["Doddabetta Peak","4.5","₹10 onwards","7:00 AM – 6:00 PM","9 km","A popular viewpoint with wide views of the Nilgiri hills.","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=90"],
    ["Tea Gardens","4.7","Free / varies","Daytime","5 km","Walk through green tea estates and learn about local tea culture.","https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=1100&q=90"],
    ["Rose Garden","4.3","₹30 onwards","7:30 AM – 6:30 PM","2 km","A colourful garden with many varieties of roses.","https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1100&q=90"],
    ["Pykara Lake","4.5","Boating extra","8:30 AM – 5:30 PM","20 km","A scenic lake surrounded by forested hills.","https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=90"],
    ["Pykara Waterfalls","4.4","Local fee may apply","Daytime","22 km","A refreshing waterfall stop in a beautiful natural setting.","https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1100&q=90"],
    ["Avalanche Lake","4.6","Permit may be needed","Check locally","28 km","A peaceful landscape known for its lake and forest surroundings.","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=90"],
    ["Coonoor","4.5","Varies","Daytime","20 km","Explore viewpoints, tea estates and the quieter hill-town atmosphere.","https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1100&q=90"],
    ["Thread Garden","4.1","Paid entry","9:00 AM – 5:00 PM","2 km","See handcrafted artificial flowers and plants.","https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1100&q=90"]
  ],
  Munnar: [
    ["Tea Museum","4.4","Paid entry","9:00 AM – 5:00 PM","1 km","Learn about the history and making of Munnar tea.","https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=1100&q=90"],
    ["Mattupetty Dam","4.5","Local fee may apply","9:30 AM – 5:00 PM","10 km","A scenic reservoir surrounded by green hills.","https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=90"],
    ["Echo Point","4.3","Local fee may apply","Daytime","15 km","A popular stop known for its natural echo effect.","https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=90"],
    ["Eravikulam National Park","4.6","Paid entry","Seasonal timings","8 km","Explore protected mountain habitat; check seasonal closures.","https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1100&q=90"],
    ["Top Station","4.5","Local fee may apply","Daytime","32 km","A viewpoint with sweeping valley scenery.","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=90"],
    ["Kundala Lake","4.2","Boating extra","Daytime","20 km","Enjoy a calm lake surrounded by rolling hills.","https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=90"],
    ["Rose Garden","4.1","Paid entry","Daytime","2 km","A garden filled with colourful flowers.","https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1100&q=90"],
    ["Pothamedu View Point","4.5","Free","Daytime","6 km","A viewpoint over tea, coffee and cardamom plantations.","https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1100&q=90"],
    ["Blossom Park","4.0","Paid entry","9:00 AM – 7:00 PM","1 km","A landscaped park for a relaxed outdoor break.","https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1100&q=90"],
    ["Chokramudi Peak","4.5","Guide may be needed","Daylight","15 km","A trekking area with impressive mountain scenery.","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=90"]
  ],
  Manali: [
    ["Hadimba Temple","4.6","Usually free","8:00 AM – 6:00 PM","2 km","A historic wooden temple set among cedar trees.","https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1100&q=90"],
    ["Solang Valley","4.5","Activities extra","Daytime","14 km","Mountain views and seasonal outdoor activities.","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=90"],
    ["Old Manali","4.4","Free","All day","3 km","Explore cafes, shops and riverside lanes.","https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1100&q=90"],
    ["Vashisht Hot Springs","4.2","Free / local fee","Daytime","3 km","A village known for its hot springs and temples.","https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=90"],
    ["Jogini Waterfall","4.5","Free","Daylight","4 km","A scenic waterfall reached by a popular walk.","https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1100&q=90"],
    ["Manu Temple","4.3","Usually free","Daytime","3 km","A peaceful temple in Old Manali.","https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1100&q=90"],
    ["Naggar Castle","4.4","Paid entry","9:00 AM – 7:00 PM","20 km","A heritage building with mountain views.","https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1100&q=90"],
    ["Beas River","4.5","Free","Daytime","1 km","Enjoy riverside scenery from safe public areas.","https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=90"],
    ["Atal Tunnel viewpoint","4.6","Free","Weather dependent","25 km","A dramatic high-altitude road journey; check conditions.","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=90"],
    ["Museum of Himachal Culture","4.0","Paid entry","Daytime","2 km","Discover local history and cultural exhibits.","https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1100&q=90"]
  ],
  Kerala: [
    ["Fort Kochi","4.6","Mostly free","Public areas all day","1 km","Explore heritage streets, cafes and the famous fishing nets.","https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1100&q=90"],
    ["Alleppey Backwaters","4.7","Boat charges vary","Cruise timings vary","5 km","Enjoy palm-lined canals and village scenery.","https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=90"],
    ["Varkala Beach","4.5","Free","Daytime","1 km","Cliffside views, beach walks and cafes.","https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1100&q=90"],
    ["Kovalam Beach","4.4","Free","Daytime","2 km","A popular beach destination with a lighthouse.","https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1100&q=90"],
    ["Munnar Tea Gardens","4.7","Varies","Daytime","5 km","Green tea estates and cool mountain scenery.","https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=1100&q=90"],
    ["Periyar Wildlife Sanctuary","4.5","Paid entry","Check official timings","4 km","Wildlife and nature experiences near Thekkady.","https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1100&q=90"],
    ["Athirappilly Falls","4.6","Paid entry","Daytime","2 km","A spectacular waterfall in a lush forest setting.","https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1100&q=90"],
    ["Kumarakom","4.5","Boat charges vary","Daytime","3 km","A peaceful backwater destination and bird habitat.","https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1100&q=90"],
    ["Bekal Fort","4.4","Paid entry","8:00 AM – 5:30 PM","1 km","A coastal fort with sea views.","https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1100&q=90"],
    ["Wayanad","4.6","Varies","Daytime","Varies","Explore waterfalls, caves and green landscapes.","https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1100&q=90"]
  ]
};

const foodData = {
  Kerala: [
    ["Kerala Sadya","Traditional vegetarian feast served with rice and several side dishes.","₹150–₹350","https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"],
    ["Appam & Stew","Soft appam paired with a mild coconut-milk stew.","₹100–₹220","https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85"],
    ["Puttu & Kadala Curry","Steamed rice cakes with black chickpea curry.","₹60–₹130","https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85"],
    ["Malabar Parotta","Layered flatbread often served with curry.","₹70–₹180","https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85"],
    ["Kerala Fish Curry","A tangy regional fish curry; choose a clean, busy restaurant.","₹150–₹300","https://images.unsplash.com/photo-1574653853027-5d3f4a1c4f0b?auto=format&fit=crop&w=900&q=85"],
    ["Banana Chips","Crispy local snack made from banana slices.","₹40–₹120","https://images.unsplash.com/photo-1621939514649-280e2aa2c5f2?auto=format&fit=crop&w=900&q=85"]
  ],
  Ooty: [
    ["Ooty Varkey","A crisp local bakery snack.","₹30–₹100","https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85"],
    ["Homemade Chocolates","A popular sweet treat sold around town.","₹100–₹300","https://images.unsplash.com/photo-1548907040-4d42bfc2e3a8?auto=format&fit=crop&w=900&q=85"],
    ["South Indian Meals","Rice, sambar, vegetables and local sides.","₹80–₹180","https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"],
    ["Tea & Snacks","Try Nilgiri tea with a light bakery snack.","₹40–₹120","https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=85"]
  ],
  Manali: [
    ["Siddu","A Himachali steamed bread, often served with ghee.","₹100–₹220","https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85"],
    ["Dham","A traditional festive Himachali meal.","₹150–₹300","https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"],
    ["Thukpa","A warm noodle soup popular in the mountain region.","₹120–₹220","https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85"],
    ["Momos","Steamed dumplings served with chutney.","₹70–₹160","https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=85"]
  ]
};

const stayData = [
  ["Hostel","Shared rooms and social common areas. A useful budget option for solo travellers.","₹400–₹1,000 / night","https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=85"],
  ["Budget hotel","Private room and basic amenities. Check recent guest reviews.","₹900–₹2,500 / night","https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85"],
  ["Homestay","A local stay experience; confirm transport access and house rules.","₹800–₹2,200 / night","https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=85"]
];

const $ = id => document.getElementById(id);

// Front-end demo authentication. Do not use localStorage passwords for production accounts.
const AUTH_KEY = "wandersoloDemoUser";
function setAuthTab(tab) {
  const login = tab === "login";
  $("loginForm").hidden = !login;
  $("registerForm").hidden = login;
  $("loginTab").classList.toggle("active", login);
  $("registerTab").classList.toggle("active", !login);
  $("loginMessage").textContent = "";
  $("registerMessage").textContent = "";
}

function enterApp(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify({name:user.name || user.email.split("@")[0], email:user.email}));
  $("authScreen").classList.add("hidden");
  const profile = $("profileButton");
  if (profile) profile.textContent = (user.name || user.email).trim().charAt(0).toUpperCase();
}

$("loginTab").addEventListener("click", () => setAuthTab("login"));
$("registerTab").addEventListener("click", () => setAuthTab("register"));
$("registerForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("registerName").value.trim();
  const email = $("registerEmail").value.trim().toLowerCase();
  const password = $("registerPassword").value;
  if (password.length < 4) { $("registerMessage").textContent = "Please use at least 4 characters."; return; }
  localStorage.setItem("wandersoloDemoAccount", JSON.stringify({name,email,password}));
  enterApp({name,email});
});
$("loginForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = $("loginEmail").value.trim().toLowerCase();
  const password = $("loginPassword").value;
  const account = JSON.parse(localStorage.getItem("wandersoloDemoAccount") || "null");
  if (!account || account.email !== email || account.password !== password) {
    $("loginMessage").textContent = "Account not found. Create an account first or check your details.";
    return;
  }
  enterApp(account);
});
const savedUser = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
if (savedUser) {
  $("authScreen").classList.add("hidden");
  if ($("profileButton")) $("profileButton").textContent = (savedUser.name || savedUser.email).charAt(0).toUpperCase();
}
$("profileButton").addEventListener("click", () => {
  localStorage.removeItem(AUTH_KEY);
  $("authScreen").classList.remove("hidden");
  $("loginForm").reset();
  setAuthTab("login");
});

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => page.classList.toggle("active", page.id === pageId));
  document.querySelectorAll(".nav-link").forEach(btn => btn.classList.toggle("active", btn.dataset.page === pageId));
  $("navigation").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(btn => btn.addEventListener("click", () => showPage(btn.dataset.page)));
$("mobileMenu").addEventListener("click", () => $("navigation").classList.toggle("open"));

function placeCard(place, index) {
  return `<article class="place-card"><img src="${place[6]}" alt="${place[0]}" loading="lazy" data-place-index="${index}"><div class="card-body"><h3>${place[0]}</h3><div class="rating"><strong>★ ${place[1]}</strong> &nbsp;·&nbsp; ${place[1] === "4.6" ? "12k" : "6k"} reviews</div><div class="card-foot"><span>⌖ Destination</span><button class="small-btn" data-place-index="${index}">View Details →</button></div></div></article>`;
}
function renderPlaces(destination) {
  const list = destinations[destination] || destinations.Ooty;
  $("homePlaceName").textContent = destination;
  $("homePlaceCards").innerHTML = list.slice(0,5).map(placeCard).join("");
  $("allPlaceCards").innerHTML = list.map(placeCard).join("");
}
function openPlaceModal(place) {
  $("modalTitle").textContent = place[0] + ", " + ($("placeDestination").value || $("homeDestination").value);
  $("modalImage").src = place[6];
  $("modalImage").alt = place[0];
  $("modalDetails").innerHTML = `<span>★ ${place[1]} rating</span><span>♢ ${place[2]} Entry Fee</span><span>◷ ${place[3]}</span><span>⌖ ${place[4]} from centre</span>`;
  $("modalDescription").textContent = place[5];
  $("imageModal").classList.add("show");
  $("imageModal").setAttribute("aria-hidden","false");
}

function openGenericImageModal(img) {
  const title = img.dataset.imageTitle || img.alt || "Travel photo";
  $("modalTitle").textContent = title;
  $("modalImage").src = img.currentSrc || img.src;
  $("modalImage").alt = title;
  $("modalDetails").innerHTML = "<span>WanderSolo travel guide</span>";
  $("modalDescription").textContent = img.dataset.imageDescription || "Explore this travel highlight.";
  $("imageModal").classList.add("show");
  $("imageModal").setAttribute("aria-hidden", "false");
}

document.addEventListener("click", e => {
  const image = e.target.closest("img[data-image-title]");
  if (image) openGenericImageModal(image);
});

const fallbackImage = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85";
document.addEventListener("error", e => {
  const img = e.target;
  if (img && img.tagName === "IMG" && !img.dataset.fallbackTried) {
    img.dataset.fallbackTried = "true";
    img.src = fallbackImage;
  }
}, true);

function closeModal() {
  $("imageModal").classList.remove("show");
  $("imageModal").setAttribute("aria-hidden","true");
}
document.addEventListener("click", e => {
  const detail = e.target.closest("[data-place-index]");
  if (detail) {
    const dest = $("places").classList.contains("active") ? $("placeDestination").value : $("homeDestination").value;
    const list = destinations[dest] || destinations.Ooty;
    openPlaceModal(list[Number(detail.dataset.placeIndex)]);
  }
});
$("modalClose").addEventListener("click",closeModal);
$("modalCloseBottom").addEventListener("click",closeModal);
$("imageModal").addEventListener("click",e=>{if(e.target === $("imageModal")) closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});

$("homeDestination").addEventListener("change",e=>renderPlaces(e.target.value));
$("placeDestination").addEventListener("change",e=>renderPlaces(e.target.value));
$("heroSearch").addEventListener("submit",e=>{e.preventDefault();$("placeDestination").value=$("homeDestination").value;renderPlaces($("placeDestination").value);showPage("places");});
function renderFood(destination) {
  $("foodCards").innerHTML = (foodData[destination] || foodData.Kerala).map(item=>`<article class="food-card"><img src="${item[3]}" alt="${item[0]}" loading="lazy" data-image-title="${item[0]}" data-image-description="${item[1]}"><div class="card-body"><h3>${item[0]}</h3><p class="rating">${item[1]}</p><div class="card-foot"><b>${item[2]}</b><span>Approx. cost</span></div></div></article>`).join("");
}
$("foodDestination").addEventListener("change",e=>renderFood(e.target.value));
$("hotelCards").innerHTML = stayData.map(item=>`<article class="stay-card"><img src="${item[3]}" alt="${item[0]}" loading="lazy" data-image-title="${item[0]}" data-image-description="${item[1]}"><div class="card-body"><h3>${item[0]}</h3><p class="rating">${item[1]}</p><div class="card-foot"><b>${item[2]}</b></div></div></article>`).join("");

const itineraries = {
 Ooty:[["Botanical Garden","Ooty Lake","Town market"],["Doddabetta Peak","Tea factory","Rose Garden"],["Pykara Lake","Pykara Waterfalls","Relax at a local cafe"]],
 Munnar:[["Tea Museum","Tea garden viewpoint","Munnar town"],["Mattupetty Dam","Echo Point","Kundala Lake"],["Eravikulam area","Spice garden","Sunset viewpoint"]],
 Manali:[["Hadimba Temple","Old Manali","Manu Temple"],["Solang Valley","Mountain viewpoints","Local market"],["Naggar Castle","Riverside walk","Cafe evening"]],
 Kerala:[["Fort Kochi","Chinese fishing nets","Marine Drive"],["Alleppey backwater cruise","Local Kerala lunch","Beach evening"],["Local sightseeing","Shopping","Relaxed evening"]]
};

$("makePlan").addEventListener("click",()=>{
 const destination=$("planDestination").value, days=Math.max(1,Math.min(7,Number($("planDays").value)||1)), style=$("travelStyle").value, plan=itineraries[destination];
 $("itineraryResult").innerHTML=`<div class="result-icon">✦</div><h2>${days}-day ${destination} plan</h2><p>${style} travel · Suggested itinerary</p>`+Array.from({length:days},(_,i)=>`<h3>Day ${i+1}</h3><ul>${plan[i%plan.length].map(x=>`<li>${x}</li>`).join("")}</ul>`).join("");
});

$("swapRoute").addEventListener("click",()=>{const a=$("source"),b=$("destination");[a.value,b.value]=[b.value,a.value];});
$("searchTransport").addEventListener("click",()=>{
 const from=$("source").value.trim(),to=$("destination").value.trim();
 if(!from||!to){$("transportResults").textContent="Please enter both source and destination.";return;}

 const qFrom=encodeURIComponent(from),qTo=encodeURIComponent(to);
 $("transportResults").innerHTML=`<h3>${from} → ${to}</h3>
 <div class="transport-option"><div><b>🚌 Bus</b><small>Check operators, routes, fares and seats.</small></div><a href="https://www.redbus.in/" target="_blank" rel="noopener">Check buses ↗</a></div>
 <div class="transport-option"><div><b>🚆 Train</b><small>Check train schedules and seat availability.</small></div><a href="https://www.irctc.co.in/" target="_blank" rel="noopener">Check trains ↗</a></div>
 <div class="transport-option"><div><b>🚕 Taxi / road route</b><small>View road directions and estimated distance.</small></div><a href="https://www.google.com/maps/dir/${qFrom}/${qTo}/" target="_blank" rel="noopener">View route ↗</a></div>`;
});

function updateBudget(){
 const inputs=[...document.querySelectorAll(".budget-input")], names=["Transport","Accommodation","Food","Sightseeing","Other expenses"];
 const values=inputs.map(input=>Math.max(0,Number(input.value)||0)),total=values.reduce((a,b)=>a+b,0);
 $("budgetTotal").textContent="₹"+total.toLocaleString("en-IN");
 $("budgetBreakdown").innerHTML=names.map((name,i)=>`${name}: ₹${values[i].toLocaleString("en-IN")}`).join("<br>");
}

document.querySelectorAll(".budget-input").forEach(input=>input.addEventListener("input",updateBudget));
const today=new Date(), localDate=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
$("homeDate").value=localDate;$("transportDate").value=localDate;
renderPlaces("Ooty");renderFood("Kerala");updateBudget();
