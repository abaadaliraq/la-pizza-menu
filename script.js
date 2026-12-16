// كل صنف: [الاسم عربي, English, الوصف, Description, السعر, اسم ملف الصورة اختياري]
// الأسعار تجريبية، غيّرها بأسعاركم
const menu = [
 {ar:"فطور البوفيه", en:"Breakfast Buffet", cover:"buffet.jpg", items:[
  ["بوفيه الكبار","Adult Buffet","بوفيه فطور مفتوح","Open breakfast buffet",15000],
  ["بوفيه الأطفال","Kids Buffet","للأطفال","For children",8000]]},
 {ar:"السلطات", en:"Salads", cover:"salad.jpg", items:[
  ["سلطة سيزر","Caesar Salad","خس، دجاج، بارميزان","Lettuce, chicken, parmesan",7000],
  ["سلطة يونانية","Greek Salad","خضار، زيتون، جبنة فيتا","Vegetables, olives, feta",6000],
  ["فتوش","Fattoush","خضار وخبز محمص ودبس رمان","Vegetables, toasted bread, pomegranate",5000]]},
 {ar:"المقبلات الباردة", en:"Cold Appetizers", cover:"cold-apatiser.jpg", items:[
  ["حمص","Hummus","حمص وطحينية وزيت زيتون","Chickpeas, tahini, olive oil",4000],
  ["متبل","Moutabal","باذنجان مشوي وطحينية","Smoked eggplant, tahini",4000],
  ["ورق عنب","Vine Leaves","محشي بالرز","Stuffed with rice",5000]]},
 {ar:"المقبلات الحارة", en:"Hot Appetizers", cover:"hot-apatizers.jpg", items:[
  ["بطاطا مقلية","French Fries","مقرمشة","Crispy",4000],
  ["أجنحة دجاج","Chicken Wings","بصلصة الباربكيو","BBQ sauce",8000],
  ["أصابع موزاريلا","Mozzarella Sticks","مع صلصة الطماطم","With tomato dip",6000]]},
 {ar:"الأطباق الرئيسية", en:"Main Dishes", cover:"main-section.jpg", items:[
  ["ستيك لحم","Beef Steak","مع خضار مشوية","With grilled vegetables",22000],
  ["دجاج مشوي","Grilled Chicken","مع رز أو بطاطا","With rice or potatoes",14000],
  ["سمك سلمون","Salmon","بصلصة الليمون","Lemon sauce",20000]]},
 {ar:"البيتزا", en:"Pizza", cover:"pizza.jpg", items:[
  ["مارغريتا","Margherita","طماطم، موزاريلا، ريحان","Tomato, mozzarella, basil",9000],
  ["بيبروني","Pepperoni","ببروني لحم وموزاريلا","Beef pepperoni, mozzarella",11000],
  ["خضار","Vegetarian","فلفل، فطر، زيتون","Peppers, mushroom, olives",10000]]},
 {ar:"الباستا", en:"Pasta", cover:"pasta.jpg", items:[
  ["ألفريدو","Alfredo","دجاج وفطر بصلصة الكريمة","Chicken, mushroom, cream",11000],
  ["بولونيز","Bolognese","لحم مفروم وطماطم","Minced beef, tomato",11000],
  ["أرابياتا","Arrabbiata","صلصة طماطم حارة","Spicy tomato sauce",9000]]},
 {ar:"الحلويات", en:"Desserts", cover:"desert.jpg", items:[
  ["كيك الشوكولاتة","Chocolate Cake","غني بالشوكولاتة","Rich chocolate",6000],
  ["تشيز كيك","Cheesecake","مع التوت","With berries",6000],
  ["تيراميسو","Tiramisu","بالقهوة","Coffee flavoured",7000]]},
 {ar:"المشروبات", en:"Drinks", cover:"drinks.jpg", items:[
  ["برتقال","Orange","طازج","Fresh",4000],
  ["ليمون ونعناع","Lemon Mint","منعش","Refreshing",4000],
  ["مانگو","Mango","طازج","Fresh",5000]]},
 {ar:"الأراكيل", en:"Shisha", cover:"shesha.jpg", items:[
  ["تفاحتين","Double Apple","النكهة الكلاسيكية","The classic flavour",10000],
  ["ليمون ونعناع","Lemon Mint","باردة","Cool",10000],
  ["عنب","Grape","حلوة","Sweet",10000]]}
];


let lang = "en";
const $ = selector => document.querySelector(selector);
function card(d, i, cover) {
  const src = "img/" + (d[5] || cover);
  return `<article>
    <div class="pic">${src ? `<img src="${src}" alt="" loading="lazy">` : ""}</div>
    <div class="body"><h3>${d[i]}</h3><p>${d[i+2]}</p>
    <div class="price">${d[4].toLocaleString("en-US")} <small>${i ? "IQD" : "د.ع"}</small></div></div>
  </article>`;
}


