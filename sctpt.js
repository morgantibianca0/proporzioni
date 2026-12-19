const risultato = document.getElementById("risultato");
const passaggio = document.getElementById("passaggio");

function campiDi(k) {
  return document.querySelectorAll('input[data-k="' + k + '"]');
}

function leggi(k) {
  return campiDi(k)[0].value;
}

function numero(k) {
  return parseFloat(leggi(k).replace(",", "."));
}

function formatta(n) {
  return String(n).replace(".", ",");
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

document.querySelectorAll("input[data-k]").forEach(function (el) {
  el.addEventListener("input", function () {
    scrivi(el.dataset.k, el.value, el);
  });
});

function calcola() {
  const nomi = ["a", "b", "c", "d"];
  const vuoti = nomi.filter(function (k) {
    return leggi(k).trim() === "";
  });

  passaggio.textContent = "";

  if (vuoti.length !== 1) {
    risultato.textContent = "Lascia vuota esattamente una casella.";
    return;
  }

  const a = numero("a");
  const b = numero("b");
  const c = numero("c");
  const d = numero("d");

  let x, testo;
  if (vuoti[0] === "a") { x = (b * c) / d; testo = "(" + formatta(b) + " × " + formatta(c) + ") / " + formatta(d); }
  if (vuoti[0] === "b") { x = (a * d) / c; testo = "(" + formatta(a) + " × " + formatta(d) + ") / " + formatta(c); }
  if (vuoti[0] === "c") { x = (a * d) / b; testo = "(" + formatta(a) + " × " + formatta(d) + ") / " + formatta(b); }
  if (vuoti[0] === "d") { x = (b * c) / a; testo = "(" + formatta(b) + " × " + formatta(c) + ") / " + formatta(a); }

  if (!isFinite(x)) {
    risultato.textContent = "Impossibile calcolare: controlla i numeri (e che non ci sia uno zero da dividere).";
    return;
  }

  x = Math.round(x * 100) / 100;
  scrivi(vuoti[0], formatta(x), null);
  risultato.textContent = "Risultato: " + formatta(x);
  passaggio.textContent = testo + " = " + formatta(x);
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
  scrivi("a", "200", null);
  scrivi("b", "4", null);
  scrivi("d", "6", null);
  risultato.textContent = "Ora premi Calcola: la casella vuota è quella da trovare.";
}

document.getElementById("calcola").addEventListener("click", calcola);
document.getElementById("azzera").addEventListener("click", azzera);
document.getElementById("esempio").addEventListener("click", esempio);

aggiornaEco();