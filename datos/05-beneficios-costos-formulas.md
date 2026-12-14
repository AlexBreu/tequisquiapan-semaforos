# 05. Beneficios, costos y fórmulas: retemporización + preempción (Tequisquiapan)

Todas las fuentes se abrieron el **2026-12-14**. "Wayback" = copia de archive.org de la página oficial, porque ops.fhwa.dot.gov, highways.dot.gov, mutcd.fhwa.dot.gov y fhwa.dot.gov no respondieron desde aquí. "Cálculo propio" = yo dividí un total entre un conteo; no es cifra publicada. Los precios en USD no se convirtieron a pesos.

**No abierto (no se afirma nada de ellos como fuente directa):** HCM 6.ª/7.ª ed. (de paga), ITE Traffic Engineering Handbook, Webster y Cobbe 1958 (original), Signal Timing Manual 2.ª ed. = NCHRP 812 (403), artículo de Sunkari 2004 (ITE Journal), IMT Notas 201, parámetros de la SHCP, ComprasMX/CompraNet, el anexo de la licitación MSLP-54-2022 de San Luis Potosí (error de certificado; no lo forcé).

## 1. Beneficios documentados

**Retemporización y coordinación.** El Manual FHWA (1.ª ed., 2008, ya reemplazado) resume: demora -15 a -40 %, tiempo de viaje hasta -25 %, paradas -10 a -40 %, combustible hasta -10 %, beneficio/costo 40:1 o más. Cita fuentes secundarias (ITE 2005, borrador) y no da el desglose. Las cifras con datos propios más sólidas son los programas de Texas, medidos antes/después:

- Texas TLS I (1992): 2,243 semáforos retemporizados en 44 ciudades; demora -24.6 %, paradas -14.2 %, combustible -9.1 %.
- Texas TLS II (1995): 1,348 cruces; demora -29.6 %, paradas -11.5 %, combustible -13.5 %.

Estos programas incluían reemplazo de controladores viejos y valores unitarios de EE. UU., así que las cifras porcentuales sirven pero **no hay que trasladar las razones B/C (62:1, 32:1)**. Boston (2010) calculó 83:1 solo con retemporizar 60 intersecciones, solo en 3 horas pico de días hábiles.

**Cuándo se invierte o se reduce el beneficio:**
- El modelo de Webster deja de ser válido al acercarse a saturación (Y→1). FHWA: con saturación, las soluciones de "máximo ancho de banda" funcionan mal y conviene acortar ciclo; los planes que buscan el mayor ancho de banda **aumentan** demora y combustible de la red.
- El beneficio decae con el tiempo: FHWA sugiere revisar cada 24–30 meses (estudio de Carolina del Norte).
- Sin demanda de tráfico, retemporizar casi no rinde. Los porcentajes de Texas vienen de redes con tiempos obsoletos; si los de Tequisquiapan ya son razonables, el rango bajo es el realista.

**Preempción para emergencias:**
- Denver, 1978 (estudio de la ciudad, 90 días, 3 estaciones, 75 cruces): tiempo de respuesta -14 a -23 %, unos 70 s por salida en rutas de 3 a 6 semáforos. Es la única medición de campo abierta. El jefe de bomberos de Plano estima -10 a -20 % (opinión, no estudio).
- Simulación McHale (2002): ahorro de la ambulancia de 0 % a -66 % según el momento del ciclo en que llega. Ese rango muestra que **el beneficio promedio depende de qué tan seguido llega en rojo**.
- Efecto en tráfico transversal: +1.1 a +3.3 % de tiempo de viaje en una hora (McHale, simulación); +1.6 % en el corredor Route 7 de Virginia (FHWA-RD-99-070, 1999, simulación). Ojo: los autores de Route 7 atribuyen lo "menor" a cruces muy separados y ciclos muy largos; **su corredor (110 m entre dos cruces) es lo contrario**, así que es probable un efecto mayor y más cadenas de recuperación de coordinación. En Fairfax las colas laterales "se alargaron un poco" y se despejaron en el primer verde.
- Seguridad de emergencias: más del 25 % de los choques de vehículos de emergencia ocurren en cruces semaforizados (FARS 2003 vía FHWA). Plano: 7 de 22 choques (1981–83) eran evitables con preempción; en 20 años después hubo 4 choques en cruces.

**Seguridad por tiempos y peatones:**
- Amarillos según ITE: -36 a -50 % pasos en rojo, -8 a -14 % choques totales, -12 % con heridos (NCHRP 731, 2011, vía FHWA-SA-21-043).
- Cuenta regresiva peatonal: -8 % choques totales, -9 % con peatones (solo 90 % de confianza), -12 % por alcance (FHWA-HRT-19-045, 2019; Charlotte y Filadelfia).

