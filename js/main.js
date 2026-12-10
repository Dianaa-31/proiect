// meniu mobil
var buton = document.querySelector(".hamburger");
var meniu = document.querySelector(".nav");

if (buton && meniu) {
  buton.addEventListener("click", function () {
    var deschis = meniu.classList.toggle("deschis");
    buton.setAttribute("aria-expanded", deschis);
  });
}

// filtrare galerie
var galerie = document.querySelector(".galerie");

if (galerie) {
  var figuri = galerie.querySelectorAll("figure");
  var filtre = document.querySelectorAll(".filtru");

  filtre.forEach(function (f) {
    f.addEventListener("click", function () {
      var cat = f.getAttribute("data-filtru");

      filtre.forEach(function (x) {
        x.classList.remove("activ");
      });
      f.classList.add("activ");

      figuri.forEach(function (fig) {
        if (cat === "toate" || fig.getAttribute("data-categorie") === cat) {
          fig.classList.remove("ascuns");
        } else {
          fig.classList.add("ascuns");
        }
      });
    });
  });

  // original / editat
  galerie.querySelectorAll(".btn-original").forEach(function (b) {
    b.addEventListener("click", function () {
      var img = b.closest("figure").querySelector("img");
      if (img.src.indexOf("/editate/") !== -1) {
        img.src = img.src.replace("/editate/", "/originale/");
        b.textContent = "Vezi varianta editată";
      } else {
        img.src = img.src.replace("/originale/", "/editate/");
        b.textContent = "Vezi originalul";
      }
    });
  });

  // lightbox
  var lb = document.getElementById("lightbox");
  var lbImg = lb.querySelector("img");
  var lbText = lb.querySelector("p");
  var curent = 0;
  var vizibile = [];

  function listaVizibile() {
    vizibile = [];
    figuri.forEach(function (fig) {
      if (!fig.classList.contains("ascuns")) {
        vizibile.push(fig);
      }
    });
  }

  function arata(i) {
    var fig = vizibile[i];
    var img = fig.querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbText.textContent = fig.querySelector("figcaption strong").textContent +
      " - " + fig.querySelector(".autor").textContent;
    curent = i;
  }

  function deschide(fig) {
    listaVizibile();
    arata(vizibile.indexOf(fig));
    lb.classList.add("deschis");
  }

  function inchide() {
    lb.classList.remove("deschis");
  }

  function urmatoarea(pas) {
    var i = curent + pas;
    if (i < 0) i = vizibile.length - 1;
    if (i >= vizibile.length) i = 0;
    arata(i);
  }

  figuri.forEach(function (fig) {
    fig.querySelector("img").addEventListener("click", function () {
      deschide(fig);
    });
  });

  lb.querySelector(".lb-inchide").addEventListener("click", inchide);
  lb.querySelector(".lb-stanga").addEventListener("click", function () {
    urmatoarea(-1);
  });
  lb.querySelector(".lb-dreapta").addEventListener("click", function () {
    urmatoarea(1);
  });

  lb.addEventListener("click", function (e) {
    if (e.target === lb) inchide();
  });

  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("deschis")) return;
    if (e.key === "Escape") inchide();
    if (e.key === "ArrowLeft") urmatoarea(-1);
    if (e.key === "ArrowRight") urmatoarea(1);
  });
}

// formular contact
var formular = document.getElementById("formular-contact");

if (formular) {
  formular.addEventListener("submit", function (e) {
    e.preventDefault();

    var nume = document.getElementById("nume");
    var email = document.getElementById("email");
    var mesaj = document.getElementById("mesaj");
    var ok = true;

    document.querySelectorAll(".eroare").forEach(function (el) {
      el.textContent = "";
    });

    if (nume.value.trim() === "") {
      document.getElementById("eroare-nume").textContent = "Te rugăm să completezi numele.";
      ok = false;
    }

    var mailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "") {
      document.getElementById("eroare-email").textContent = "Te rugăm să completezi emailul.";
      ok = false;
    } else if (!mailValid.test(email.value.trim())) {
      document.getElementById("eroare-email").textContent = "Adresa de email nu pare corectă.";
      ok = false;
    }

    if (mesaj.value.trim() === "") {
      document.getElementById("eroare-mesaj").textContent = "Te rugăm să scrii un mesaj.";
      ok = false;
    }

    var raspuns = document.getElementById("mesaj-ok");
    if (ok) {
      raspuns.textContent = "Mulțumim, " + nume.value.trim() + "! Formularul este demonstrativ, mesajul nu a fost trimis.";
      raspuns.classList.add("vizibil");
      formular.reset();
    } else {
      raspuns.classList.remove("vizibil");
    }
  });
}
