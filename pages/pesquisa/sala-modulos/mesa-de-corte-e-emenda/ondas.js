
/* Mesa de Corte e Emenda — ondas: marca visual simples do pedaço carregado */
Mesa.desenharOnda = function (n) {
  var c = document.getElementById('onda' + n);
  if (!c) return;
  var ctx = c.getContext('2d');
  ctx.fillStyle = '#10283f'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = '#c9a227';
  for (var x = 0; x < c.width; x += 6) {
    var h = 8 + Math.abs(Math.sin(x / 23 + n)) * 32;
    ctx.fillRect(x, (c.height - h) / 2, 3, h);
  }
};
