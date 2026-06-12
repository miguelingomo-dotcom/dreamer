const DATA = [
  {
    casa: "Winamax",
    apuestas: [
      {
        id:"w1", titulo:"Combinada 23 partidos (resultado + goles)", importe:1,
        selecciones:[
          {t:"México – Sudáfrica · Resultado México + Más de 1,5 goles", c:1.80, f:"11/06", pre:"ganada"},
          {t:"Corea del Sur – Rep. Checa · Ambos marcan: Sí", c:1.80, f:"12/06"},
          {t:"Canadá – Bosnia y Herzegovina · Canadá o empate + Más de 0,5", c:1.36, f:"12/06"},
          {t:"Estados Unidos – Paraguay · EE.UU. o empate + Más de 0,5", c:1.40, f:"13/06"},
          {t:"Catar – Suiza · Suiza + Más de 1,5 goles", c:1.41, f:"13/06"},
          {t:"Brasil – Marruecos · Más de 1,5 + Brasil o empate", c:1.52, f:"14/06"},
          {t:"Haití – Escocia · Escocia + Más de 1,5 goles", c:1.84, f:"14/06"},
          {t:"Australia – Turquía · Más de 1,5 + Turquía", c:2.05, f:"14/06"},
          {t:"Alemania – Curaçao · Alemania + Más de 3,5 goles", c:1.50, f:"14/06"},
          {t:"Costa de Marfil – Ecuador · Más de 0,5 + Ecuador o empate", c:1.56, f:"15/06"},
          {t:"Suecia – Túnez · Suecia + Más de 0,5 goles", c:1.38, f:"15/06"},
          {t:"España – Cabo Verde · España + Ambos marcan: No", c:1.47, f:"15/06"},
          {t:"Bélgica – Egipto · Bélgica o empate + Más de 0,5", c:1.26, f:"15/06"},
          {t:"Arabia Saudí – Uruguay · Uruguay o empate + Más de 0,5", c:1.19, f:"16/06"},
          {t:"Irán – Nueva Zelanda · Más de 0,5 + Irán o empate", c:1.37, f:"16/06"},
          {t:"Francia – Senegal · Francia o empate + Más de 0,5", c:1.19, f:"16/06"},
          {t:"Irak – Noruega · Noruega + Más de 1,5 goles", c:1.37, f:"17/06"},
          {t:"Argentina – Argelia · Argentina + Más de 1,5 goles", c:1.66, f:"17/06"},
          {t:"Austria – Jordania · Austria + Más de 1,5 goles", c:1.49, f:"17/06"},
          {t:"Portugal – RD del Congo · Portugal + Más de 1,5 goles", c:1.47, f:"17/06"},
          {t:"Inglaterra – Croacia · Inglaterra o empate + Más de 0,5", c:1.31, f:"17/06"},
          {t:"Ghana – Panamá · Ghana + Más de 0,5 goles", c:1.46, f:"18/06"},
          {t:"Uzbekistán – Colombia · Colombia o empate + Más de 0,5", c:1.16, f:"18/06"}
        ]
      },
      {
        id:"w2", titulo:"Máximo goleador por selección", importe:2,
        selecciones:[
          {t:"Australia: Nestory Irankunda", c:7.00, f:"19/07"},
          {t:"Marruecos: Brahim Díaz", c:3.50, f:"19/07"},
          {t:"Uzbekistán: Eldor Shomurodov", c:3.50, f:"19/07"},
          {t:"Ghana: Antoine Semenyo", c:3.50, f:"19/07"}
        ]
      },
      {
        id:"w3", titulo:"Goles de jugadores y selecciones", importe:3,
        selecciones:[
          {t:"Kai Havertz · Más de 2,5 goles", c:1.90, f:"Mundial"},
          {t:"Kylian Mbappé · Más de 4,5 goles", c:2.30, f:"Mundial"},
          {t:"Romelu Lukaku · Más de 2,5 goles", c:2.50, f:"Mundial"},
          {t:"Turquía · Más de 5,5 goles", c:1.70, f:"Mundial"}
        ]
      },
      {
        id:"w4", titulo:"Último de cada grupo", importe:2,
        selecciones:[
          {t:"Grupo A · Último: Sudáfrica", c:1.78, f:"Grupos"},
          {t:"Grupo B · Último: Catar", c:1.35, f:"Grupos"},
          {t:"Grupo C · Último: Haití", c:1.18, f:"Grupos"},
          {t:"Grupo E · Último: Curaçao", c:1.10, f:"Grupos"},
          {t:"Grupo G · Último: Nueva Zelanda", c:1.55, f:"Grupos"},
          {t:"Grupo H · Último: Cabo Verde", c:1.75, f:"Grupos"},
          {t:"Grupo I · Último: Irak", c:1.20, f:"Grupos"},
          {t:"Grupo J · Último: Jordania", c:1.30, f:"Grupos"},
          {t:"Grupo K · Último: Uzbekistán", c:1.75, f:"Grupos"},
          {t:"Grupo L · Último: Panamá", c:1.65, f:"Grupos"}
        ]
      },
      {
        id:"w5", titulo:"Combinada resultados finales (32 partidos)", importe:0.75,
        selecciones:[
          {t:"México – Sudáfrica · Gana México", c:1.41, f:"11/06", pre:"ganada"},
          {t:"Catar – Suiza · Gana Suiza", c:1.20, f:"13/06"},
          {t:"Haití – Escocia · Gana Escocia", c:1.52, f:"14/06"},
          {t:"Australia – Turquía · Gana Turquía", c:1.68, f:"14/06"},
          {t:"Alemania – Curaçao · Gana Alemania", c:1.03, f:"14/06"},
          {t:"Suecia – Túnez · Gana Suecia", c:1.88, f:"15/06"},
          {t:"España – Cabo Verde · Gana España", c:1.06, f:"15/06"},
          {t:"Bélgica – Egipto · Gana Bélgica", c:1.62, f:"15/06"},
          {t:"Irán – Nueva Zelanda · Gana Irán", c:1.86, f:"16/06"},
          {t:"Francia – Senegal · Gana Francia", c:1.46, f:"16/06"},
          {t:"Irak – Noruega · Gana Noruega", c:1.21, f:"17/06"},
          {t:"Argentina – Argelia · Gana Argentina", c:1.38, f:"17/06"},
          {t:"Austria – Jordania · Gana Austria", c:1.30, f:"17/06"},
          {t:"Portugal – RD del Congo · Gana Portugal", c:1.26, f:"17/06"},
          {t:"Canadá – Catar · Gana Canadá", c:1.26, f:"19/06"},
          {t:"Estados Unidos – Australia · Gana EE.UU.", c:1.68, f:"19/06"},
          {t:"Brasil – Haití · Gana Brasil", c:1.04, f:"20/06"},
          {t:"Ecuador – Curaçao · Gana Ecuador", c:1.15, f:"21/06"},
          {t:"España – Arabia Saudí · Gana España", c:1.08, f:"21/06"},
          {t:"Bélgica – Irán · Gana Bélgica", c:1.36, f:"21/06"},
          {t:"Uruguay – Cabo Verde · Gana Uruguay", c:1.39, f:"22/06"},
          {t:"Nueva Zelanda – Egipto · Gana Egipto", c:1.64, f:"22/06"},
          {t:"Francia – Irak · Gana Francia", c:1.08, f:"22/06"},
          {t:"Portugal – Uzbekistán · Gana Portugal", c:1.21, f:"23/06"},
          {t:"Inglaterra – Ghana · Gana Inglaterra", c:1.26, f:"23/06"},
          {t:"Panamá – Croacia · Gana Croacia", c:1.49, f:"24/06"},
          {t:"Colombia – RD del Congo · Gana Colombia", c:1.41, f:"24/06"},
          {t:"Marruecos – Haití · Gana Marruecos", c:1.27, f:"25/06"},
          {t:"Uruguay – España · Gana España", c:1.52, f:"27/06"},
          {t:"Nueva Zelanda – Bélgica · Gana Bélgica", c:1.23, f:"27/06"},
          {t:"Panamá – Inglaterra · Gana Inglaterra", c:1.22, f:"27/06"},
          {t:"Jordania – Argentina · Gana Argentina", c:1.15, f:"28/06"}
        ]
      },
      {
        id:"w6", titulo:"Ganadores de grupo", importe:5,
        selecciones:[
          {t:"Grupo B · Ganador: Suiza", c:1.75, f:"Grupos"},
          {t:"Grupo D · Ganador: Turquía", c:2.70, f:"Grupos"},
          {t:"Grupo E · Ganador: Alemania", c:1.45, f:"Grupos"},
          {t:"Grupo G · Ganador: Bélgica", c:1.42, f:"Grupos"},
          {t:"Grupo H · Ganador: España", c:1.22, f:"Grupos"},
          {t:"Grupo I · Ganador: Francia", c:1.45, f:"Grupos"},
          {t:"Grupo J · Ganador: Argentina", c:1.35, f:"Grupos"},
          {t:"Grupo K · Ganador: Portugal", c:1.55, f:"Grupos"},
          {t:"Grupo L · Ganador: Inglaterra", c:1.35, f:"Grupos"}
        ]
      },
      {
        id:"w7", titulo:"Finalistas: Portugal vs España", importe:3,
        selecciones:[
          {t:"La final la juegan Portugal y España", c:22, f:"19/07"}
        ]
      }
    ]
  },
  {
    casa: "bet365",
    apuestas: [
      {
        id:"b1", titulo:"Cincos · Llegará a cuartos de final", importe:3,
        selecciones:[
          {t:"España llega a cuartos de final", c:1.66, f:"09/07"},
          {t:"Francia llega a cuartos de final", c:1.75, f:"09/07"},
          {t:"Portugal llega a cuartos de final", c:2.00, f:"09/07"},
          {t:"Países Bajos llega a cuartos de final", c:2.60, f:"09/07"},
          {t:"Inglaterra llega a cuartos de final", c:1.80, f:"09/07"}
        ]
      },
      {
        id:"b2", titulo:"Dieces · Más de 1,5 goles", importe:2,
        selecciones:[
          {t:"México – Sudáfrica · Más de 1,5 goles", c:1.44, f:"11/06", pre:"ganada"},
          {t:"Corea del Sur – Chequia · Más de 1,5 goles", c:1.44, f:"12/06"},
          {t:"Canadá – Bosnia y Herzegovina · Más de 1,5 goles", c:1.44, f:"12/06"},
          {t:"Estados Unidos – Paraguay · Más de 1,5 goles", c:1.44, f:"13/06"},
          {t:"Catar – Suiza · Más de 1,5 goles", c:1.25, f:"13/06"},
          {t:"Brasil – Marruecos · Más de 1,5 goles", c:1.36, f:"14/06"},
          {t:"Haití – Escocia · Más de 1,5 goles", c:1.33, f:"14/06"},
          {t:"Australia – Turquía · Más de 1,5 goles", c:1.36, f:"14/06"},
          {t:"Alemania – Curaçao · Más de 1,5 goles", c:1.055, f:"14/06"},
          {t:"Países Bajos – Japón · Más de 1,5 goles", c:1.33, f:"14/06"}
        ]
      },
      {
        id:"b3", titulo:"Seises · Máximo goleador por selección", importe:2.5,
        selecciones:[
          {t:"Australia: Nestory Irankunda", c:7.00, f:"19/07"},
          {t:"Canadá: Jonathan David", c:2.20, f:"19/07"},
          {t:"Inglaterra: Harry Kane", c:1.50, f:"19/07"},
          {t:"Francia: Kylian Mbappé", c:1.72, f:"19/07"},
          {t:"España: Mikel Oyarzabal", c:2.50, f:"19/07"},
          {t:"Ghana: Antoine Semenyo", c:4.33, f:"19/07"}
        ]
      },
      {
        id:"b4", titulo:"Doces · Ganadores de grupo", importe:2.5,
        selecciones:[
          {t:"Grupo A · Ganador: México", c:1.72, f:"23/06"},
          {t:"Grupo B · Ganador: Suiza", c:1.72, f:"24/06"},
          {t:"Grupo C · Ganador: Brasil", c:1.25, f:"24/06"},
          {t:"Grupo D · Ganador: Turquía", c:2.75, f:"26/06"},
          {t:"Grupo E · Ganador: Alemania", c:1.28, f:"25/06"},
          {t:"Grupo F · Ganador: Países Bajos", c:1.72, f:"26/06"},
          {t:"Grupo G · Ganador: Bélgica", c:1.36, f:"27/06"},
          {t:"Grupo H · Ganador: España", c:1.20, f:"27/06"},
          {t:"Grupo I · Ganador: Francia", c:1.40, f:"26/06"},
          {t:"Grupo J · Ganador: Argentina", c:1.33, f:"27/06"},
          {t:"Grupo K · Ganador: Portugal", c:1.44, f:"28/06"},
          {t:"Grupo L · Ganador: Inglaterra", c:1.28, f:"27/06"}
        ]
      },
      {
        id:"b5", titulo:"Cincos · Llegará a cuartos de final (2,50€)", importe:2.5,
        selecciones:[
          {t:"Portugal llega a cuartos de final", c:2.00, f:"09/07"},
          {t:"Países Bajos llega a cuartos de final", c:2.60, f:"09/07"},
          {t:"Inglaterra llega a cuartos de final", c:1.80, f:"09/07"},
          {t:"Francia llega a cuartos de final", c:1.75, f:"09/07"},
          {t:"España llega a cuartos de final", c:1.66, f:"09/07"}
        ]
      },
      {
        id:"b6", titulo:"Doces · Pasan de grupo (Sí)", importe:10,
        selecciones:[
          {t:"Corea del Sur pasa de grupo", c:1.44, f:"24/06"},
          {t:"Bosnia y Herzegovina pasa de grupo", c:1.50, f:"24/06"},
          {t:"Escocia pasa de grupo", c:1.22, f:"24/06"},
          {t:"Turquía pasa de grupo", c:1.25, f:"25/06"},
          {t:"Egipto pasa de grupo", c:1.36, f:"26/06"},
          {t:"Uruguay pasa de grupo", c:1.16, f:"26/06"},
          {t:"Noruega pasa de grupo", c:1.20, f:"26/06"},
          {t:"Colombia pasa de grupo", c:1.14, f:"27/06"},
          {t:"Croacia pasa de grupo", c:1.25, f:"27/06"},
          {t:"Ecuador pasa de grupo", c:1.10, f:"25/06"},
          {t:"Japón pasa de grupo", c:1.28, f:"25/06"},
          {t:"Austria pasa de grupo", c:1.16, f:"27/06"}
        ]
      },
      {
        id:"b7", titulo:"Crear apuesta+ · combinada variada", importe:3,
        selecciones:[
          {t:"Curaçao no marca (0 goles) vs Alemania", c:1.36, f:"14/06"},
          {t:"Cabo Verde no marca (0 goles) vs España", c:1.50, f:"15/06"},
          {t:"Haití no marca (0 goles) vs Brasil", c:1.44, f:"20/06"},
          {t:"Irak no marca (0 goles) vs Francia", c:1.44, f:"22/06"},
          {t:"Noruega gana por 2+ goles vs Irak", c:1.22, f:"17/06"},
          {t:"España gana por 2+ goles vs Arabia Saudí", c:1.10, f:"21/06"},
          {t:"Uruguay gana por 2+ goles vs Cabo Verde", c:1.45, f:"22/06"},
          {t:"Portugal gana por 2+ goles vs Uzbekistán", c:1.22, f:"23/06"},
          {t:"Marruecos gana por 2+ goles vs Haití", c:1.33, f:"25/06"},
          {t:"Argentina gana por 2+ goles vs Argelia", c:1.42, f:"17/06"},
          {t:"Austria gana por 2+ goles vs Jordania", c:1.33, f:"17/06"},
          {t:"RD del Congo no marca + Portugal gana por 2+ (vs RD Congo)", c:1.95, f:"17/06"},
          {t:"Jordania no marca + Argentina gana por 2+ (vs Jordania)", c:1.70, f:"28/06"}
        ]
      }
    ]
  }
];
