//Tóth-Mikita Szabolcs 12/D
const Url = "https://hexarate.paikama.co/api/rates/HUF/";
const gomb = document.getElementById("atvaltas");
const huf = document.getElementById("huf");
const masik = document.getElementById("masik");
const valuta = document.getElementById("valuta");

gomb.addEventListener("click", atvalt);

function atvalt() {
  const kivalasztott = valuta.value;
  const osszeg = huf.value;

  const url = Url + kivalasztott + "/latest";
  console.log(url)

  fetch(url)
    .then(response => response.json())
    .then(data => {

      const arfolyam = data.data.mid;
      const atvaltOsszeg = osszeg * arfolyam;
      masik.value = atvaltOsszeg.toFixed(2);
    })
    .catch(err => {
      console.error(err);
      alert("Hiba történt az átváltásnál.");
    });
}