**México/Latinoamérica:** NO ENCONTRADO un estudio antes/después con porcentajes verificables. León, Gto. (ACB 2024) modela un ajuste de 5 s a favor de la vialidad principal en 205 cruces; es un supuesto de modelo, no medición.

## 2. Costos (MXN)

Retemporizar = horas de ingeniería (aforos, modelo, ajuste de controlador) si el controlador ya acepta planes y reloj/comunicación; renovar equipo es otra magnitud. Precios de catálogo (Syscom exige inicio de sesión; Cyberpuerta solo vende control de acceso; Mercado Libre pide cuenta) y licitaciones (ComprasMX no accesible) = **POR COTIZAR**.

Orden de magnitud para sus 6 cruces (cálculo propio con las cifras de León): retemporizar ≈ 0.25–0.55 millones; renovar electrónica + detectores ≈ 3–4 millones con IVA; cruce nuevo completo ≈ 1.7–2 millones **cada uno**. La preempción (USD, 2003) es pequeña frente a eso, pero su precio en México está por cotizar.

## 3. Fórmulas

- **Webster:** C = (1.5L + 5)/(1 − Y); L = tiempo perdido por ciclo; Y = suma de razones de flujo críticas; redondear a múltiplo de 5 s (manual de Idaho). Confirmada en FHWA STM 1.ª ed., Ec. 6-1 (texto alternativo de la imagen). Referencia original: el STM imprime "Road Research Technical Paper No. 30"; una cita secundaria dice No. 39 (Webster y Cobbe, 1958). **No pude resolver la discrepancia sin abrir el original.**
- **Alternativa HCM:** C = L/[1 − min(CS,RS)/RS], RS = 1,710·FHP·fa (HCM 2000, según STM Ec. 6-2). Mínimo 60 s, máximo ~150 s (sugerido). No confirmado en HCM 6/7.
- **Amarillo + todo-rojo (forma ITE):** CP = [t + 1.47v/(2(a+32.2g))] + [(W+Lv)/(1.47v)], v en mph, pies; t = 1.0 s, a = 10 ft/s², Lv = 20 ft (STM 1.ª ed., Ec. 5-2; ADOT 2018, que usa ITE). Equivale a t + v/(2a+2Gg) con v en ft/s. MUTCD 11.ª ed. §4F.17: amarillo de 3 a 6 s (guía), rojo de despeje no mayor a 6 s. Si usa m/s: a = 3.05 m/s², G = 9.81 m/s². Handbook ITE no abierto.
- **Tiempo peatonal:** **No pude confirmar "3.5 s + L/v".** Lo que sí está en MUTCD 11.ª ed. (dic. 2023) §4I.06: verde peatón ("Walk") ≥ 7 s (opción de 4 s con pocos peatones); intervalo de cambio = L / 3.5 ft/s (1.07 m/s) desde el bordillo hasta el lado lejano; intervalo "buffer" ≥ 2 s; cuenta regresiva obligatoria si el cambio dura más de 7 s (§4I.04). La ecuación HCM Gp = 3.2 + L/Sp + término por volumen solo la vi en resúmenes secundarios (no confirmada).
- **Flujo de saturación base:** 1,900 pcphpl (HPMS Field Manual, apéndice N, basado en HCM 2000). McTrans (UF, jul-2026) dice que el HCM sugiere 1,750 pc/h/carril para zonas con menos de 250,000 habitantes, lo cual **probablemente aplica a Tequisquiapan**; sin abrir el HCM. STM da 1,800 como aproximación.
- **Ancho de banda y desfase:** el STM define ancho de banda (diferencia entre primera y última trayectoria que viaja a la velocidad de progresión) y dice que el desfase debe considerar velocidad y distancia entre cruces; la ecuación desfase = distancia/velocidad de progresión es práctica estándar pero no viene impresa como fórmula en lo que abrí. Con 110 m entre dos cruces, almacenamiento y formación de colas importan más que el ancho de banda. MUTCD/STM: semáforos a menos de 800 m deberían coordinarse (el texto es del STM 2008; no lo encontré en MUTCD 11.ª).
- **Reparto de verdes:** proporcional a las razones de flujo críticas, g_i = (C − L)·y_i/Y: **no confirmado** en fuente abierta.

## 4. Valor del tiempo y costo de la congestión

IMCO 2026 no incluye Tequisquiapan (no aparece entre las 44 zonas); la zona de Querétaro sirve solo como proxy regional. No hallé el valor SHCP.

## Tablas finales

### Beneficios

