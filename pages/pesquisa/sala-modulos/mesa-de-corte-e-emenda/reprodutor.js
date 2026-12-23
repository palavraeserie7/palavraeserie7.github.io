
/* Mesa de Corte e Emenda — reprodutor: carregar/refazer pedaço e ouvir emenda */
(function () {
  for (var i = 1; i <= Mesa.total; i++) (function (n) {
    document.getElementById('arq' + n).addEventListener('change', function (e) {
      var f = e.target.files[0];
      if (!f) return;
      Mesa.blobs[n] = f;
      if (Mesa.urls[n]) URL.revokeObjectURL(Mesa.urls[n]);
      Mesa.urls[n] = URL.createObjectURL(f);
      document.getElementById('jan' + n).src = Mesa.urls[n];
      document.getElementById('det' + n).open = true;
      var b = document.getElementById('baixar' + n);
      b.href = Mesa.urls[n]; b.hidden = false;
      Mesa.desenharOnda(n);
    });
    document.getElementById('emenda' + n).addEventListener('click', function () {
      var v = document.getElementById('jan' + n), w = document.getElementById('jan' + (n + 1));
      if (!v.src) { alert('Carrega primeiro o Pedaço ' + n); return; }
      v.currentTime = Math.max(0, (v.duration || 6) - 3);
      v.play();
      v.onended = function () {
        if (w && w.src) {
          document.getElementById('det' + (n + 1)).open = true;
          w.currentTime = 0; w.play();
          setTimeout(function () { w.pause(); }, 3000);
        }
      };
    });
  })(i);
})();
