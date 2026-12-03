/* ===== DADOS =====
   Todo o conteúdo da viagem fica aqui. Para mudar o roteiro, edite só este arquivo;
   o desenho da página fica em app.js.
   photos: lista de chaves de PHOTOS (mais de uma vira carrossel).
   ll: [latitude, longitude] da parada, usada no mapa do dia. */
const TRIP = {
  tz: "America/Argentina/Buenos_Aires",
  currency: "R$",   // moeda dos valores em "price"
  // O Pleno Madero é o antigo Own Madero: algumas reservas ainda usam o nome antigo.
  hotel: { name: "Pleno Madero", aka: "antigo Own Madero", address: "Azopardo 419, Monserrat",
           ll: [-34.61257, -58.36806], map: "Azopardo 419, Buenos Aires" },
  days: [
    { id: "dia-06", date: "2026-12-06", wd: "Domingo", abbr: "dom", title: "San Telmo", photos: ["dorrego", "mercado", "zanjon"],
      stops: [
        { t: "12:40", name: "Pouso no Aeroparque (AEP)", minor: true,
          info: "Táxi ou Uber até o Hotel Pleno Madero, antigo Own Madero, na Azopardo 419 (~20 min). Check-in só às 15h: deixar as malas na recepção.",
          map: "Hotel Pleno Madero, Buenos Aires" },
        { t: "14:30", name: "Feira e Mercado de San Telmo", about: "Mercado de 1897 com estrutura de ferro e vidro, que mistura bancas de antiguidades, hortifrúti e comida. Aos domingos, a Feira de San Telmo toma a rua Defensa com antiguidades, artesanato e música de rua.", photos: ["mercado", "mercado2"], ll: [-34.61905, -58.37251],
          info: "A pé do hotel (~15 min) ou Uber. Feira das 10h às 17h; almoço no Mercado, aberto das 9h às 20h.",
          list: [["El Hornero", "empanadas"], ["Choripanería", "choripan"], ["Saigón", "vietnamita"],
                 ["The Market Burger", "hambúrguer e cachorro-quente"], ["Dulce de Leche & Co", "doce de leite"],
                 ["La Churretería", "churros salgados e doces"]],
          map: "Mercado de San Telmo, Buenos Aires" },
        { t: "16:00", name: "Plaza Dorrego e Paseo de la Historieta", eat: [["Bar Dorrego", "Bar antigo na esquina da praça, de piso de madeira e paredes rabiscadas; bom para um café ou cerveja.", "Defensa 1098"]], about: "A segunda praça mais antiga da cidade é o coração da feira de domingo e, à noite, vira pista de milonga ao ar livre. Pelas calçadas próximas, o Paseo de la Historieta espalha estátuas de personagens dos quadrinhos argentinos, como a Mafalda.", info: "Esculturas dos quadrinhos argentinos pelas calçadas.",
          ll: [-34.62049, -58.37178], map: "Plaza Dorrego, San Telmo, Buenos Aires" },
        { t: "17:00", name: "El Zanjón de Granados", eat: [["Bar El Federal", "Bar notável de 1864, com balcão de madeira original; sanduíches e picadas.", "Carlos Calvo 599"]], about: "Casarão onde foram escavados túneis e cisternas sobre um antigo riacho, o zanjón, que cortava a cidade colonial. A visita mostra camadas da história de Buenos Aires, da fundação até os cortiços do século XIX.", info: "Visita guiada pelos túneis. Defensa 755. Ingresso ainda não comprado.", photos: ["zanjon", "zanjon2"],
          ll: [-34.61669, -58.37180], price: 121, tags: ["sugestão"], map: "El Zanjón de Granados, Defensa 755, Buenos Aires" },
        { t: "18:00", name: "Hotel", minor: true, hotel: true },
        { t: "20:30", name: "Jantar na La Brigada", about: "Parrilla clássica de San Telmo, com paredes cobertas de camisas de futebol. O garçom costuma cortar a carne com uma colher, para mostrar como ela é macia.", info: "Parrilla em que a carne é cortada com colher.",
          ll: [-34.61844, -58.37274], tags: ["reserva"], map: "La Brigada, Estados Unidos 465, Buenos Aires" }
      ],
      rain: "O Mercado e o Zanjón são cobertos; a feira da rua Defensa encolhe. No lugar da Plaza Dorrego, o Museo Etnográfico (Moreno 350, perto do hotel) abre sábados e domingos das 15h às 19h." },

    { id: "dia-07", date: "2026-12-07", wd: "Segunda", abbr: "seg", title: "Centro histórico e Abasto",
      photos: ["barolo", "congreso", "rosada", "puente"],
      badge: "dia não laborável",
      note: "O Barolo fica só por fora, o trecho até a Plaza de Mayo é de metrô e a tarde vai inteira para o Abasto. Bancos fecham; atrações, cafés e shoppings abrem.",
      stops: [
        { t: "09:30", name: "Plaza del Congreso", about: "Praça em frente ao Palácio do Congresso, inaugurado em 1906, com cúpula de bronze verde. Ali ficam o marco do quilômetro zero das estradas argentinas e uma cópia de O Pensador, de Rodin.", info: "Na esquina com a Rivadavia fica a fachada da Confitería del Molino.", photos: ["congreso"], ll: [-34.60978, -58.39027], map: "Plaza del Congreso, Buenos Aires" },
        { t: "10:00", name: "Palacio Barolo por fora", eat: [["Los 36 Billares", "Café e salão de bilhar de 1894 na mesma avenida, com menu de almoço simples.", "Av. de Mayo 1265"], ["Café Tortoni", "O café mais antigo da cidade, de 1858; fila na porta, mas vale pelo salão.", "Av. de Mayo 825"]], about: "Prédio de 1923 do arquiteto italiano Mario Palanti, inspirado na Divina Comédia de Dante: o térreo é o inferno, os andares são o purgatório e o farol no alto é o paraíso. Por anos foi o mais alto da cidade.", info: "Av. de Mayo 1370.",
          ll: [-34.60966, -58.38573], map: "Palacio Barolo, Av. de Mayo 1370, Buenos Aires" },
        { t: "10:15", name: "Metrô linha A: Sáenz Peña → Plaza de Mayo", info: "Cerca de 10 min, pago com SUBE.", minor: true,
          map: "Estación Sáenz Peña, Línea A, Buenos Aires" },
        { t: "10:30", name: "Catedral, Plaza de Mayo, Casa Rosada e Cabildo", eat: [["La Puerto Rico", "Café de 1887 a duas quadras da praça, com torrefação própria e medialunas.", "Alsina 416"]], about: "Centro político do país desde a fundação. O Cabildo foi palco da Revolução de Maio de 1810, a Casa Rosada é a sede do governo e a Catedral guarda o mausoléu do general San Martín. Às quintas, as Mães da Praça de Maio ainda caminham ao redor da pirâmide.", photos: ["rosada", "piramide", "catedral", "cabildo"],
          info: "Casa Rosada e Cabildo só por fora.", ll: [-34.60845, -58.37218], map: "Plaza de Mayo, Buenos Aires" },
        { t: "11:45", name: "Galería Güemes", about: "Galeria Art Nouveau inaugurada em 1915, com cúpulas de vidro e passagens internas entre a Florida e a San Martín. Antoine de Saint-Exupéry morou em um de seus apartamentos enquanto trabalhava na Aeroposta Argentina.", info: "Florida 165, a ~5 min a pé.", tags: ["sugestão"],
          ll: [-34.60669, -58.37524], map: "Galería Güemes, Florida 165, Buenos Aires" },
        { t: "12:30", name: "Almoço no London City", about: "Café tradicional da esquina da Avenida de Mayo com a rua Perú, a poucos passos da Plaza de Mayo. O romance Los Premios, de Julio Cortázar, começa numa das mesas daqui.", info: "Café histórico. Av. de Mayo 599.", photos: ["london"],
          ll: [-34.60846, -58.37483], map: "London City, Av. de Mayo 599, Buenos Aires" },
        { t: "14:00", name: "Galerías Pacífico", eat: [["Florida Garden", "Confeitaria clássica da rua Florida, de balcão e banquinhos altos.", "Florida 899"]], about: "Prédio de 1889 pensado como grande magazine e depois sede de uma companhia ferroviária. A cúpula central tem murais de 1946 de Antonio Berni, Lino Enea Spilimbergo e outros pintores argentinos.", info: "Só para fotos, ~30 min. Florida 753.",
          photos: ["pacifico"], ll: [-34.59924, -58.37476], map: "Galerías Pacífico, Florida 753, Buenos Aires" },
        { t: "14:30", name: "Obelisco e metrô linha B", about: "O Obelisco, de 67 metros, foi erguido em 1936 para os 400 anos da primeira fundação da cidade, no cruzamento da Corrientes com a Avenida 9 de Julio.", info: "A ~10 min a pé. Embarque na Carlos Pellegrini até Carlos Gardel.", photos: ["obelisco"],
          ll: [-34.60374, -58.38157], map: "Obelisco, Buenos Aires" },
        { t: "15:00", name: "Abasto Shopping", about: "Shopping instalado no antigo Mercado de Abasto Proveedor, imponente prédio Art Déco de 1934 que abastecia a cidade de frutas e verduras. Fica no coração do bairro ligado à história de Carlos Gardel.", info: "Av. Corrientes 3247, até as 18h.",
          ll: [-34.60314, -58.41086], map: "Abasto Shopping, Av. Corrientes 3247, Buenos Aires" },
        { t: "18:00", name: "Sorvete na Cadore", eat: [["El Gato Negro", "Empório de especiarias e café de 1927, vizinho da Cadore.", "Av. Corrientes 1669"], ["El Cuartito", "Pizzaria de 1934 com paredes cheias de pôsteres de futebol e boxe.", "Talcahuano 937"]], about: "Sorveteria artesanal familiar aberta em 1957 na Avenida Corrientes, considerada patrimônio cultural da cidade e famosa pelo sorvete de doce de leite.", info: "Metrô linha B até Callao. Corrientes 1695.",
          ll: [-34.60417, -58.39065], map: "Heladería Cadore, Av. Corrientes 1695, Buenos Aires" },
        { t: "18:45", name: "Puente de la Mujer", about: "Ponte giratória para pedestres do espanhol Santiago Calatrava, inaugurada em 2001. O mastro inclinado lembra um casal dançando tango, e a ponte gira 90 graus para dar passagem aos barcos.", photos: ["puente", "madero"], info: "Uber até Puerto Madero e caminhada pelos diques até o hotel.",
          ll: [-34.60802, -58.36513], map: "Puente de la Mujer, Puerto Madero, Buenos Aires" },
        { t: "19:30", name: "Hotel, descanso e banho", minor: true, hotel: true },
        { t: "21:00", name: "Jantar no Sale e Pepe", about: "Restaurante aconchegante em San Telmo, a poucos passos do hotel, com empanadas, pizzas artesanais, risotos e boa carta de vinhos.", info: "Balcarce 436, San Telmo. Empanadas, pizzas, risoto e vinhos.",
          ll: [-34.61306, -58.37095], tags: ["reserva"], map: "Sale e Pepe, Balcarce 436, Buenos Aires" }
      ],
      tip: "A estação Sáenz Peña está na lista das próximas reformas da linha A. Se estiver fechada, embarquem na Lima, três quadras adiante pela Av. de Mayo.",
      rain: "A Galería Güemes, as Galerías Pacífico e o Abasto Shopping são cobertos e seguram bem o dia. Se chover no fim da tarde, vale pular a caminhada na Puente de la Mujer e ir direto de Uber ao hotel." },

    { id: "dia-08", date: "2026-12-08", wd: "Terça", abbr: "ter", title: "Recoleta e Teatro Colón",
      photos: ["recoleta", "pilar", "ateneo", "colon"],
      badge: "feriado",
      stops: [
        { t: "09:00", name: "Cemitério da Recoleta", eat: [["El Sanjuanino", "Casa simples e tradicional de empanadas, locro e humita, a poucas quadras.", "Posadas 1515"]], about: "Aberto em 1822, foi o primeiro cemitério público da cidade e parece uma pequena cidade de mausoléus de mármore. Abriga presidentes, escritores e Eva Perón, no jazigo da família Duarte.", photos: ["recoleta", "recoleta2", "evita"], ll: [-34.58766, -58.39360],
          map: "Cementerio de la Recoleta, Buenos Aires" },
        { t: "11:00", name: "Feira da Recoleta", about: "Feira de artesanato autoral da Plaza Francia, à sombra de árvores enormes. Tem couro, prata, cerâmica, mate e artistas de rua, sobretudo nos fins de semana e feriados.", info: "Das 11h às 20h, na Plaza Francia.", ll: [-34.58668, -58.39122],
          map: "Feria de Recoleta, Plaza Francia, Buenos Aires" },
        { t: "12:15", name: "Almoço no La Parolaccia", price: 200, tags: ["reserva"], ll: [-34.59673, -58.39489], map: "La Parolaccia, Recoleta, Buenos Aires" },
        { t: "13:30", name: "Centro Cultural Recoleta", about: "Ocupa o antigo convento dos frades recoletos, do século XVIII, ao lado da basílica. Desde 1980 é centro cultural, com exposições, oficinas e terraço, quase tudo gratuito.", info: "Aberto das 11h às 21h. Junín 1930.", photos: ["ccr"], ll: [-34.58630, -58.39251],
          map: "Centro Cultural Recoleta, Junín 1930, Buenos Aires" },
        { t: "14:30", name: "Basílica del Pilar e Museu dos Claustros", about: "Concluída em 1732, é uma das igrejas mais antigas da cidade e foi a origem do nome do bairro, por causa dos frades recoletos. O altar barroco tem detalhes de prata vinda do Peru, e o claustro guarda um pequeno museu de arte sacra.", info: "Claustros das 14h às 17h.", photos: ["pilar"],
          ll: [-34.58672, -58.39220], map: "Basílica Nuestra Señora del Pilar, Buenos Aires" },
        { t: "15:30", name: "Café na La Biela", about: "Café nascido como ponto de encontro de pilotos de corrida nos anos 1950. Borges e Bioy Casares eram frequentadores e hoje têm estátuas sentadas numa das mesas.", info: "Embaixo do gomero centenário.", photos: ["biela"], tags: ["sugestão"], ll: [-34.58787, -58.39083],
          map: "La Biela, Recoleta, Buenos Aires" },
        { t: "16:00", name: "Av. Santa Fe", about: "O El Ateneo Grand Splendid é um teatro de 1919 transformado em livraria em 2000: os camarotes viraram salas de leitura e o palco, um café. Costuma aparecer nas listas das livrarias mais bonitas do mundo.", photos: ["ateneo"], info: "Galería Bond Street, El Ateneo Grand Splendid e sorvete na Rapanui.",
          ll: [-34.59598, -58.39426], map: "El Ateneo Grand Splendid, Av. Santa Fe 1860, Buenos Aires" },
        { t: "17:30", name: "Hotel", minor: true, hotel: true },
        { t: "19:20", name: "Teatro Colón", about: "Inaugurado em 1908, é uma das grandes casas de ópera do mundo e tem acústica considerada entre as melhores que existem. A sala em ferradura tem cerca de 2.500 lugares e uma cúpula pintada por Raúl Soldi.", photos: ["colon", "colon2"], ll: [-34.60109, -58.38319], tags: ["ingresso"],
          map: "Teatro Colón, Buenos Aires" },
        { t: "22:00", name: "Pizzería Güerrín", about: "Pizzaria de 1932 na Corrientes, ícone da pizza portenha: massa alta e muita muçarela. A tradição é comer em pé no balcão e pedir uma fainá, uma fatia de massa de grão-de-bico, por cima da pizza.", info: "Av. Corrientes 1368, a poucos minutos do teatro.", ll: [-34.60410, -58.38599],
          map: "Pizzería Güerrín, Av. Corrientes 1368, Buenos Aires" }
      ],
      tip: "A tarde é a parte mais apertada do roteiro. Se atrasar, a Bond Street é o corte mais fácil; em feriado parte das lojas dela pode estar fechada.",
      rain: "Encurtar o cemitério e a feira e ficar mais no Centro Cultural Recoleta e no El Ateneo. O Museo del Libro y de la Lengua (Las Heras 2555, de terça a domingo, das 14h às 19h) fica a 10 min a pé; em feriado, confirmar o horário." },

    { id: "dia-09", date: "2026-12-09", wd: "Quarta", abbr: "qua", title: "Palermo e Don Julio",
      photos: ["rosedal", "floralis", "japones", "planetario"],
      note: "Melhor dia para Palermo: o MALBA abre às 11h com ingresso mais barato. O dia vai dos museus aos parques e termina em Palermo Soho; do hotel, ~20 min de táxi.",
      stops: [
        { t: "10:30", name: "Floralis Genérica", about: "Flor gigante de aço e alumínio de 23 metros, criada pelo arquiteto Eduardo Catalano e instalada em 2002. Foi projetada para abrir as pétalas de dia e fechá-las à noite.", photos: ["floralis"], ll: [-34.58169, -58.39400], map: "Floralis Genérica, Buenos Aires" },
        { t: "11:00", name: "MALBA", about: "Museu de arte latino-americana inaugurado em 2001 a partir da coleção de Eduardo Costantini. Guarda o Abaporu, de Tarsila do Amaral, além de obras de Frida Kahlo, Diego Rivera e Xul Solar.", info: "Frida Kahlo, Xul Solar, Berni. ~10 min a pé da Floralis.",
          photos: ["malba"], ll: [-34.57688, -58.40339], price: 24, map: "MALBA, Av. Figueroa Alcorta 3415, Buenos Aires" },
        { t: "12:30", name: "Jardim Japonês", about: "Jardim de 1967, presente da comunidade japonesa à cidade. Tem lago com carpas, pontes vermelhas, casa de chá e um bonsai em cada canto.", photos: ["japones"], ll: [-34.57514, -58.40926], price: 85, map: "Jardín Japonés, Buenos Aires" },
        { t: "13:30", name: "Bosques de Palermo", about: "O Parque Tres de Febrero, criado no fim do século XIX, é o grande pulmão verde da cidade. O Rosedal reúne milhares de roseiras ao redor de um lago, e o Planetário Galileo Galilei parece um disco voador pousado no parque.", info: "Rosedal e suas pérgolas e o Planetário.",
          photos: ["rosedal", "planetario"], ll: [-34.56968, -58.43196], map: "Rosedal de Palermo, Buenos Aires" },
        { t: "14:30", name: "Almoço no El Preferido de Palermo", about: "Bodegão portenho de esquina dos anos 1950, revitalizado pelos mesmos donos do Don Julio. Famoso pela milanesa de bife de chorizo, pelas conservas e pela charcutaria da casa.", info: "Jorge Luis Borges 2108. Bodegão portenho famoso pela milanesa de bife; táxi curto desde o Planetário. Almoço das 11:30 às 16h; reserva por telefone, +54 11 4774-6585.",
          tags: ["reserva"], ll: [-34.58619, -58.42670], map: "El Preferido de Palermo, Jorge Luis Borges 2108, Buenos Aires" },
        { t: "16:30", name: "Palermo Soho", eat: [["La Cabrera", "Parrilla famosa pelas porções enormes e pelos acompanhamentos em potinhos.", "Thames, Palermo Soho"]], about: "Bairro de casas baixas que virou o centro de lojas de design, cafés e bares. A Plaza Serrano, oficialmente Plazoleta Julio Cortázar, tem feirinha nos fins de semana; Borges passou a infância a poucas quadras dali.", info: "Lojinhas, sorvete na Tufic e Plaza Serrano.", photos: ["soho"],
          ll: [-34.58875, -58.43017], map: "Plaza Serrano, Palermo, Buenos Aires" },
        { t: "18:30", name: "Hotel", minor: true, hotel: true },
        { t: "22:30", name: "Don Julio", about: "Parrilla de esquina em Palermo que chegou ao topo da lista Latin America's 50 Best Restaurants. As garrafas de vinho autografadas pelos clientes cobrem as paredes.", info: "Guatemala 4699. Molleja inteira, charcutaria da casa e bife de chorizo ou ojo de bife.",
          ll: [-34.58629, -58.42428], tags: ["reserva"], map: "Don Julio, Guatemala 4699, Buenos Aires" },
        { t: "00:30", name: "Uptown Bar", about: "Bar subterrâneo cuja entrada imita uma estação do metrô de Nova York, com um vagão de verdade lá dentro. Coquetéis, comida e DJ até tarde.", info: "Arévalo 2030. Às quartas fecha às 2h.", tags: ["se der tempo"],
          ll: [-34.57802, -58.43728], map: "Uptown, Arévalo 2030, Buenos Aires" }
      ],
      rain: "O MALBA segura a manhã e o Museo Nacional de Bellas Artes (grátis, ao lado da Floralis) é uma ótima troca para a parte aberta. À tarde, no lugar dos Bosques e do Rosedal, dá para ir ao Museo Evita (Lafinur 2988, das 11h às 19h) ou ao Museo de Arte Decorativo (Av. del Libertador 1902, das 13h às 19h)." },

    { id: "dia-10", date: "2026-12-10", wd: "Quinta", abbr: "qui", title: "Campanópolis e tango",
      photos: ["madero2", "madero"],
      note: "Tarde em Campanópolis, indo e voltando por Uber, trem e Uber, e tango à noite em Puerto Madero. O trem é o Belgrano Sur, ramal Dr. Antonio Sáenz–González Catán, com trem a cada ~20 min. Campanópolis só recebe com ingresso comprado antes no site oficial; às quintas, das 13h às 17h.",
      stops: [
        { t: "10:45", name: "Uber até a estação Dr. Antonio Sáenz", info: "Cerca de 20 min, em Nueva Pompeya. A manhã fica livre até aqui.", minor: true,
          map: "Estación Doctor Antonio Sáenz, Belgrano Sur, Buenos Aires" },
        { t: "11:15", name: "Trem Belgrano Sur até González Catán", info: "Cerca de 1h a 1h15. Pago com SUBE.", minor: true,
          map: "Estación González Catán, Belgrano Sur" },
        { t: "12:30", name: "Uber até Campanópolis", info: "Bariloche 7200, Ruta 3 km 31,2.", minor: true },
        { t: "13:00", name: "Campanópolis", about: "Aldeia medieval de fantasia erguida a partir dos anos 1980 pelo empresário Antonio Campana com materiais de demolição de prédios históricos de Buenos Aires — de antigos portões a colunas das Galerías Pacífico. São ruas de paralelepípedo, torres, pontes e moinhos no meio de um parque arborizado.", info: "Entrada às 13h. Vila de fantasia com construções medievais: visita guiada (~1h30) e tempo livre até as 16h.",
          tags: ["ingresso"], ll: [-34.77722, -58.65250], map: "Campanópolis, Bariloche 7200, González Catán" },
        { t: "16:00", name: "Volta da mesma forma", info: "Uber até a estação, trem até Sáenz e Uber até o hotel. Sem Uber em Campanópolis, veja a nota abaixo.", minor: true },
        { t: "18:15", name: "Hotel, banho e descanso", minor: true, hotel: true },
        { t: "21:00", name: "Show de tango no Madero Tango", about: "Casa de tango moderna à beira do dique em Puerto Madero, com janelões para o rio e espetáculo de orquestra ao vivo, cantores e dançarinos.", info: "Alicia Moreau de Justo 2060, esquina Brasil, Puerto Madero. Conferir horário de chegada e se inclui jantar.",
          ll: [-34.62235, -58.36350], tags: ["ingresso"], map: "Madero Tango, Alicia Moreau de Justo 2060, Buenos Aires" },
        { t: "22:45", name: "Jantar no Big Pons", about: "Hamburgueria artesanal de estilo americano, conhecida pelos smash burgers suculentos e batatas fritas crocantes.", info: "Av. Alicia Moreau de Justo 276, Puerto Madero. Hamburgueria americana, a ~5 min de Uber ou ~20 min a pé do Madero Tango. Fecha à meia-noite.",
          ll: [-34.60205, -58.36655], map: "Big Pons, Av. Alicia Moreau de Justo 276, Buenos Aires" }
      ],
      tip: "Se não houver Uber na volta de Campanópolis: peçam na recepção que chamem um remís (telefone de consultas 15-3063-3000). Ou caminhem ~12 quadras pela calle Bariloche até a Ruta 3 e peguem um ônibus: as linhas 86 (ramal Catán), 620, 218 e 193 passam por ali e são pagas com SUBE. Confirmem no Moovit qual delas vai até a estação González Catán.",
      rain: "Campanópolis é quase toda ao ar livre: com chuva forte, vale conferir no site oficial se a visita é mantida ou remarcada. Como alternativa coberta, a Colección Fortabat em Puerto Madero (Olga Cossettini 141, das 12h às 20h) e o Museo de Arte Moderno em San Telmo (Av. San Juan 350) ficam perto do hotel." },

    { id: "dia-11", date: "2026-12-11", wd: "Sexta", abbr: "sex", title: "Trem da Costa, Tigre e jazz",
      photos: ["tigre", "lujan"],
      note: "O trem Mitre que encontra o Trem da Costa é o ramal Retiro–Bartolomé Mitre, não o de Tigre: no fim da linha, uma passarela leva à estação Maipú. Nos dias úteis há trem a cada 20–30 min, até 22:00 saindo de Delta. O Parque de la Costa abre às sextas, das 11h às 18:30.",
      stops: [
        { t: "08:00", name: "Trem Mitre no Retiro", info: "Ramal Bartolomé Mitre até o fim da linha, ~30 min. Pago com SUBE.", minor: true,
          map: "Estación Retiro Mitre, Buenos Aires" },
        { t: "08:40", name: "Trem da Costa na estação Maipú", info: "Logo depois passa pela Borges, a \"estação das artes\".", minor: true,
          map: "Estación Maipú, Tren de la Costa, Vicente López" },
        { t: "09:00", name: "Juan Anchorena", about: "Estação charmosa do Trem da Costa com mirante voltado para o Rio da Prata e um pequeno corredor de antiguidades nos fins de semana.", info: "Mirante sobre o Rio da Prata.",
          ll: [-34.48470, -58.48715], map: "Estación Anchorena, Tren de la Costa, San Isidro" },
        { t: "09:45", name: "San Isidro: Catedral e centro histórico", about: "Catedral neogótica de 1898 com torre de 68 metros, cercada por casarões coloniais e ruas de paralelepípedo. A Plaza Mitre ao lado tem bela vista do rio.", info: "Estação San Isidro R. Inclui a Plaza Mitre, com vista do rio.",
          ll: [-34.46715, -58.50895], map: "Catedral de San Isidro, Buenos Aires" },
        { t: "10:45", name: "Quinta Los Ombúes", about: "Casarão colonial do século XVIII onde viveu Mariquita Sánchez de Thompson, hoje museu histórico de San Isidro com jardins nativos sobre a barranca do rio.", info: "Beccar Varela 774. Museu grátis; às sextas, das 10h às 18h.",
          ll: [-34.46735, -58.50655], map: "Quinta Los Ombúes, Beccar Varela 774, San Isidro" },
        { t: "12:00", name: "Almoço no Motín del Bajo", about: "Bodegão acolhedor no Bajo de San Isidro, com clima de bairro e porções generosas de comida caseira argentina.", info: "Juan Bautista de La Salle 489. Bodegão no Bajo de San Isidro: provoleta, milanesas e massas.",
          tags: ["sugestão"], ll: [-34.46485, -58.50385], map: "Motín del Bajo, Juan Bautista de La Salle 489, San Isidro" },
        { t: "13:15", name: "Trem da Costa até Delta (Tigre)", minor: true },
        { t: "13:45", name: "Parque de la Costa", about: "O maior parque de diversões da Argentina, instalado entre os rios Luján e Tigre, com montanhas-russas, roda-gigante panorâmica e atrações temáticas.", info: "Prioridade do dia: cerca de 3h. Aberto das 11h às 18:30. Passaporte a partir de ARS 31.700 comprado online (preço de outubro).",
          tags: ["prioridade", "ingresso"], ll: [-34.41775, -58.57545], map: "Parque de la Costa, Tigre" },
        { t: "17:00", name: "Passeio de barco pelo Delta", about: "O Delta do Paraná é um labirinto de rios e ilhas onde as casas ficam sobre palafitas e só se chega de barco. Lanchas coletivas fazem as vezes de ônibus, com parada na porta de casa.", info: "Cerca de 1h. Se preferirem ficar no parque até o fechamento, pulem o barco.", photos: ["tigre", "lujan"],
          tags: ["sugestão"], ll: [-34.42201, -58.58028], map: "Estación Fluvial de Tigre" },
        { t: "18:30", name: "Volta pelo mesmo caminho", info: "Trem da Costa até Maipú e Mitre até o Retiro, ~1h15.", minor: true },
        { t: "19:45", name: "Hotel, banho e descanso", info: "Táxi desde o Retiro.", minor: true, hotel: true },
        { t: "20:30", name: "Táxi até Las Cañitas", info: "Cerca de 25 min.", minor: true },
        { t: "21:00", name: "Jantar leve e sorvete no Lucciano's", about: "A famosa sorveteria artesanal argentina na loja-conceito temática Grand Hotel – La Imprenta, com decoração inspirada em hotéis europeus clássicos.", info: "Em Las Cañitas. A sobremesa é na loja-conceito \"Grand Hotel – La Imprenta\", Gorostiaga 1614.",
          ll: [-34.56735, -58.43685], map: "Lucciano's, Gorostiaga 1614, Buenos Aires" },
        { t: "21:45", name: "Táxi até o Bebop", info: "Cerca de 10 min.", minor: true },
        { t: "22:00", name: "Jazz no Bebop Club", about: "Clube de jazz intimista, com shows ao vivo de músicos argentinos e convidados internacionais. Vale chegar cedo para pegar mesa perto do palco.", info: "Uriarte 1658.", price: 90, tags: ["ingresso"],
          ll: [-34.58701, -58.43157], map: "Bebop Club, Uriarte 1658, Buenos Aires" }
      ],
      tip: "Com o jazz às 22h, dá para passar no hotel depois de Tigre. O jantar fica para Las Cañitas, com sorvete no Lucciano's antes do show.",
      rain: "Com chuva forte, o Parque de la Costa pode fechar atrações ao ar livre: em Tigre, vale trocar pelo Museo de Arte Tigre, num palácio de 1912 à beira do rio (Paseo Victorica 972, das 9h às 19h). Em San Isidro, a Catedral e a Quinta Los Ombúes funcionam normalmente." },

    { id: "dia-12", date: "2026-12-12", wd: "Sábado", abbr: "sáb", title: "Saída", photos: ["madero2"],
      stops: [
        { t: "10:00", name: "Saída do hotel para Ezeiza", info: "Para chegar com 3h de antecedência.", minor: true, hotel: true,
          map: "Aeropuerto Internacional Ezeiza" },
        { t: "14:00", name: "Voo internacional", info: "Aeroporto de Ezeiza (EZE). Depois da imigração há free shop e Havanna para alguma compra de última hora.", ll: [-34.81054, -58.54311],
          map: "Aeropuerto Internacional Ezeiza" }
      ] }
  ],

  places: [
    { cat: "Parrilla", items: [
      { name: "La Brigada", what: "San Telmo. A carne é cortada com colher.", day: "dia-06", when: "dom 20:30" },
      { name: "Don Julio", what: "Palermo. Molleja, charcutaria da casa, bife de chorizo.", day: "dia-09", when: "qua 22:30" },
      { name: "Choripanería", what: "Mercado de San Telmo. Choripan.", day: "dia-06", when: "dom almoço" } ] },
    { cat: "Pizza, massas e bodegão", items: [
      { name: "Sale e Pepe", what: "Balcarce 436, San Telmo. Empanadas, pizzas, risoto e vinhos.", day: "dia-07", when: "seg 21:00" },
      { name: "La Parolaccia", what: "Recoleta. Massas.", day: "dia-08", when: "ter 12:15" },
      { name: "Pizzería Güerrín", what: "Av. Corrientes 1368. Pizzaria clássica.", day: "dia-08", when: "ter 22:00" },
      { name: "El Preferido de Palermo", what: "Jorge Luis Borges 2108. Bodegão portenho: milanesa de bife e charcutaria da casa.", day: "dia-09", when: "qua 14:30" },
      { name: "Motín del Bajo", what: "Bajo de San Isidro. Bodegão: provoleta, milanesas, massas.", day: "dia-11", when: "sex 12:00" },
      { name: "Banchero", what: "La Boca. Onde nasceu a fugazzeta.", tag: "a encaixar" } ] },
    { cat: "Hambúrguer", items: [
      { name: "Big Pons", what: "Av. Alicia Moreau de Justo 276, Puerto Madero. Hamburgueria americana.", day: "dia-10", when: "qui 22:45" } ] },
    { cat: "Mercado de San Telmo", items: [
      { name: "El Hornero", what: "Empanadas.", day: "dia-06", when: "dom almoço" },
      { name: "The Market Burger", what: "Hambúrguer e cachorro-quente.", day: "dia-06", when: "dom almoço" },
      { name: "Saigón", what: "Vietnamita.", day: "dia-06", when: "dom almoço" },
      { name: "La Churretería", what: "Churros salgados e doces.", day: "dia-06", when: "dom almoço" },
      { name: "Dulce de Leche & Co", what: "Variedade de doce de leite.", day: "dia-06", when: "dom almoço" } ] },
    { cat: "Cafés históricos", items: [
      { name: "London City", what: "Av. de Mayo 599.", day: "dia-07", when: "seg 12:30" },
      { name: "La Biela", what: "Recoleta, embaixo do gomero. Sugestão.", day: "dia-08", when: "ter 15:30" } ] },
    { cat: "Sorveterias", items: [
      { name: "Cadore", what: "Desde 1957. Corrientes 1695. Doce de leite.", day: "dia-07", when: "seg 18:00" },
      { name: "Rapanui", what: "Av. Santa Fe.", day: "dia-08", when: "ter 16:00" },
      { name: "Tufic", what: "Palermo Soho.", day: "dia-09", when: "qua 16:30" },
      { name: "Lucciano's", what: "Loja-conceito em Las Cañitas, Gorostiaga 1614. Chocolate Dubai, gianduiotto, cheesecake de pistache, paletas.", day: "dia-11", when: "sex 21:00" },
      { name: "Saverio", what: "Desde 1909, a mais antiga em atividade. Av. San Juan, altura 2700.", tag: "fora do roteiro" },
      { name: "Scannapieco", what: "Fundada em 1938. Av. Álvarez Thomas 10.", tag: "fora do roteiro" } ] },
    { cat: "Bares e shows", items: [
      { name: "Uptown Bar", what: "Palermo. Bar temático de metrô.", day: "dia-09", when: "qua 00:30" },
      { name: "Madero Tango", what: "Puerto Madero. Show de tango.", day: "dia-10", when: "qui 21:00" },
      { name: "Bebop Club", what: "Palermo Soho. Jazz.", day: "dia-11", when: "sex 22:00" } ] }
  ],

  foodmap: [
    { day: "dia-06", meals: [["Almoço", "Mercado de San Telmo", "empanadas, choripan, vietnamita, hambúrguer, churros"], ["Doce", "Dulce de Leche & Co", "no Mercado"], ["Jantar", "La Brigada", "parrilla"]] },
    { day: "dia-07", meals: [["Almoço", "London City", "café histórico"], ["Sorvete", "Cadore", "clássico desde 1957"], ["Jantar", "Sale e Pepe", "empanadas, pizzas, risoto"]] },
    { day: "dia-08", meals: [["Almoço", "La Parolaccia", "italiana"], ["Café", "La Biela", "café histórico, sugestão"], ["Sorvete", "Rapanui", "sorvete e chocolates"], ["Jantar", "Güerrín", "pizza portenha"]] },
    { day: "dia-09", meals: [["Almoço", "El Preferido de Palermo", "bodegão portenho"], ["Sorvete", "Tufic", "Palermo Soho"], ["Jantar", "Don Julio", "parrilla"], ["Depois", "Uptown", "bar"]] },
    { day: "dia-10", meals: [["Almoço", "A definir", "dia em Campanópolis"], ["Jantar", "Big Pons", "hambúrguer, depois do tango"]] },
    { day: "dia-11", meals: [["Almoço", "Motín del Bajo", "bodegão em San Isidro"], ["Jantar", "Las Cañitas", "jantar leve"], ["Sorvete", "Lucciano's", "loja-conceito Grand Hotel – La Imprenta"], ["Depois", "Bebop", "jazz"]] },
    { day: "dia-12", meals: [["Café", "Café da manhã no hotel", "voo às 14h"]] }
  ],

  luccianos: [
    "Chocolate Dubai, criação exclusiva da casa",
    "Gianduiotto, cheesecake de pistache e affogato de chocolate amargo",
    "Paletas, os picolés de massa de sorvete",
    "Pistacchio Alfajor, de doce de leite e pistache, para levar",
    "Para repetir: loja na Av. Santa Fe 2888, a ~15 min a pé do El Ateneo, aberta até a meia-noite"
  ],

  // Dicas práticas de "Antes de ir". Cada item é um texto, ou { text, tel } / { text, link: [rótulo, url] }.
  practical: [
    { title: "Dinheiro", items: [
      "Na maquininha, escolha sempre cobrar em pesos. A conversão para reais oferecida na hora costuma sair mais cara.",
      "Cartão de conta global, com câmbio comercial, costuma sair melhor que o cartão de crédito tradicional, que soma IOF de 3,5% e o spread do banco.",
      "Para ter pesos em dinheiro, a saída mais usada é a Western Union: envia por Pix no app e retira numa agência em Buenos Aires. Evite comprar pesos no Brasil ou no aeroporto.",
      "O Pix não funciona direto nas lojas argentinas.",
      "Gorjeta: nos restaurantes é costume deixar cerca de 10%, que não vem na conta. Vale ter pesos em dinheiro para isso, para as feiras e para táxis.",
      "Pagando a hospedagem com cartão estrangeiro, o hotel pode não cobrar o IVA de 21%. Confirmar no check-in." ] },
    { title: "Emergências", items: [
      { text: "Emergência geral (polícia, bombeiros, ambulância): 911", tel: "911" },
      { text: "Ambulância na cidade (SAME): 107", tel: "107" },
      { text: "Polícia Turística, 24h: Av. Corrientes 436. WhatsApp +54 9 11 5050-9260", link: ["WhatsApp", "https://wa.me/5491150509260"] },
      { text: "Plantão do Consulado do Brasil (ligação ou WhatsApp), só para casos graves como acidente, roubo com violência ou prisão: +54 9 11 4199-9668", tel: "+5491141999668" },
      "Consulado-Geral do Brasil: Carlos Pellegrini 1363, 5º andar, com hora marcada pelo e-consular.",
      "Pronto-socorro público 24h mais perto do hotel: Hospital Argerich, Pi y Margall 750, em La Boca (~2 km). Para atendimento particular, ligar antes para o seguro viagem." ] },
    { title: "Transporte", items: [
      "O metrô de segunda (linhas A e B) e os trens de quinta (Belgrano Sur até González Catán) e sexta (Mitre + Trem da Costa) usam o cartão SUBE. Levem a SUBE carregada por garantia.",
      "A SUBE é vendida em bancas, quiosques e estações do metrô, e é carregada nas bilheterias e terminais. Um cartão serve para os dois: é só passar duas vezes.",
      "Metrô e ônibus da cidade já aceitam cartão Visa ou Mastercard por aproximação, ou o celular.",
      { text: "Conferir antes de ir quais linhas aceitam cartão", link: ["SUBE", "https://www.argentina.gob.ar/sube/apertura-de-sube-nuevos-medios-de-pago"] } ] },
    { title: "Clima", items: [
      "Dezembro é verão: as máximas costumam passar de 28 °C, com sol forte à tarde.",
      "Protetor solar, chapéu e garrafa de água, sobretudo na quarta (Palermo), na quinta (Campanópolis) e na sexta (San Isidro e Parque de la Costa).",
      "Para os dias de chuva, cada dia do roteiro tem um quadro \u201cSe chover\u201d no fim." ] }
  ],

  // Lista de compras para trazer de volta (aparece em "Antes de ir", com as marcações salvas no aparelho).
  shopping: [
    { id: "shop-ddl", text: "Doce de leite: La Serenísima Colonial, de supermercado, ou Havanna para presente" },
    { id: "shop-alf", text: "Alfajores: Havanna e Cachafaz para presente; Jorgito e Guaymallén, mais baratos, no supermercado" },
    { id: "shop-vinho", text: "Vinho: Malbec de Mendoza" },
    { id: "shop-mala", text: "Doce de leite e vinho vão na mala despachada (contam como líquido), com as garrafas embrulhadas em roupa" },
    { id: "shop-receita", text: "Conferir no site da Receita Federal o limite de bebida alcoólica sem imposto antes de comprar muito vinho" }
  ],

  checklist: [
    { id: "chk-mesas", text: "Reservar mesas: La Brigada (dom 20:30), Sale e Pepe (seg 21:00), La Parolaccia (ter 12:15), El Preferido (qua 14:30, por telefone), Don Julio (qua 22:30), Uptown (qua)" },
    { id: "chk-sube", text: "Cartão SUBE carregado para o metrô de segunda e os trens de quinta e sexta" },
    { id: "chk-campanopolis", text: "Campanópolis: comprar o ingresso online para quinta 10/12, turno da tarde (13h–17h). Não há bilheteria no local",
      link: ["como funciona", "https://www.buenosaires123.com.ar/paseos/campanopolis.html"] },
    { id: "chk-parque", text: "Parque de la Costa: comprar o passaporte online para sexta 11/12",
      link: ["preços e dias", "https://entradas.quelapaseslindo.com.ar/entradas-para-el-parque-de-la-costa/"] },
    { id: "chk-zanjon", text: "El Zanjón: se decidirem ir no domingo às 17h, comprar a visita guiada" },
    { id: "chk-quinta", text: "Sexta: confirmar se o Motín del Bajo abre ao meio-dia e anotar o horário do último Trem da Costa",
      link: ["horários do trem", "https://www.trendelacosta.com.ar/horarios.html"] },
    { id: "chk-tango", text: "Madero Tango: confirmar o horário de chegada e se o ingresso inclui jantar" },
    { id: "chk-boca", text: "Boca Juniors: checar se há jogo em casa em 10/12",
      link: ["regras do museu", "https://www.atrapalo.com.ar/actividades/entradas-al-museo-de-la-pasion-boquense_e4928465/"] },
    { id: "chk-bebop", text: "Bebop Club: confirmar o ingresso de sexta às 22h no endereço de Palermo, Uriarte 1658",
      link: ["mudança de endereço", "https://www.cronista.com/clase/gourmet/hay-un-nuevo-bar-de-jazz-en-palermo-y-tiene-los-mejores-vinos-del-pais-elegidos-por-aldo-graziani"] }
  ]
};

