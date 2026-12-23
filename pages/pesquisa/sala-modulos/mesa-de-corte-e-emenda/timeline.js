
/* Mesa de Corte e Emenda — timeline: ordem dos pedaços carregados */
Mesa.ordem = function () {
  return Object.keys(Mesa.blobs).map(Number).sort(function (a, b) { return a - b; });
};
