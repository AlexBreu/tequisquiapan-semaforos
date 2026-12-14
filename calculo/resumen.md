# Resumen del cálculo (generado por calculo.py)

## Validación a mano
{
 "amarillo_carretera_s": 3.3,
 "todo_rojo_tras_carretera_s": 1.0,
 "amarillo_lateral_s": 3.0,
 "todo_rojo_tras_lateral_cruce2_s": 3.6,
 "Webster_a_mano_Y0.30_s": 30.5,
 "caso_90s_demora_main_s": 26.3,
 "HCM_d1_X0.033_C90_g45_s": 11.5
}

## Contraste visitantes -> vehículos extra por día (% sobre TDPA)

- 25,000 visitantes/día, 3.0 ocup., 70% auto, 60% corredor -> +30%
- 25,000 visitantes/día, 3.5 ocup., 50% auto, 40% corredor -> +12%
- 25,000 visitantes/día, 2.5 ocup., 85% auto, 80% corredor -> +59%
- 50,000 visitantes/día, 3.0 ocup., 70% auto, 60% corredor -> +61%
- 50,000 visitantes/día, 3.5 ocup., 50% auto, 40% corredor -> +25%
- 50,000 visitantes/día, 2.5 ocup., 85% auto, 80% corredor -> +118%

## Escenarios (lateral medio)

- semana/ninguno: q_pico=1050 C=85 saturado=False peorX=0.776 Gm=[41.9, 42.7, 42.7, 42.5, 42.7, 34.6] Gl=[20.0, 20.3, 20.3, 20.3, 20.3, 20.0] offsets=[0, 0, 6, 53, 42, 14]
    prog coord={'NB': {'demora': 30.2, 'paradas': 2.52, 'sin_parar': 0.159}, 'SB': {'demora': 31.8, 'paradas': 1.58, 'sin_parar': 0.012}}  azar={'NB': {'demora': 68.2, 'paradas': 3.04, 'sin_parar': 0.016}, 'SB': {'demora': 70.8, 'paradas': 3.18, 'sin_parar': 0.008}}
    cola95_m=[89.0, 88.0, 88.0, 88.0, 88.0, 102.0]  espera_ped_media=[None, None, None, None, None, None]
- semana/dos: q_pico=1050 C=80 saturado=False peorX=0.853 Gm=[37.4, 38.5, 38.5, 38.3, 38.6, 29.6] Gl=[20.0, 20.0, 20.0, 20.0, 20.0, 20.0] offsets=[0, 26, 34, 79, 0, 42]
    prog coord={'NB': {'demora': 29.8, 'paradas': 1.93, 'sin_parar': 0.138}, 'SB': {'demora': 30.7, 'paradas': 2.26, 'sin_parar': 0.125}}  azar={'NB': {'demora': 70.4, 'paradas': 3.24, 'sin_parar': 0.009}, 'SB': {'demora': 71.0, 'paradas': 3.25, 'sin_parar': 0.008}}
    cola95_m=[88.0, 86.0, 86.0, 87.0, 86.0, 102.0]  espera_ped_media=[22.5, 22.5, 22.5, 22.5, 22.5, 0.0]
- semana/una: q_pico=1050 C=90 saturado=False peorX=0.866 Gm=[36.4, 35.5, 35.5, 32.8, 36.8, 38.7] Gl=[30.0, 32.0, 32.0, 34.5, 30.8, 20.7] offsets=[0, 50, 41, 50, 4, 0]
    prog coord={'NB': {'demora': 39.1, 'paradas': 1.59, 'sin_parar': 0.067}, 'SB': {'demora': 36.7, 'paradas': 1.76, 'sin_parar': 0.094}}  azar={'NB': {'demora': 99.1, 'paradas': 3.63, 'sin_parar': 0.005}, 'SB': {'demora': 95.8, 'paradas': 3.57, 'sin_parar': 0.004}}
    cola95_m=[107.0, 109.0, 109.0, 114.0, 107.0, 103.0]  espera_ped_media=[20.0, np.float64(18.7), np.float64(18.7), np.float64(17.1), np.float64(19.5), 0.0]
- finde/ninguno: q_pico=1500 C=115 saturado=False peorX=0.942 Gm=[63.2, 64.0, 64.0, 63.8, 64.0, 55.1] Gl=[25.3, 25.6, 25.6, 25.5, 25.6, 26.7] offsets=[0, 28, 28, 62, 44, 79]
    prog coord={'NB': {'demora': 29.1, 'paradas': 1.92, 'sin_parar': 0.226}, 'SB': {'demora': 27.4, 'paradas': 2.38, 'sin_parar': 0.03}}  azar={'NB': {'demora': 73.6, 'paradas': 2.76, 'sin_parar': 0.022}, 'SB': {'demora': 71.6, 'paradas': 2.73, 'sin_parar': 0.027}}
    cola95_m=[174.0, 171.0, 171.0, 172.0, 171.0, 198.0]  espera_ped_media=[None, None, None, None, None, None]
