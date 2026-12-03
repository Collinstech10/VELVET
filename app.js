const campaigns = [
  {id:1,title:"Help little minds stay in school",category:"Education",raised:485000,goal:750000,donors:128,days:12,description:"Every child deserves the chance to learn, dream, and build a brighter future. This campaign supports school supplies, books, uniforms, and learning materials for children from low-income families.",image:"https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",featured:true},
  {id:2,title:"Care and comfort for children",category:"Health",raised:920000,goal:1500000,donors:214,days:18,description:"Help provide essential care, medical supplies, and moments of comfort for children receiving treatment. Your support helps families focus on what matters most.",image:"https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=85"},
  {id:3,title:"Clean water for every community",category:"Community",raised:310000,goal:500000,donors:86,days:9,description:"Access to clean water changes everything. Help communities improve access to safe drinking water and create healthier, more sustainable futures.",image:"https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1000&q=85"},
  {id:4,title:"A fresh start for young creators",category:"Education",raised:175000,goal:400000,donors:52,days:21,description:"Give young people access to practical learning resources, mentorship, and creative tools that help turn their ideas into real opportunities.",image:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85"},
  {id:5,title:"Support families through difficult times",category:"Community",raised:680000,goal:1000000,donors:173,days:7,description:"A little support can help a family get through a difficult season. Contributions go toward food essentials and basic household needs for families who need a hand.",image:"https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1000&q=85"},
  {id:6,title:"Better health, stronger futures",category:"Health",raised:255000,goal:600000,donors:74,days:15,description:"Help make basic health resources and community wellness support more accessible. Together, we can build stronger, healthier neighbourhoods.",image:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"}
];

const grid = document.getElementById("campaignGrid");
const modal = document.getElementById("campaignModal");
const modalContent = document.getElementById("modalContent");
const searchInput = document.getElementById("campaignSearch");
const emptyState = document.getElementById("emptyState");
let activeFilter = "All";
let selectedAmount = 5000;
let selectedCampaign = null;
let showAll = false;
let toastTimer;

const naira = amount => new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(amount);
const percent = item => Math.min(100,Math.round(item.raised/item.goal*100));
function renderCampaigns(){
  const query = searchInput.value.trim().toLowerCase();
  const filtered = campaigns.filter(c => (activeFilter==="All" || c.category===activeFilter) && (c.title.toLowerCase().includes(query)||c.description.toLowerCase().includes(query)||c.category.toLowerCase().includes(query)));
  document.getElementById("allCount").textContent = campaigns.length;
  const visible = showAll ? filtered : filtered.slice(0,3);
  grid.innerHTML = visible.map(c=>`
    <article class="campaign-card" tabindex="0" role="button" aria-label="View ${c.title}" data-id="${c.id}">
      <div class="card-image" style="background-image:url('${c.image}')"><span class="card-tag">${c.category}</span></div>
      <div class="card-body"><h3>${c.title}</h3><p>${c.description.slice(0,92)}...</p>
        <div class="progress-track"><div class="progress-fill" style="width:${percent(c)}%"></div></div>
        <div class="card-stats"><span><strong>${naira(c.raised)}</strong> raised</span><span>${percent(c)}%</span></div>
        <div class="card-footer"><span class="donor-count">${c.donors} supporters · ${c.days} days left</span><span class="card-open">View details ↗</span></div>
      </div>
    </article>`).join("");
  emptyState.classList.toggle("hidden",filtered.length!==0);
  document.getElementById("showAllBtn").classList.toggle("hidden",filtered.length<=3);
  document.getElementById("showAllBtn").innerHTML = showAll ? 'Show fewer <span>↑</span>' : 'View all campaigns <span>→</span>';
}
function openCampaign(id){
  selectedCampaign = campaigns.find(c=>c.id===Number(id));
  if(!selectedCampaign)return;
  const c=selectedCampaign;
  selectedAmount=5000;
  modalContent.innerHTML=`
    <div class="modal-cover" style="background-image:url('${c.image}')"></div>
    <div class="modal-category">${c.category} · ${c.days} days left</div>
    <h2 id="modalTitle">${c.title}</h2>
    <p class="modal-description">${c.description}</p>
    <div class="modal-progress"><div class="progress-track"><div class="progress-fill" style="width:${percent(c)}%"></div></div><div class="card-stats"><span><strong>${naira(c.raised)}</strong> raised of ${naira(c.goal)}</span><span><strong>${percent(c)}%</strong></span></div></div>
    <div class="card-stats"><span>${c.donors} supporters</span><span>Campaign #GH${String(c.id).padStart(4,"0")}</span></div>
    <div class="modal-actions"><button class="button button-green" id="jumpDonate">Support this cause <span>♡</span></button><button class="button button-outline" id="shareCampaign">Share ↗</button></div>
    <form class="donation-form" id="donationForm"><h3>Make a contribution</h3><p>Choose an amount to see how the donation experience works.</p>
      <span class="form-label">Select an amount</span><div class="amount-options">${[1000,2500,5000,10000].map(n=>`<button type="button" class="amount-option ${n===selectedAmount?'selected':''}" data-amount="${n}">${naira(n)}</button>`).join("")}</div>
      <label class="form-label" for="customAmount">Or enter a custom amount (₦)</label><input class="form-input" id="customAmount" type="number" min="100" step="100" placeholder="e.g. 15000">
      <label class="form-label" for="donorName">Your name</label><input class="form-input" id="donorName" required maxlength="70" placeholder="Enter your name">
      <label class="form-label" for="donorEmail">Email address</label><input class="form-input" id="donorEmail" type="email" required placeholder="you@example.com">
      <button class="button button-green" type="submit">Continue with ${naira(selectedAmount)} <span>→</span></button>
      <div class="transfer-details">
      <div class="transfer-heading"><span class="transfer-icon">₦</span><div><strong>Pay by bank transfer</strong><small>Send your contribution to this account</small></div></div>
      <div class="transfer-row"><span>Bank</span><strong>Moniepoint</strong></div>
      <div class="transfer-row"><span>Account number</span><strong>8134717670 <button type="button" class="copy-account" id="copyAccount">Copy</button></strong></div>
      <div class="transfer-row"><span>Account name</span><strong>Ayobamidele Eniola</strong></div>
      <p class="transfer-warning">Please confirm the account name and details before sending money. This frontend demo cannot verify transfers or automatically update campaign totals.</p>
    </div>
    <div class="demo-notice">Transfer instructions are displayed for demonstration. No payment verification is connected.</div>
    </form>`;
  modal.classList.remove("hidden");
  document.body.style.overflow="hidden";
  document.getElementById("jumpDonate").addEventListener("click",()=>document.getElementById("donationForm").scrollIntoView({behavior:"smooth",block:"start"}));
  document.getElementById("shareCampaign").addEventListener("click",()=>share(c));
  document.querySelectorAll(".amount-option").forEach(btn=>btn.addEventListener("click",()=>{
    selectedAmount=Number(btn.dataset.amount);document.querySelectorAll(".amount-option").forEach(b=>b.classList.toggle("selected",b===btn));updateDonationButton();
  }));
  document.getElementById("customAmount").addEventListener("input",e=>{if(e.target.value){selectedAmount=Math.max(0,Number(e.target.value));document.querySelectorAll(".amount-option").forEach(b=>b.classList.remove("selected"));updateDonationButton();}});
  document.getElementById("copyAccount").addEventListener("click",async()=>{
    try {
      await navigator.clipboard.writeText("8134717670");
      showToast("Account number copied.");
    } catch {
      showToast("Please copy the account number manually.");
    }
  });
  document.getElementById("donationForm").addEventListener("submit",e=>{
    e.preventDefault();
    const amount=Number(document.getElementById("customAmount").value)||selectedAmount;
    if(amount<100){showToast("Please enter at least ₦100.");return;}
    showToast("Thanks for your interest! Payments are not enabled in this demo.");
  });
}
function updateDonationButton(){const btn=document.querySelector("#donationForm button[type=submit]");if(btn)btn.innerHTML=`Continue with ${naira(selectedAmount)} <span>→</span>`;}
async function share(c){
  const data={title:`GiveHope — ${c.title}`,text:`Support this cause on GiveHope: ${c.title}`,url:location.href.split("#")[0]+`#campaigns`};
  try{if(navigator.share)await navigator.share(data);else if(navigator.clipboard){await navigator.clipboard.writeText(`${data.text}\n${data.url}`);showToast("Campaign details copied to clipboard.");}else showToast("Share is not available in this browser.");}catch(e){if(e.name!=="AbortError")showToast("Unable to share right now.");}
}
function closeModal(){modal.classList.add("hidden");document.body.style.overflow="";}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),3200);}

grid.addEventListener("click",e=>{const card=e.target.closest(".campaign-card");if(card)openCampaign(card.dataset.id);});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("campaign-card")){e.preventDefault();openCampaign(e.target.dataset.id);}});
document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.filter;showAll=false;document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b===btn));renderCampaigns();}));
searchInput.addEventListener("input",()=>{showAll=true;renderCampaigns();});
document.getElementById("clearFilters").addEventListener("click",()=>{activeFilter="All";searchInput.value="";showAll=false;document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b.dataset.filter==="All"));renderCampaigns();});
document.getElementById("showAllBtn").addEventListener("click",()=>{showAll=!showAll;renderCampaigns();});
document.getElementById("closeModal").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
const menuToggle=document.getElementById("menuToggle"),mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
renderCampaigns();
