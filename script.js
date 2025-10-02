function exploreCatalog() {
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
}

const form = document.getElementById("waitlist-form");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const fabric = form.fabric.value.trim();
  const outfit = form.outfit.value.trim();
  if (!name || !email || !fabric || !outfit) return alert("Fill all fields!");
  const scriptURL = "YOUR_GOOGLE_APPS_SCRIPT_URL";
  try {
    const response = await fetch(scriptURL,{method:"POST",body:new FormData(form)});
    if(response.ok){ alert("✅ Joined waitlist!"); form.reset(); }
    else alert("❌ Something went wrong!");
  } catch(err){ console.error(err); alert("❌ Network error"); }
});

// Add to Waitlist
document.querySelectorAll(".waitlist-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const outfitName = btn.closest(".item").dataset.outfit;
    form.outfit.value = outfitName;
    document.getElementById("contact").scrollIntoView({behavior:"smooth"});
  });
});

// Category Filter for catalog
document.querySelectorAll(".category-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const cat = btn.dataset.category;
    document.querySelectorAll(".catalog-carousel .item").forEach(item=>{
      if(cat==="all" || item.dataset.category===cat) item.style.display="block";
      else item.style.display="none";
    });
  });
});

// Category Filter for accessories
document.querySelectorAll(".accessory-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const cat = btn.dataset.category;
    document.querySelectorAll(".accessories-carousel .item").forEach(item=>{
      if(cat==="all" || item.dataset.category===cat) item.style.display="block";
      else item.style.display="none";
    });
  });
});

// Carousel navigation
document.querySelectorAll(".carousel-wrapper").forEach(wrapper=>{
  const carousel = wrapper.querySelector(".carousel");
  const left = wrapper.querySelector(".carousel-arrow.left");
  const right = wrapper.querySelector(".carousel-arrow.right");
  const scrollAmt = 280;
  left.addEventListener("click",()=>{carousel.scrollBy({left:-scrollAmt,behavior:"smooth"});});
  right.addEventListener("click",()=>{carousel.scrollBy({left:scrollAmt,behavior:"smooth"});});
});

// Quick View Multi-Image
document.querySelectorAll(".item img, .item h3").forEach(elem=>{
  elem.addEventListener("click",()=>{
    const parent = elem.closest(".item");
    const images = JSON.parse(parent.dataset.images || '[]');
    const outfitName = parent.dataset.outfit;
    const desc = parent.dataset.description || "";

    const overlay = document.createElement("div");
    overlay.classList.add("quickview-overlay");

    let imgHTML = images.map((src,i)=>`<img src="${src}" data-index="${i}">`).join("");
    overlay.innerHTML = `
      <div class="quickview-popup">
        <span class="quickview-close">&times;</span>
        <img src="${images[0]}" class="main-image">
        <div class="quickview-images">${imgHTML}</div>
        <h3>${outfitName}</h3>
        <p>${desc}</p>
        <button class="quickview-waitlist-btn">Add to Waitlist</button>
      </div>
    `;
    document.body.appendChild(overlay);

    const mainImg = overlay.querySelector(".main-image");
    overlay.querySelectorAll(".quickview-images img").forEach(imgThumb=>{
      imgThumb.addEventListener("click",()=> mainImg.src = imgThumb.src);
    });

    overlay.querySelector(".quickview-close").addEventListener("click",()=> overlay.remove());
    overlay.addEventListener("click",(e)=>{if(e.target===overlay) overlay.remove();});
    overlay.querySelector(".quickview-waitlist-btn").addEventListener("click",()=>{
      form.outfit.value = outfitName;
      document.getElementById("contact").scrollIntoView({behavior:"smooth"});
      overlay.remove();
    });
  });
});