| Valor | Unidad | Año | Fuente URL | Confianza |
|---|---|---|---|---|
| -15 a -40 | % demora (retemporización, resumen) | 2008 | https://web.archive.org/web/2023/https://ops.fhwa.dot.gov/publications/fhwahop08024/chapter1.htm | Media |
| -10 a -40 | % paradas | 2008 | misma | Media |
| hasta -25 | % tiempo de viaje | 2008 | misma | Media |
| -24.6 / -14.2 / -9.1 | % demora / paradas / combustible (TLS I, 2,243 semáforos) | 1992 | https://static.tti.tamu.edu/tti.tamu.edu/documents/TTI-1992-ID14823.pdf | Alta |
| -29.6 / -11.5 / -13.5 | % demora / paradas / combustible (TLS II, 1,348 cruces) | 1995 | https://library.ctr.utexas.edu/hostedPDFs/tti/3010-1F-V1.pdf | Alta |
| 83:1 (retemporizar 60 cruces) | B/C, solo horas pico | 2010 | https://www.cityofboston.gov/images_documents/The%20Benefits%20of%20Traffic%20Signal%20Retiming%20Report_tcm3-18554.pdf | Media |
| 24–30 | meses entre retemporizaciones | 2004–09 | https://web.archive.org/web/2023/https://ops.fhwa.dot.gov/publications/fhwahop09006/app_c.htm | Media |
| -14 a -23 (≈70 s) | % tiempo de respuesta con preempción | 1978 | https://www.govinfo.gov/content/pkg/GOVPUB-TD2-PURL-gpo150740/pdf/GOVPUB-TD2-PURL-gpo150740.pdf | Media |
| -10 a -20 | % respuesta, estimación del jefe de bomberos de Plano | 2006 | misma | Baja |
| 0 a -66 | % ahorro de la ambulancia según llegada en el ciclo (simulación) | 2002 | https://vtechworks.lib.vt.edu/bitstreams/9716c525-ecfe-4194-81e7-5a13327c5ca3/download | Media |
| +1.1 a +3.3 | % tiempo de viaje de tráfico general (1 h, simulación) | 2002 | misma | Media |
| +1.6 | % tiempo de viaje promedio (Route 7, simulación; cruces muy separados) | 1999 | https://rosap.ntl.bts.gov/view/dot/35851 | Media |
| >25 | % choques de vehículos de emergencia en cruces semaforizados | 2003 | govinfo (arriba) | Media |
| -36 a -50 / -8 a -14 / -12 | % pasos en rojo / choques totales / con heridos (amarillos ITE) | 2011 | https://web.archive.org/web/2024id_/https://highways.dot.gov/safety/proven-safety-countermeasures/yellow-change-intervals | Alta |
| -8 / -9 / -12 | % choques totales / con peatones / por alcance (cuenta regresiva) | 2019 | https://web.archive.org/web/2024id_/https://www.fhwa.dot.gov/publications/research/safety/19045/19045.pdf | Alta |

### Costos

| Valor | Unidad | Año | Fuente URL | Confianza |
|---|---|---|---|---|
| 77,803 | MXN/cruce sin IVA, medida de optimización de controladores (es el 10 % de la inversión del proyecto; incluye aforos y obra civil menor) | 2024 | https://leon.gob.mx/modulos/img/documentos/tesoreria/Inversion%20Publica/Analisis%20Costo%20Beneficio/2024/ACB%20Mejora%20Integral%20y%20Gesti%C3%B3n%20de%20la%20Movilidad.pdf | Baja |
| ≈16,300 + ≈23,600 | MXN/cruce con IVA, estudio de ingeniería + parametrización (320 cruces; cálculo propio) | 2020 | https://leon.gob.mx/modulos/img/documentos/tesoreria/Inversion%20Publica/Analisis%20Costo%20Beneficio/2020/ACB%20modernizaci%C3%B3n%20sistema%20centralizado%20de%20sem%C3%A1foros%20%282020%29.PDF | Media |
| ≈643,600 / ≈304,000 | MXN/cruce, renovación de electrónica (2020 con IVA, 300 cruces; 2024 sin IVA, 205; cálculo propio) | 2020 / 2024 | León 2020 / León 2024 (arriba) | Media |
| ≈62,800 / ≈138,100 | MXN/cruce, detectores (cálculo propio; 2020 con IVA, 2024 sin IVA; conteo de cruces supuesto) | 2020 / 2024 | León 2020 / 2024 | Baja |
| ≈283,700 | MXN por UPS, 83 equipos con IVA (cálculo propio) | 2020 | León 2020 | Media |
| ≈2,000,000 | MXN por cruce nuevo (semáforo, controlador, accesibilidad), declaración de funcionario | 2025 | https://ruptura360.mx/gobierno/semaforos-inician-modernizacion/ | Media |
| 1,742,237 | MXN, un cruce en Acapulco (2 estructuras vehiculares, 4 peatonales, 26 LED vehiculares, 24 peatonales) | 2023 | https://acapulco.gob.mx/2023/06/supervisa-abelina-lopez-funcionamiento-de-semaforos-en-costera | Alta |
| 280,000,000 (≈1.34 M/cruce, cálculo propio) | MXN, modernizar 209 cruceros de Mexicali | 2026 | https://www.elimparcial.com/mxl/mexicali/2026/03/03/se-requieren-280-millones-de-pesos-para-modernizar-semaforos-en-mexicali/ | Baja |
| 2–3 / 2–5 / 0.7–2.1 | miles USD: receptor / selector de fase por cruce; emisor por vehículo (preempción óptica, USD 2003) | 2003 | govinfo (arriba), tabla 6 | Media |
| 4,000–8,000 | USD por cruce con preempción (Fairfax 4–6 mil en 2 accesos; Plano 5–8 mil en 4 accesos, de >105 mil USD el semáforo completo) | 2003–06 | govinfo (arriba) | Media |
| POR COTIZAR | controlador con GPS/comunicación, cabezas LED, detectores de video/radar, preempción óptica/GPS/acústica, cuenta regresiva, consultoría, cruce completo en Querétaro | n/a | Syscom, Cyberpuerta, Mercado Libre (sin precio público), ComprasMX (sin acceso) | n/a |

