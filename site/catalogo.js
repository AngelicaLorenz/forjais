(() => {
  const AMBIENTES = {
    jantar: {
      rotulo: "Jantar e cozinha",
      pecas: [
        {
          id: "mesa-jantar-x",
          nome: "Mesa de jantar base em X",
          resumo: "Base central em aço e tampo de madeira sob medida",
          desc: "Estrutura central em aço preto com tampo de madeira na largura do espaço.",
          foto: "assets/img/mesa-jantar-x.webp",
          alt: "Mesa de jantar industrial com base de aço em X e tampo de madeira",
        },
        {
          id: "mesa-jantar-bancos",
          nome: "Mesa com dois bancos",
          resumo: "Pés retangulares em aço com bancos que encaixam sob o tampo",
          desc: "Tampo de madeira e bancos na mesma estrutura metálica, fáceis de recolher.",
          foto: "assets/img/mesa-jantar-bancos.webp",
          alt: "Mesa de jantar industrial com dois bancos de aço e madeira",
        },
        {
          id: "ilha-cozinha",
          nome: "Ilha de cozinha",
          resumo: "Bancada central com prateleira inferior em madeira",
          desc: "Estrutura soldada em perfil retangular com prateleira baixa ampla para louças.",
          foto: "assets/img/ilha-cozinha.webp",
          alt: "Ilha de cozinha industrial em aço preto com tampo e prateleira de madeira",
        },
      ],
    },
    sala: {
      rotulo: "Sala e estantes",
      pecas: [
        {
          id: "estante-tv",
          nome: "Estante de TV",
          resumo: "Do piso ao teto com nichos abertos e armários inferiores",
          desc: "Feita na largura da parede, unindo painel de TV, prateleiras e módulos fechados.",
          foto: "assets/img/estante-tv.webp",
          alt: "Estante industrial de TV do piso ao teto em aço preto e madeira",
        },
        {
          id: "aparador-tela",
          nome: "Aparador com tela metálica",
          resumo: "Quatro portas em tela expandida e prateleiras internas",
          desc: "Buffet com ventilação e leveza visual nas portas de tela, mantendo louças protegidas.",
          foto: "assets/img/aparador-tela.webp",
          alt: "Aparador industrial com quatro portas de tela metálica e tampo de madeira",
        },
        {
          id: "estante-dupla",
          nome: "Estante dupla",
          resumo: "Prateleiras abertas com contraventamento em X atrás",
          desc: "Cinco níveis de apoio para sala ou escritório, com rigidez estrutural garantida pelo aço.",
          foto: "assets/img/estante-dupla.webp",
          alt: "Estante dupla industrial com estrutura de aço preto e prateleiras de madeira",
        },
      ],
    },
    gourmet: {
      rotulo: "Área gourmet",
      pecas: [
        {
          id: "bistro-seis-lugares",
          nome: "Mesa bistrô alta",
          resumo: "Mesa alta com barra para os pés e banquetas com encosto",
          desc: "Pensada para decks, varandas e churrasqueiras, com altura confortável e circulação livre.",
          foto: "assets/img/bistro-seis-lugares.webp",
          alt: "Mesa bistrô alta industrial com banquetas em deck gourmet",
        },
        {
          id: "bistro-oval",
          nome: "Mesa alta oval",
          resumo: "Tampo alongado de cantos suaves sobre base trapezoidal",
          desc: "O formato oval facilita a circulação em varandas estreitas sem quinas vivas.",
          foto: "assets/img/bistro-oval.webp",
          alt: "Mesa alta oval de madeira e aço com banquetas em varanda",
        },
        {
          id: "bistro-redonda",
          nome: "Mesa bistrô redonda",
          resumo: "Base central cruzada em aço com aro de apoio",
          desc: "Conjunto compacto para cantos gourmet e varandas, estável e leve no visual.",
          foto: "assets/img/bistro-redonda.webp",
          alt: "Mesa bistrô redonda de madeira com base em aço e quatro banquetas",
        },
      ],
    },
    escritorio: {
      rotulo: "Escritório e quarto",
      pecas: [
        {
          id: "escrivaninha-home",
          nome: "Home office industrial",
          resumo: "Escrivaninha de linha limpa e estante com armário",
          desc: "Tampo firme para trabalho diário acompanhado de estante sob medida para organização.",
          foto: "assets/img/escrivaninha-home.webp",
          alt: "Escrivaninha industrial e estante de aço e madeira em home office",
        },
        {
          id: "estacao-corporativa",
          nome: "Estação corporativa",
          resumo: "Mesa ampla compartilhada com módulos de arquivo",
          desc: "Mobiliário sob medida para estúdios e escritórios que precisam aproveitar cada metro.",
          foto: "assets/img/estacao-corporativa.webp",
          alt: "Estação de trabalho industrial em aço e madeira para escritório",
        },
        {
          id: "cama-industrial",
          nome: "Cama casal industrial",
          resumo: "Cabeceira emoldurada em aço com mesa de cabeceira",
          desc: "Estrutura rígida sem folgas, levando o calor da madeira e o traço do aço para o quarto.",
          foto: "assets/img/cama-industrial.webp",
          alt: "Cama de casal industrial com moldura de aço preto, madeira e mesa de cabeceira",
        },
      ],
    },
  };

  const abas = [...document.querySelectorAll(".ambiente-aba")];
  const fotoEl = document.getElementById("catalogo-foto");
  const ambEl = document.getElementById("catalogo-ambiente");
  const titEl = document.getElementById("catalogo-titulo");
  const descEl = document.getElementById("catalogo-desc");
  const listaEl = document.getElementById("catalogo-lista");
  const orcarBtn = document.getElementById("catalogo-orcar");
  const selectPeca = document.getElementById("f-peca");

  if (!abas.length || !fotoEl || !listaEl) return;

  let ambAtual = "jantar";
  let pecaAtual = AMBIENTES.jantar.pecas[0];

  function mostrarPeca(peca) {
    pecaAtual = peca;
    if (fotoEl.getAttribute("src") !== peca.foto) {
      fotoEl.classList.add("trocando");
      const preload = new Image();
      preload.onload = () => {
        fotoEl.src = peca.foto;
        fotoEl.alt = peca.alt;
        fotoEl.classList.remove("trocando");
      };
      preload.onerror = () => {
        fotoEl.src = peca.foto;
        fotoEl.alt = peca.alt;
        fotoEl.classList.remove("trocando");
      };
      preload.src = peca.foto;
    }
    if (ambEl) ambEl.textContent = AMBIENTES[ambAtual].rotulo;
    if (titEl) titEl.textContent = peca.nome;
    if (descEl) descEl.textContent = peca.desc;
    if (orcarBtn) orcarBtn.dataset.peca = peca.id;

    listaEl.querySelectorAll(".peca-botao").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.peca === peca.id));
    });
  }

  function renderAmbiente(chave) {
    const grupo = AMBIENTES[chave];
    if (!grupo) return;
    ambAtual = chave;
    abas.forEach((aba) => {
      aba.setAttribute("aria-selected", String(aba.dataset.ambiente === chave));
    });

    listaEl.replaceChildren();
    grupo.pecas.forEach((peca, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "peca-botao";
      btn.dataset.peca = peca.id;
      btn.setAttribute("aria-pressed", String(idx === 0));

      const nome = document.createElement("span");
      nome.className = "peca-nome";
      nome.textContent = peca.nome;

      const resumo = document.createElement("span");
      resumo.className = "peca-resumo";
      resumo.textContent = peca.resumo;

      btn.append(nome, resumo);
      btn.addEventListener("click", () => mostrarPeca(peca));
      li.append(btn);
      listaEl.append(li);
    });

    mostrarPeca(grupo.pecas[0]);
  }

  abas.forEach((aba) => {
    aba.addEventListener("click", () => renderAmbiente(aba.dataset.ambiente));
  });

  listaEl.querySelectorAll(".peca-botao").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = AMBIENTES[ambAtual].pecas.find((x) => x.id === btn.dataset.peca);
      if (p) mostrarPeca(p);
    });
  });

  if (orcarBtn) {
    orcarBtn.addEventListener("click", () => {
      if (selectPeca && pecaAtual) {
        selectPeca.value = pecaAtual.id;
        selectPeca.dispatchEvent(new Event("change", { bubbles: true }));
        if (typeof window.atualizarSeletores === "function") {
          window.atualizarSeletores();
        }
      }
      const destino = document.getElementById("visita");
      if (destino) destino.scrollIntoView({ behavior: "smooth", block: "start" });
      const campoNome = document.getElementById("f-nome");
      if (campoNome) setTimeout(() => campoNome.focus({ preventScroll: true }), 450);
    });
  }
})();
