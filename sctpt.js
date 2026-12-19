const risultato = document.getElementById("risultato");
const passaggio = document.getElementById("passaggio");

function campiDi(k) {
  return document.querySelectorAll('input[data-k="' + k + '"]');
}

function leggi(k) {
  return campiDi(k)[0].value;
}

function scrivi(k, valore, origine) {
  campiDi(k).forEach(function (el) {
    if (el !== origine) el.value = valore;
  });
  aggiornaEco();
}

function aggiornaEco() {
  document.querySelectorAll("[data-eco]").forEach(function (el) {
    el.textContent = leggi(el.dataset.eco) || "…";
  });
}

// ogni volta che scrivi in un campo, copia il valore nei campi gemelli
document.querySelectorAll("input[data-k]").forEach(function (el) {
  el.addEventListener("input", function () {
    scrivi(el.dataset.k, el.value, el);
  });
});

function calcola() {
  const nomi = ["a", "b", "c", "d"];
  const vuoti = nomi.filter(function (k) {
    return leggi(k) === "";
  });

  passaggio.textContent = "";

  if (vuoti.length !== 1) {
    risultato.textContent = "Lascia vuota esattamente una casella.";
    return;
  }

  const a = parseFloat(leggi("a"));
  const b = parseFloat(leggi("b"));
  const c = parseFloat(leggi("c"));
  const d = parseFloat(leggi("d"));

  let x, testo;
  if (vuoti[0] === "a") { x = (b * c) / d; testo = "(" + b + " × " + c + ") / " + d; }
  if (vuoti[0] === "b") { x = (a * d) / c; testo = "(" + a + " × " + d + ") / " + c; }
  if (vuoti[0] === "c") { x = (a * d) / b; testo = "(" + a + " × " + d + ") / " + b; }
  if (vuoti[0] === "d") { x = (b * c) / a; testo = "(" + b + " × " + c + ") / " + a; }

  if (!isFinite(x)) {
    risultato.textContent = "Impossibile calcolare (divisione per zero).";
    return;
  }

  x = Math.round(x * 100) / 100;
  scrivi(vuoti[0], x, null);
  risultato.textContent = "Risultato: " + x;
  passaggio.textContent = testo + " = " + x;
}

function azzera() {
  document.querySelectorAll("input[data-k]").forEach(function (el) {
    el.value = "";
  });
  risultato.textContent = "";
  passaggio.textContent = "";
  aggiornaEco();
}

function esempio() {
  azzera();
  scrivi("l1", "farina (g)", null);
  scrivi("l2", "persone", null);
  scrivi("a", 200, null);
  scrivi("b", 4, null);
  scrivi("d", 6, null);
  risultato.textContent = "Ora premi Calcola: la casella vuota è quella da trovare.";
}

document.getElementById("calcola").addEventListener("click", calcola);
document.getElementById("azzera").addEventListener("click", azzera);
document.getElementById("esempio").addEventListener("click", esempio);

aggiornaEco();