### Fórmulas y parámetros

| Valor | Unidad | Año | Fuente URL | Confianza |
|---|---|---|---|---|
| C = (1.5L+5)/(1−Y) | s | 2008 / n.d. | https://web.archive.org/web/2023/https://ops.fhwa.dot.gov/publications/fhwahop08024/chapter6.htm ; https://web.archive.org/web/2023id_/https://www.webpages.uidaho.edu/niatt_labmanual/Chapters/signaltimingdesign/theoryandconcepts/CycleLengthDetermination.htm | Media (original 1958 no abierto) |
| CP = t + 1.47v/(2(a+32.2g)) + (W+Lv)/(1.47v); t=1.0, a=10 ft/s², Lv=20 ft | s | 2008 / 2018 | https://web.archive.org/web/2023/https://ops.fhwa.dot.gov/publications/fhwahop08024/chapter5.htm ; https://web.archive.org/web/2024id_/https://azdot.gov/sites/default/files/2019/05/tgp0621-2018-01.pdf | Media |
| Amarillo 3–6; todo-rojo ≤ 6; walk ≥ 7 (4 opc.); 3.5 ft/s; buffer ≥ 2 | s | 2023 | https://web.archive.org/web/2024id_/https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/part4.pdf | Alta |
| 3.5 s + L/v (peatonal) | s | n/a | NO CONFIRMADO como está escrito | n/a |
| Flujo de saturación base 1,900 (1,750 si < 250 mil hab.) | pcphpl | 2000s / 2026 | https://web.archive.org/web/2024id_/https://www.fhwa.dot.gov/ohim/hpmsmanl/appn5.cfm ; https://mctrans.ce.ufl.edu/?p=9874 | Media / Baja (HCM no abierto) |
| 0.017 (trabajo) / 0.010 (placer) | MXN por segundo por pasajero ≈ 61 y 36 MXN/h (IMT Notas 201, ene–feb 2023; conversión propia; la tabla del propio ACB usa 0.016 y 64 % vs 72 % de viajes de trabajo, inconsistente) | 2023 | https://leon.gob.mx/modulos/img/documentos/tesoreria/Inversion%20Publica/Analisis%20Costo%20Beneficio/2024/ACB%20Mejora%20Integral%20y%20Gesti%C3%B3n%20de%20la%20Movilidad.pdf | Baja (de segunda mano) |
| 5,101 y 80 h; auto privado 4,354 y 69 h (≈ 63 MXN/h, cálculo propio) | MXN/persona/año; h/persona/año, zona metropolitana de Querétaro | 2026 | https://imco.org.mx/wp-content/uploads/2026/10/Investigacion_Costo-del-trafico-2026.pdf | Media (proxy; Tequisquiapan no incluido) |
| Parámetros SHCP de valor del tiempo | n/a | n/a | NO ENCONTRADO | n/a |

## Resumen defendible

- Retemporización con coordinación: demora -15 a -30 %, paradas -10 a -15 % (Texas, FHWA); si los tiempos actuales ya son razonables, espere el extremo bajo.
- Preempción: -14 a -23 % de tiempo de respuesta (Denver 1978, evidencia antigua) a costa de +1 a +3 % de tiempo de viaje del tráfico general, probablemente más con cruces a 110 m.
- Retemporizar es casi cero (≈ 40–90 mil MXN por cruce según León); renovar electrónica y detectores ≈ 0.5–0.7 millones por cruce; cruce nuevo ≈ 1.7–2 millones.
