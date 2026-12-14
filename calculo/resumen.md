# Resumen del cálculo (generado por calculo.py)

## Validación a mano
{
 "amarillo_carretera_s": 3.3,
 "todo_rojo_tras_carretera_s": 1.0,
 "amarillo_lateral_s": 3.0,
 "todo_rojo_tras_lateral_cruce2_s": 3.6,
 "Webster_a_mano_Y0.30_s": 30.5,
 "caso_90s_demora_main_s": 14.9,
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

- semana/ninguno: q_pico=1050 C=65 saturado=False peorX=0.796 Gm=[36.4, 36.6, 36.6, 36.5, 36.7, 25.8] Gl=[17.4, 17.5, 17.5, 17.4, 17.5, 20.0] offsets=[0, 26, 32, 64, 2, 41]
    prog coord={'NB': {'demora': 14.2, 'paradas': 1.59, 'sin_parar': 0.338}, 'SB': {'demora': 18.8, 'paradas': 0.97, 'sin_parar': 0.215}}  azar={'NB': {'demora': 43.4, 'paradas': 2.8, 'sin_parar': 0.02}, 'SB': {'demora': 44.4, 'paradas': 2.87, 'sin_parar': 0.017}}
    cola95_m=[63.0, 62.0, 62.0, 63.0, 62.0, 82.0]  espera_ped_media=[None, None, None, None, None, None]
- semana/dos: q_pico=1050 C=70 saturado=False peorX=0.718 Gm=[39.8, 40.0, 40.0, 39.9, 40.1, 30.8] Gl=[19.0, 19.1, 19.1, 19.0, 19.1, 20.0] offsets=[0, 38, 34, 51, 69, 41]
    prog coord={'NB': {'demora': 13.9, 'paradas': 1.69, 'sin_parar': 0.371}, 'SB': {'demora': 17.7, 'paradas': 1.51, 'sin_parar': 0.05}}  azar={'NB': {'demora': 43.2, 'paradas': 2.69, 'sin_parar': 0.026}, 'SB': {'demora': 43.4, 'paradas': 2.72, 'sin_parar': 0.027}}
    cola95_m=[66.0, 65.0, 65.0, 66.0, 65.0, 82.0]  espera_ped_media=[np.float64(18.6), np.float64(18.5), np.float64(18.5), np.float64(18.6), np.float64(18.5), 0.0]
- semana/una: q_pico=1050 C=85 saturado=False peorX=0.681 Gm=[48.0, 42.1, 42.1, 39.4, 43.4, 42.9] Gl=[25.8, 32.0, 32.0, 34.5, 30.8, 22.9] offsets=[0, 37, 41, 25, 0, 71]
    prog coord={'NB': {'demora': 27.3, 'paradas': 2.43, 'sin_parar': 0.0}, 'SB': {'demora': 24.9, 'paradas': 1.68, 'sin_parar': 0.235}}  azar={'NB': {'demora': 63.6, 'paradas': 2.98, 'sin_parar': 0.017}, 'SB': {'demora': 62.2, 'paradas': 2.96, 'sin_parar': 0.016}}
    cola95_m=[78.0, 89.0, 89.0, 93.0, 86.0, 87.0]  espera_ped_media=[np.float64(20.7), np.float64(16.5), np.float64(16.5), np.float64(15.0), np.float64(17.3), 0.0]
- finde/ninguno: q_pico=1500 C=80 saturado=False peorX=0.885 Gm=[49.1, 49.4, 49.4, 49.2, 49.4, 40.8] Gl=[19.7, 19.7, 19.7, 19.7, 19.8, 20.0] offsets=[0, 23, 42, 65, 6, 27]
    prog coord={'NB': {'demora': 14.8, 'paradas': 2.09, 'sin_parar': 0.394}, 'SB': {'demora': 18.4, 'paradas': 2.17, 'sin_parar': 0.081}}  azar={'NB': {'demora': 39.7, 'paradas': 2.42, 'sin_parar': 0.039}, 'SB': {'demora': 38.6, 'paradas': 2.38, 'sin_parar': 0.048}}
    cola95_m=[110.0, 109.0, 109.0, 110.0, 109.0, 136.0]  espera_ped_media=[None, None, None, None, None, None]
- finde/dos: q_pico=1500 C=80 saturado=False peorX=0.885 Gm=[48.8, 49.1, 49.1, 48.9, 49.2, 40.8] Gl=[20.0, 20.0, 20.0, 20.0, 20.0, 20.0] offsets=[0, 17, 33, 56, 77, 18]
    prog coord={'NB': {'demora': 13.3, 'paradas': 1.71, 'sin_parar': 0.425}, 'SB': {'demora': 24.2, 'paradas': 2.26, 'sin_parar': 0.0}}  azar={'NB': {'demora': 38.7, 'paradas': 2.41, 'sin_parar': 0.044}, 'SB': {'demora': 39.4, 'paradas': 2.4, 'sin_parar': 0.043}}
    cola95_m=[111.0, 110.0, 110.0, 111.0, 110.0, 136.0]  espera_ped_media=[22.5, 22.5, 22.5, 22.5, 22.5, 0.0]
- finde/una: q_pico=1500 C=90 saturado=False peorX=0.914 Gm=[48.8, 47.1, 47.1, 44.4, 48.4, 47.7] Gl=[30.0, 32.0, 32.0, 34.5, 30.8, 23.1] offsets=[0, 38, 36, 56, 82, 9]
    prog coord={'NB': {'demora': 16.5, 'paradas': 1.08, 'sin_parar': 0.394}, 'SB': {'demora': 34.1, 'paradas': 2.37, 'sin_parar': 0.022}}  azar={'NB': {'demora': 61.5, 'paradas': 2.84, 'sin_parar': 0.02}, 'SB': {'demora': 60.6, 'paradas': 2.81, 'sin_parar': 0.025}}
    cola95_m=[142.0, 147.0, 147.0, 155.0, 143.0, 145.0]  espera_ped_media=[20.0, np.float64(18.7), np.float64(18.7), np.float64(17.1), np.float64(19.5), 0.0]
- feria/ninguno: q_pico=2150 C=120 saturado=True peorX=1.091 Gm=[79.3, 79.5, 79.5, 79.4, 79.6, 71.1] Gl=[29.5, 29.6, 29.6, 29.5, 29.6, 29.7] offsets=[0, 33, 35, 60, 57, 93]
    prog coord={'NB': {'demora': 14.5, 'paradas': 1.37, 'sin_parar': 0.483}, 'SB': {'demora': 23.3, 'paradas': 1.03, 'sin_parar': 0.096}}  azar={'NB': {'demora': 43.9, 'paradas': 2.07, 'sin_parar': 0.076}, 'SB': {'demora': 43.7, 'paradas': 2.08, 'sin_parar': 0.075}}
    cola95_m=[289.0, 287.0, 287.0, 288.0, 287.0, 498.0]  espera_ped_media=[None, None, None, None, None, None]
- feria/dos: q_pico=2150 C=90 saturado=True peorX=1.193 Gm=[48.8, 49.1, 49.1, 48.9, 49.2, 50.0] Gl=[30.0, 30.0, 30.0, 30.0, 30.0, 20.8] offsets=[0, 32, 35, 54, 77, 8]
    prog coord={'NB': {'demora': 12.6, 'paradas': 1.51, 'sin_parar': 0.472}, 'SB': {'demora': 35.8, 'paradas': 2.43, 'sin_parar': 0.0}}  azar={'NB': {'demora': 56.3, 'paradas': 2.79, 'sin_parar': 0.026}, 'SB': {'demora': 55.5, 'paradas': 2.72, 'sin_parar': 0.024}}
    cola95_m=[595.0, 584.0, 584.0, 592.0, 580.0, 550.0]  espera_ped_media=[20.0, 20.0, 20.0, 20.0, 20.0, 0.0]
- feria/una: q_pico=2150 C=95 saturado=True peorX=1.259 Gm=[48.8, 49.1, 49.1, 48.9, 49.2, 53.5] Gl=[35.0, 35.0, 35.0, 35.0, 35.0, 22.3] offsets=[0, 74, 83, 53, 24, 0]
    prog coord={'NB': {'demora': 22.8, 'paradas': 1.95, 'sin_parar': 0.021}, 'SB': {'demora': 25.2, 'paradas': 1.85, 'sin_parar': 0.274}}  azar={'NB': {'demora': 64.8, 'paradas': 2.84, 'sin_parar': 0.02}, 'SB': {'demora': 64.6, 'paradas': 2.85, 'sin_parar': 0.018}}
    cola95_m=[711.0, 700.0, 700.0, 707.0, 696.0, 536.0]  espera_ped_media=[18.9, 18.9, 18.9, 18.9, 18.9, 0.0]

## Umbral de saturación (q sentido pico, veh/h)
{"100": {"ninguno": 1700, "dos": 1600, "una": 1600}, "250": {"ninguno": 1700, "dos": 1600, "una": 1600}, "400": {"ninguno": 1700, "dos": 1600, "una": 1600}}

## Dónde estás (ciclo x % verde)
{"semana": {"q_pico": 1050, "demora_propuesta_media": 12.0, "C_propuesto": 70, "tabla": [{"ciclo": 60, "celdas": [{"verde_pct": 40, "demora": 41.1, "X": 0.97}, {"verde_pct": 50, "demora": 19.9, "X": 0.78}, {"verde_pct": 60, "demora": 13.5, "X": 0.65}, {"verde_pct": 70, "demora": 9.3, "X": 0.55}]}, {"ciclo": 90, "celdas": [{"verde_pct": 40, "demora": 39.1, "X": 0.9}, {"verde_pct": 50, "demora": 23.9, "X": 0.72}, {"verde_pct": 60, "demora": 16.4, "X": 0.6}, {"verde_pct": 70, "demora": 10.8, "X": 0.52}]}, {"ciclo": 120, "celdas": [{"verde_pct": 40, "demora": 44.4, "X": 0.87}, {"verde_pct": 50, "demora": 28.9, "X": 0.7}, {"verde_pct": 60, "demora": 19.6, "X": 0.58}, {"verde_pct": 70, "demora": 12.5, "X": 0.5}]}]}, "finde": {"q_pico": 1500, "demora_propuesta_media": 15.2, "C_propuesto": 80, "tabla": [{"ciclo": 60, "celdas": [{"verde_pct": 40, "demora": 199.9, "X": 1.39}, {"verde_pct": 50, "demora": 78.0, "X": 1.11}, {"verde_pct": 60, "demora": 24.7, "X": 0.92}, {"verde_pct": 70, "demora": 13.6, "X": 0.79}]}, {"ciclo": 90, "celdas": [{"verde_pct": 40, "demora": 165.4, "X": 1.29}, {"verde_pct": 50, "demora": 57.0, "X": 1.03}, {"verde_pct": 60, "demora": 24.2, "X": 0.86}, {"verde_pct": 70, "demora": 14.7, "X": 0.74}]}, {"ciclo": 120, "celdas": [{"verde_pct": 40, "demora": 155.1, "X": 1.24}, {"verde_pct": 50, "demora": 54.7, "X": 1.0}, {"verde_pct": 60, "demora": 27.3, "X": 0.83}, {"verde_pct": 70, "demora": 16.6, "X": 0.71}]}]}, "feria": {"q_pico": 2150, "demora_propuesta_media": 108.9, "C_propuesto": 90, "tabla": [{"ciclo": 60, "celdas": [{"verde_pct": 40, "demora": 467.7, "X": 1.99}, {"verde_pct": 50, "demora": 286.7, "X": 1.59}, {"verde_pct": 60, "demora": 165.9, "X": 1.32}, {"verde_pct": 70, "demora": 81.0, "X": 1.14}]}, {"ciclo": 90, "celdas": [{"verde_pct": 40, "demora": 413.3, "X": 1.85}, {"verde_pct": 50, "demora": 243.6, "X": 1.48}, {"verde_pct": 60, "demora": 130.4, "X": 1.23}, {"verde_pct": 70, "demora": 53.7, "X": 1.05}]}, {"ciclo": 120, "celdas": [{"verde_pct": 40, "demora": 393.8, "X": 1.78}, {"verde_pct": 50, "demora": 228.5, "X": 1.43}, {"verde_pct": 60, "demora": 118.0, "X": 1.19}, {"verde_pct": 70, "demora": 46.4, "X": 1.02}]}]}}

## Valor de 1 s por semáforo (MXN/año)
{"bajo": 41975, "medio": 71124, "alto": 73456}

## Ambulancia (semana)
{
 "recorrido completo (cruces 1-6)": {
  "sin_preempcion_espera": {
   "media": 41.9,
   "p90": 69.7
  },
  "sin_preempcion_cruza_rojo": {
   "media": 18.2,
   "p90": 36.0
  },
  "con_preempcion": {
   "media": 2.7,
   "p90": 5.0
  },
  "ahorro_bajo": {
   "media": 15.5,
   "p90": 31.0
  },
  "ahorro_alto": {
   "media": 39.1,
   "p90": 68.2
  },
  "por_sentido_ahorro_bajo": {
   "sentido_1_a_6": 15.6,
   "sentido_6_a_1": 15.4
  },
  "por_sentido_ahorro_alto": {
   "sentido_1_a_6": 37.3,
   "sentido_6_a_1": 41.0
  }
 },
 "desde la clínica (cruces 2-1)": {
  "sin_preempcion_espera": {
   "media": 18.5,
   "p90": 45.8
  },
  "sin_preempcion_cruza_rojo": {
   "media": 5.5,
   "p90": 12.0
  },
  "con_preempcion": {
   "media": 0.8,
   "p90": 2.0
  },
  "ahorro_bajo": {
   "media": 4.7,
   "p90": 10.0
  },
  "ahorro_alto": {
   "media": 17.7,
   "p90": 44.8
  },
  "por_sentido_ahorro_bajo": {
   "sentido_1_a_6": 4.6,
   "sentido_6_a_1": 4.7
  },
  "por_sentido_ahorro_alto": {
   "sentido_1_a_6": 15.8,
   "sentido_6_a_1": 19.6
  }
 },
 "mitad sur (1-3)": {
  "sin_preempcion_espera": {
   "media": 20.0,
   "p90": 46.3
  },
  "sin_preempcion_cruza_rojo": {
   "media": 8.2,
   "p90": 18.0
  },
  "con_preempcion": {
   "media": 1.3,
   "p90": 3.0
  },
  "ahorro_bajo": {
   "media": 6.9,
   "p90": 16.0
  },
  "ahorro_alto": {
   "media": 18.8,
   "p90": 45.3
  },
  "por_sentido_ahorro_bajo": {
   "sentido_1_a_6": 6.9,
   "sentido_6_a_1": 6.9
  },
  "por_sentido_ahorro_alto": {
   "sentido_1_a_6": 20.6,
   "sentido_6_a_1": 16.9
  }
 },
 "centro (2-3)": {
  "sin_preempcion_espera": {
   "media": 11.4,
   "p90": 27.7
  },
  "sin_preempcion_cruza_rojo": {
   "media": 4.7,
   "p90": 12.0
  },
  "con_preempcion": {
   "media": 0.9,
   "p90": 2.0
  },
  "ahorro_bajo": {
   "media": 3.8,
   "p90": 10.0
  },
  "ahorro_alto": {
   "media": 10.6,
   "p90": 26.1
  },
  "por_sentido_ahorro_bajo": {
   "sentido_1_a_6": 3.8,
   "sentido_6_a_1": 3.9
  },
  "por_sentido_ahorro_alto": {
   "sentido_1_a_6": 12.0,
   "sentido_6_a_1": 9.1
  }
 },
 "solo cruce 1": {
  "sin_preempcion_espera": {
   "media": 8.6,
   "p90": 25.6
  },
  "sin_preempcion_cruza_rojo": {
   "media": 2.6,
   "p90": 6.0
  },
  "con_preempcion": {
   "media": 0.4,
   "p90": 1.0
  },
  "ahorro_bajo": {
   "media": 2.2,
   "p90": 5.0
  },
  "ahorro_alto": {
   "media": 8.1,
   "p90": 24.6
  },
  "por_sentido_ahorro_bajo": {
   "sentido_1_a_6": 2.2,
   "sentido_6_a_1": 2.2
  },
  "por_sentido_ahorro_alto": {
   "sentido_1_a_6": 8.2,
   "sentido_6_a_1": 8.1
  }
 }
}

## Ambulancia (feria)
{
 "recorrido completo (cruces 1-6)": {
  "sin_preempcion_espera": {
   "media": 72.8,
   "p90": 143.1
  },
  "sin_preempcion_cruza_rojo": {
   "media": 17.3,
   "p90": 36.0
  },
  "con_preempcion": {
   "media": 2.7,
   "p90": 6.0
  },
  "ahorro_bajo": {
   "media": 14.6,
   "p90": 32.0
  },
  "ahorro_alto": {
   "media": 70.0,
   "p90": 140.1
  },
  "por_sentido_ahorro_bajo": {
   "sentido_1_a_6": 15.5,
   "sentido_6_a_1": 13.7
  },
  "por_sentido_ahorro_alto": {
   "sentido_1_a_6": 31.8,
   "sentido_6_a_1": 108.3
  }
 }
}