const wheel = $("#wheel");
const rotor = $("#rotor");
const mobile = matchMedia("(max-width: 820px)");
const total = menu.length;
const step = 360 / total;
const wrap = n => (n % total + total) % total;
let position = 5;
let drag = null;
const angle = (step / 2 - 1) * Math.PI / 180;
function point(r,sign) {
  return [r*Math.cos(angle), sign*r*Math.sin(angle)].join(" ");
}
const outline = `M${point(215,-1)} L${point(400,-1)} A400 400 0 0 1 ${point(400,1)} L${point(215,1)} A215 215 0 0 0 ${point(215,-1)}Z`;
$("#sector").setAttribute("d",outline);
rotor.innerHTML = menu.map((category,n) => {
  const photo = category.cover;
  return `<g transform="rotate(${step*n})" data-index="${n}">
    <image href="img/${photo}" x="204" y="-118" width="197" height="236"
      preserveAspectRatio="xMidYMid slice" clip-path="url(#cut)"/>
    <path d="${outline}" fill="transparent"/>
  </g>`;
}).join("");

function rotate(n) {
  rotor.style.transform = "rotate("+(-step*n)+"deg)";
}
function render() {
  const index = wrap(position);
  const category = menu[index];
  const en = lang === "en";
  document.documentElement.lang = lang;
  document.documentElement.dir = en ? "ltr" : "rtl";
  document.title = en ? "La Pizza | Menu" : "La Pizza | القائمة";
  $("#lang").textContent = en ? "العربية" : "English";
  $("#lang").lang = en ? "ar" : "en";
  $("#prev").ariaLabel = en ? "Previous category" : "القسم السابق";
  $("#next").ariaLabel = en ? "Next category" : "القسم التالي";
  document.querySelectorAll("[data-en]").forEach(el => el.textContent = el.dataset[lang]);
  $("#count").textContent = String(index+1).padStart(2,"0")+"  /  "+total;
  $("h1").textContent = $("h2").textContent = category[lang];
  $("#menu").innerHTML = category.items.map(d => card(d,en ? 1 : 0,category.cover)).join("");
  Array.from(rotor.children).forEach((el,n) => el.classList.toggle("active",n === index));
  rotate(position);
}
function move(delta) {
  position += delta;
  render();
}
function showMenu() {
  if (!mobile.matches) return;
  document.body.classList.add("reading");
  $("#close").focus();
}
function closeMenu() {
  document.body.classList.remove("reading");
  $("#open").focus();
}
$("#open").onclick = showMenu;
$("#close").onclick = closeMenu;
mobile.onchange = closeMenu;
$("#lang").onclick = () => {lang = lang === "en" ? "ar" : "en"; render()};
$("#prev").onclick = () => move(-1);
$("#next").onclick = () => move(1);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") return closeMenu();
  if (document.body.classList.contains("reading")) return;
  if (["ArrowUp","ArrowDown"].includes(e.key)) {
    e.preventDefault();
    move(e.key === "ArrowDown" ? 1 : -1);
  }
});
wheel.onpointerdown = e => {
  if (drag || e.button !== 0) return;
  drag = {id:e.pointerId, y:e.clientY, index:e.target.closest("[data-index]")?.dataset.index};
  wheel.setPointerCapture(e.pointerId);
  rotor.classList.add("dragging");
};
const distance = e => (drag.y-e.clientY)/(wheel.clientHeight*0.24);
wheel.onpointermove = e => {
  if (drag?.id === e.pointerId) rotate(position+distance(e));
};
wheel.onlostpointercapture = () => {
  drag = null;
  rotor.classList.remove("dragging");
  rotate(position);
};
wheel.onpointerup = e => {
  if (drag?.id !== e.pointerId) return;
  const dy = drag.y-e.clientY;
  const delta = distance(e);
  rotor.classList.remove("dragging");
  if (Math.abs(dy) > 14) move(Math.sign(dy)*Math.max(1,Math.round(Math.abs(delta))));
  else if (drag.index != null) {
    const diff = wrap(Number(drag.index)-position+total/2)-total/2;
    if (diff) move(diff);
    else showMenu();
  }
  drag = null;
  rotate(position);
};
let lastScroll = 0;
wheel.addEventListener("wheel", e => {
  if (e.ctrlKey || !e.deltaY) return;
  e.preventDefault();
  if (Date.now()-lastScroll < 380) return;
  lastScroll = Date.now();
  move(Math.sign(e.deltaY));
},{passive:false});
$("#menu").addEventListener("error",e => {
  if (e.target.matches(".pic img")) e.target.remove();
},true);
render();
