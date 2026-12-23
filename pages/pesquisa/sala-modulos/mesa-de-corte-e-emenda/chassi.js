
/* Mesa de Corte e Emenda — chassi: estado e janelas dos pedaços */
window.Mesa = { blobs: {}, urls: {}, total: 8 };
(function () {
  var caixa = document.getElementById('pedacos');
  for (var i = 1; i <= Mesa.total; i++) {
    var d = document.createElement('details');
    d.id = 'det' + i;
    d.innerHTML = '<summary>Pedaço ' + i + ' <a class="btn" id="baixar' + i + '" download="pedaco-' + i + '.mp4" hidden>BAIXAR</a></summary>' +
      '<video id="jan' + i + '" controls></video><canvas class="onda" id="onda' + i + '" width="720" height="48"></canvas>' +
      '<div><label>Carregar / refazer este pedaço: <input type="file" accept="video/*" id="arq' + i + '"></label>' +
      '<button id="emenda' + i + '">OUVIR EMENDA COM O SEGUINTE</button></div>';
    caixa.appendChild(d);
  }
})();
