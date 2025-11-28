var inputGram = document.getElementById("emas-gram");
var tombol = document.getElementById("hitung");
var hasil = document.getElementById("hasil");
var historyList = document.getElementById("history");

var hargaEmasRupiah = 1100000;


function muatHistory() {
    var data = localStorage.getItem("zakatHistory");
    var array = data ? JSON.parse(data) : [];
    
    historyList.innerHTML = "";
    

    for (var i = 0; i < array.length; i++) {
        var li = document.createElement("li");
        li.textContent = array[i];
        historyList.appendChild(li);
    }
}


function simpanHistory(text) {
    var data = localStorage.getItem("zakatHistory");
    var array = data ? JSON.parse(data) : [];
    
    array.unshift(text);
    
    if (array.length > 10) array.pop();
    localStorage.setItem("zakatHistory", JSON.stringify(array));
    
    muatHistory();
}

tombol.addEventListener("click", function() {
    var emas = parseFloat(inputGram.value);
    var nisab = 85;

    if (isNaN(emas) || emas <= 0) {
        hasil.textContent = "Masukkin yang bener mas!!";
        return;
    }


    if (emas < nisab) {
        hasil.textContent = "Belum wajib zakat";
        simpanHistory("Emas " + emas + " Kurang mas!");
    } else {
        var zakat = emas * 0.025;
        var rupiah = zakat * hargaEmasRupiah;
        hasil.textContent = 
            "Zakat anda " + zakat + " gram / Rp. " + rupiah;
        simpanHistory(
            "Zakat Emas " + emas + " gram adalah " + zakat + "gram / Rp. " + rupiah );
    }

    inputGram.value = "";
});

muatHistory();