/* Fotos da Wikimedia Commons, chamadas pelo nome do arquivo.
   Autor e licença de cada uma estão na página do arquivo (link "Foto"). */
const PHOTOS = {
  obelisco:    { file: "Buenos Aires - Obelisco.jpg", alt: "Obelisco de Buenos Aires" },
  dorrego:     { file: "San Telmo Plaza Dorrego.JPG", alt: "Plaza Dorrego, San Telmo" },
  mercado:     { file: "Mercado de San Telmo 2025 02.jpg", alt: "Mercado de San Telmo" },
  mercado2:    { file: "Mercado de San Telmo 2025 03.jpg", alt: "Bancas do Mercado de San Telmo" },
  zanjon:      { file: "LUZ EN EL ZANJON DE GRANADOS.jpg", alt: "Túneis de El Zanjón de Granados" },
  zanjon2:     { file: "El Zanjon.jpg", alt: "El Zanjón de Granados" },
  barolo:      { file: "Buenos Aires-Av. de Mayo-Palacio Barolo-1.jpg", alt: "Palacio Barolo, Avenida de Mayo" },
  congreso:    { file: "Atardecer en el Congreso de la Nación Argentina.jpg", alt: "Congresso da Nação ao entardecer" },
  london:      { file: "Café London City.jpg", alt: "Café London City" },
  rosada:      { file: "Casa Rosada, Buenos Aires, Argentina.jpg", alt: "Casa Rosada" },
  piramide:    { file: "Plaza de Mayo y Pirámide de Mayo.jpg", alt: "Plaza de Mayo e Pirámide de Mayo" },
  catedral:    { file: "Catedral Metropolitana - Buenos Aires.jpg", alt: "Catedral Metropolitana" },
  cabildo:     { file: "Cabildo de la ciudad de Buenos Aires 2023.jpg", alt: "Cabildo de Buenos Aires" },
  pacifico:    { file: "Cupula murales Galerias Pacifico 2.jpg", alt: "Murais da cúpula das Galerías Pacífico" },
  puente:      { file: "Puente de la Mujer (5458733237).jpg", alt: "Puente de la Mujer, Puerto Madero" },
  madero:      { file: "Puerto Madero by night - 1 (5458730417).jpg", alt: "Puerto Madero à noite" },
  recoleta:    { file: "Cementerio de la Recoleta.jpg", alt: "Cemitério da Recoleta" },
  recoleta2:   { file: "Cementerio de Recoleta 2025 03.jpg", alt: "Mausoléus do Cemitério da Recoleta" },
  evita:       { file: "Evita - Eva Peron - La Recoleta Cemetery - Buenos Aires Argentina (5269874644).jpg", alt: "Túmulo de Evita Perón na Recoleta" },
  ccr:         { file: "Centro Cultural Recoleta, fachada.jpg", alt: "Fachada do Centro Cultural Recoleta" },
  pilar:       { file: "Basílica Nuestra Señora del Pilar (Buenos Aires).jpg", alt: "Basílica del Pilar" },
  biela:       { file: "La Biela Recoleta.jpg", alt: "Café La Biela" },
  ateneo:      { file: "El Ateneo Grand Splendid, Buenos Aires (38984631534).jpg", alt: "El Ateneo Grand Splendid" },
  colon:       { file: "Buenos Aires - Teatro Colón - 20051215.jpg", alt: "Teatro Colón" },
  colon2:      { file: "(Teatro Colón) Sala Principal (1).JPG", alt: "Sala principal do Teatro Colón" },
  floralis:    { file: "Floralis Genérica (27547134408).jpg", alt: "Floralis Genérica" },
  malba:       { file: "Fachada del Museo de Arte Latinoamericano de Buenos Aires (MALBA).jpg", alt: "Fachada do MALBA" },
  japones:     { file: "Jardín Japonés de Buenos Aires 01.jpg", alt: "Jardim Japonês de Buenos Aires" },
  rosedal:     { file: "El Rosedal, Palermo 04.jpg", alt: "El Rosedal, Palermo" },
  planetario:  { file: "Vista frontal del planetario Galileo Galilei.jpg", alt: "Planetário Galileo Galilei" },
  soho:        { file: "Calle borges - plaza serrano - palermo soho - panoramio.jpg", alt: "Rua Borges, perto da Plaza Serrano" },
  tigre:       { file: "Delta del Tigre 1.jpg", alt: "Delta do Tigre" },
  lujan:       { file: "Río Luján, Tigre 01.jpg", alt: "Rio Luján, em Tigre" },
  caminito2:   { file: "Buenos Aires - La Boca - Caminito - 200807j.jpg", alt: "Casas coloridas do Caminito" },
  madero2:     { file: "Puerto Madero, Buenos Aires, Argentina, 2024.jpg", alt: "Puerto Madero" }
};