- finde/dos: q_pico=1500 C=85 saturado=True peorX=1.108 Gm=[36.6, 37.6, 37.6, 37.5, 37.7, 34.6] Gl=[25.0, 25.0, 25.0, 25.0, 25.0, 20.0] offsets=[0, 56, 47, 52, 16, 16]
    prog coord={'NB': {'demora': 36.4, 'paradas': 2.41, 'sin_parar': 0.076}, 'SB': {'demora': 33.2, 'paradas': 1.29, 'sin_parar': 0.059}}  azar={'NB': {'demora': 80.8, 'paradas': 3.38, 'sin_parar': 0.006}, 'SB': {'demora': 82.8, 'paradas': 3.4, 'sin_parar': 0.007}}
    cola95_m=[225.0, 184.0, 184.0, 191.0, 181.0, 298.0]  espera_ped_media=[21.2, 21.2, 21.2, 21.2, 21.2, 0.0]
- finde/una: q_pico=1500 C=95 saturado=True peorX=1.206 Gm=[35.5, 36.6, 36.6, 36.4, 36.7, 42.9] Gl=[35.0, 35.0, 35.0, 35.0, 35.0, 20.8] offsets=[0, 40, 32, 49, 87, 0]
    prog coord={'NB': {'demora': 32.5, 'paradas': 2.26, 'sin_parar': 0.174}, 'SB': {'demora': 49.8, 'paradas': 1.99, 'sin_parar': 0.0}}  azar={'NB': {'demora': 105.1, 'paradas': 3.6, 'sin_parar': 0.003}, 'SB': {'demora': 102.8, 'paradas': 3.58, 'sin_parar': 0.005}}
    cola95_m=[421.0, 385.0, 385.0, 391.0, 382.0, 175.0]  espera_ped_media=[18.9, 18.9, 18.9, 18.9, 18.9, 0.0]
- feria/ninguno: q_pico=2150 C=120 saturado=True peorX=1.28 Gm=[67.6, 68.4, 68.4, 68.3, 68.5, 60.6] Gl=[25.2, 25.5, 25.5, 25.4, 25.5, 25.3] offsets=[0, 28, 27, 61, 47, 83]
    prog coord={'NB': {'demora': 26.0, 'paradas': 1.77, 'sin_parar': 0.304}, 'SB': {'demora': 28.9, 'paradas': 1.93, 'sin_parar': 0.021}}  azar={'NB': {'demora': 70.4, 'paradas': 2.63, 'sin_parar': 0.029}, 'SB': {'demora': 70.8, 'paradas': 2.65, 'sin_parar': 0.029}}
    cola95_m=[606.0, 582.0, 582.0, 586.0, 580.0, 820.0]  espera_ped_media=[None, None, None, None, None, None]
- feria/dos: q_pico=2150 C=85 saturado=True peorX=1.595 Gm=[36.4, 37.5, 37.5, 37.3, 37.6, 34.5] Gl=[25.0, 25.0, 25.0, 25.0, 25.0, 20.0] offsets=[0, 26, 34, 54, 69, 15]
    prog coord={'NB': {'demora': 15.1, 'paradas': 2.34, 'sin_parar': 0.406}, 'SB': {'demora': 68.6, 'paradas': 3.54, 'sin_parar': 0.0}}  azar={'NB': {'demora': 81.9, 'paradas': 3.48, 'sin_parar': 0.007}, 'SB': {'demora': 83.1, 'paradas': 3.43, 'sin_parar': 0.005}}
    cola95_m=[974.0, 930.0, 930.0, 937.0, 926.0, 1054.0]  espera_ped_media=[21.2, 21.2, 21.2, 21.2, 21.2, 0.0]
- feria/una: q_pico=2150 C=95 saturado=True peorX=1.736 Gm=[35.4, 36.5, 36.5, 36.3, 36.6, 43.4] Gl=[35.0, 35.0, 35.0, 35.0, 35.0, 20.0] offsets=[0, 26, 18, 35, 71, 74]
    prog coord={'NB': {'demora': 30.9, 'paradas': 2.24, 'sin_parar': 0.195}, 'SB': {'demora': 59.1, 'paradas': 2.94, 'sin_parar': 0.0}}  azar={'NB': {'demora': 103.7, 'paradas': 3.61, 'sin_parar': 0.004}, 'SB': {'demora': 105.6, 'paradas': 3.66, 'sin_parar': 0.002}}
    cola95_m=[1208.0, 1168.0, 1168.0, 1175.0, 1165.0, 910.0]  espera_ped_media=[18.9, 18.9, 18.9, 18.9, 18.9, 0.0]

