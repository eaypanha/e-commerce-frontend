// 🔍 Live search filter
    document.getElementById("searchInput").addEventListener("keyup", function() {
      const searchValue = this.value.toLowerCase();
      const products = document.querySelectorAll(".product-card");
      products.forEach(product => {
        const title = product.querySelector(".card-title").textContent.toLowerCase();
        product.parentElement.style.display = title.includes(searchValue) ? "block" : "none";
      });
    });

    // 🖼️ Click logo to show full-size image
    document.getElementById("logo").addEventListener("click", function(e) {
      e.preventDefault();
      const imgSrc = this.querySelector("img").src;
      const popup = window.open("", "logoPopup", "width=500,height=500");
      popup.document.write(`<img src="${imgSrc}" style="width:100%; height:100%; object-fit:contain;">`);
    });