## Umbral de saturación (q sentido pico, veh/h)
{"100": {"ninguno": 1450, "dos": 1250, "una": 1100}, "250": {"ninguno": 1450, "dos": 1250, "una": 1150}, "400": {"ninguno": 1450, "dos": 1250, "una": 1200}}

## Dónde estás (ciclo x % verde)
{"semana": {"q_pico": 1050, "demora_propuesta_media": 20.2, "C_propuesto": 80, "tabla": [{"ciclo": 60, "celdas": [{"verde_pct": 40, "demora": 41.1, "X": 0.97}, {"verde_pct": 50, "demora": 19.9, "X": 0.78}, {"verde_pct": 60, "demora": 13.5, "X": 0.65}, {"verde_pct": 70, "demora": 9.3, "X": 0.55}]}, {"ciclo": 90, "celdas": [{"verde_pct": 40, "demora": 39.1, "X": 0.9}, {"verde_pct": 50, "demora": 23.9, "X": 0.72}, {"verde_pct": 60, "demora": 16.4, "X": 0.6}, {"verde_pct": 70, "demora": 10.8, "X": 0.52}]}, {"ciclo": 120, "celdas": [{"verde_pct": 40, "demora": 44.4, "X": 0.87}, {"verde_pct": 50, "demora": 28.9, "X": 0.7}, {"verde_pct": 60, "demora": 19.6, "X": 0.58}, {"verde_pct": 70, "demora": 12.5, "X": 0.5}]}]}, "finde": {"q_pico": 1500, "demora_propuesta_media": 59.2, "C_propuesto": 85, "tabla": [{"ciclo": 60, "celdas": [{"verde_pct": 40, "demora": 199.9, "X": 1.39}, {"verde_pct": 50, "demora": 78.0, "X": 1.11}, {"verde_pct": 60, "demora": 24.7, "X": 0.92}, {"verde_pct": 70, "demora": 13.6, "X": 0.79}]}, {"ciclo": 90, "celdas": [{"verde_pct": 40, "demora": 165.4, "X": 1.29}, {"verde_pct": 50, "demora": 57.0, "X": 1.03}, {"verde_pct": 60, "demora": 24.2, "X": 0.86}, {"verde_pct": 70, "demora": 14.7, "X": 0.74}]}, {"ciclo": 120, "celdas": [{"verde_pct": 40, "demora": 155.1, "X": 1.24}, {"verde_pct": 50, "demora": 54.7, "X": 1.0}, {"verde_pct": 60, "demora": 27.3, "X": 0.83}, {"verde_pct": 70, "demora": 16.6, "X": 0.71}]}]}, "feria": {"q_pico": 2150, "demora_propuesta_media": 250.5, "C_propuesto": 85, "tabla": [{"ciclo": 60, "celdas": [{"verde_pct": 40, "demora": 467.7, "X": 1.99}, {"verde_pct": 50, "demora": 286.7, "X": 1.59}, {"verde_pct": 60, "demora": 165.9, "X": 1.32}, {"verde_pct": 70, "demora": 81.0, "X": 1.14}]}, {"ciclo": 90, "celdas": [{"verde_pct": 40, "demora": 413.3, "X": 1.85}, {"verde_pct": 50, "demora": 243.6, "X": 1.48}, {"verde_pct": 60, "demora": 130.4, "X": 1.23}, {"verde_pct": 70, "demora": 53.7, "X": 1.05}]}, {"ciclo": 120, "celdas": [{"verde_pct": 40, "demora": 393.8, "X": 1.78}, {"verde_pct": 50, "demora": 228.5, "X": 1.43}, {"verde_pct": 60, "demora": 118.0, "X": 1.19}, {"verde_pct": 70, "demora": 46.4, "X": 1.02}]}]}}

## Valor de 1 s por semáforo (MXN/año)
{"bajo": 41975, "medio": 71124, "alto": 73456}

## Ambulancia (semana)
{
 "recorrido completo (cruces 1-6)": {
  "sin_preempcion_espera": {
   "media": 63.9,
   "p90": 97.8
  },
  "sin_preempcion_cruza_rojo": {
   "media": 22.4,
   "p90": 36.0
  },
  "con_preempcion": {
   "media": 3.3,
   "p90": 5.0
  },
  "ahorro_bajo": {
   "media": 19.1,
   "p90": 32.0
  },
  "ahorro_alto": {
   "media": 60.7,
   "p90": 94.8
  },
  "por_sentido_ahorro_bajo": {
   "sentido_1_a_6": 20.0,
   "sentido_6_a_1": 18.1
  },
  "por_sentido_ahorro_alto": {
   "sentido_1_a_6": 61.2,
   "sentido_6_a_1": 60.1
  }
 },
 "desde la clínica (cruces 2-1)": {
  "sin_preempcion_espera": {
   "media": 31.1,
   "p90": 71.9
  },
  "sin_preempcion_cruza_rojo": {
   "media": 6.8,
   "p90": 12.0
  },
  "con_preempcion": {
   "media": 1.1,
   "p90": 2.0
  },
  "ahorro_bajo": {
   "media": 5.7,
   "p90": 10.0
  },
  "ahorro_alto": {
   "media": 30.0,
   "p90": 70.9
  },
  "por_sentido_ahorro_bajo": {
   "sentido_1_a_6": 5.6,
   "sentido_6_a_1": 5.8
  },
  "por_sentido_ahorro_alto": {
   "sentido_1_a_6": 40.5,
   "sentido_6_a_1": 19.5
  }
 },
 "mitad sur (1-3)": {
  "sin_preempcion_espera": {
   "media": 32.2,
   "p90": 71.0
  },
  "sin_preempcion_cruza_rojo": {
   "media": 9.8,
   "p90": 18.0
  },
  "con_preempcion": {
   "media": 1.6,
   "p90": 3.0
  },
  "ahorro_bajo": {
   "media": 8.2,
   "p90": 16.0
  },
  "ahorro_alto": {
   "media": 30.7,
   "p90": 70.0
  },
  "por_sentido_ahorro_bajo": {
   "sentido_1_a_6": 8.2,
   "sentido_6_a_1": 8.2
  },
  "por_sentido_ahorro_alto": {
   "sentido_1_a_6": 19.2,
   "sentido_6_a_1": 42.2
  }
 },
 "centro (2-3)": {
  "sin_preempcion_espera": {
   "media": 18.0,
   "p90": 38.5
  },
  "sin_preempcion_cruza_rojo": {
   "media": 6.0,
   "p90": 12.0
  },
  "con_preempcion": {
   "media": 1.1,
   "p90": 2.0
  },
  "ahorro_bajo": {
   "media": 4.9,
   "p90": 10.0
  },
  "ahorro_alto": {
   "media": 17.0,
   "p90": 37.0
  },
  "por_sentido_ahorro_bajo": {
   "sentido_1_a_6": 4.9,
   "sentido_6_a_1": 4.9
  },
  "por_sentido_ahorro_alto": {
   "sentido_1_a_6": 13.8,
   "sentido_6_a_1": 20.1
  }
 },
 "solo cruce 1": {
  "sin_preempcion_espera": {
   "media": 15.2,
   "p90": 37.8
  },
  "sin_preempcion_cruza_rojo": {
   "media": 3.2,
   "p90": 6.0
  },
  "con_preempcion": {
   "media": 0.5,
   "p90": 1.0
  },
  "ahorro_bajo": {
   "media": 2.7,
   "p90": 5.0
  },
  "ahorro_alto": {
   "media": 14.6,
   "p90": 36.8
  },
  "por_sentido_ahorro_bajo": {
   "sentido_1_a_6": 2.7,
   "sentido_6_a_1": 2.7
  },
  "por_sentido_ahorro_alto": {
   "sentido_1_a_6": 14.7,
   "sentido_6_a_1": 14.6
  }
 }
}

## Ambulancia (feria)
{
 "recorrido completo (cruces 1-6)": {
  "sin_preempcion_espera": {
   "media": 118.8,
   "p90": 219.6
  },
  "sin_preempcion_cruza_rojo": {
   "media": 22.1,
   "p90": 36.0
  },
  "con_preempcion": {
   "media": 3.4,
   "p90": 6.0
  },
  "ahorro_bajo": {
   "media": 18.7,
   "p90": 33.0
  },
  "ahorro_alto": {
   "media": 115.3,
   "p90": 215.6
  },
  "por_sentido_ahorro_bajo": {
   "sentido_1_a_6": 20.1,
   "sentido_6_a_1": 17.3
  },
  "por_sentido_ahorro_alto": {
   "sentido_1_a_6": 45.5,
   "sentido_6_a_1": 185.2
  }
 }
}