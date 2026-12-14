# 01 - Tránsito, jurisdicción y siniestros: MEX-120 en Tequisquiapan, Qro.

Todas las fuentes se abrieron el **2026-12-14**. Los PDF, hojas de cálculo y CSV se descargaron y se leyeron en local. Donde algo no se pudo abrir o leer, dice NO ENCONTRADO o NO LEÍDO.

## Fuentes (clave: URL)

- **[F1]** SICT, Datos Viales 2025 Querétaro (datos de 2024): https://micrs.sct.gob.mx/images/DireccionesGrales/DGST/Datos_Viales_2025/22_DV2025_Queretaro.pdf
- **[F2]** SICT, Datos Viales 2024 Querétaro (datos de 2023): https://micrs.sct.gob.mx/images/DireccionesGrales/DGST/Datos_Viales_2024/22_QRO_DV2024.pdf
- **[F3]** Ley de Caminos, Puentes y Autotransporte Federal (reforma DOF 14-11-2025): https://www.diputados.gob.mx/LeyesBiblio/pdf/LCPAF.pdf
- **[F4]** Reglamento Interior de la Secretaría de Seguridad Pública y Tránsito Municipal (Periódico Oficial, 20-jun-2025): https://www.tequisquiapan.gob.mx/uploads/ARTICULO66/FRACCION%201%20MARCO%20NORMATIVO/NORMATIVA/REGLAMENTO%20INTERIOR%20DE%20LA%20SECRETARIA%20DE%20SEGURIDAD%20PUBLICA%20Y%20TRANSITO%20MUNICIPAL%20DE%20TEQUISQUIAPAN.pdf
- **[F5]** Directorio municipal, art. 66 fr. VI, 1er trimestre 2026: https://www.tequisquiapan.gob.mx/uploads/ARTICULO66/FRACCION%206%20DIRECTORIO/LTAIPEQArt66FraccVI_1ertrimestre2026.xlsx (copia idéntica en `..._1erT2026.xlsx`)
- **[F6]** INEGI, ATUS datos abiertos 1997-2023: https://www.inegi.org.mx/contenidos/programas/accidentes/datosabiertos/atus_anual_csv.zip
- **[F7]** El Universal Querétaro, 7-may-2013: https://www.eluniversalqueretaro.mx/portada/07-05-2013/rehabilitaran-la-carretera-120/
- **[F8]** Crónica Regional, 27-jul-2026: https://www.cronicaregional.com.mx/tequisquiapan/sict-inicia-rehabilitacion-de-carretera-federal-120-en-coordinacion-con-el-municipio-de-tequisquiapan/
- **[F9]** SCT, inauguración de entronques, 24-ene-2020: https://thelogisticsworld.com/transporte/sct-pone-en-operacion-infraestructura-en-queretaro
- **[F10]** Al Diálogo, 30-jun-2026: https://aldialogo.mx/municipio-de-tequisquiapan/2026/06/30/tequisquiapan-alista-varias-obras-viales-y-enfocadas-al-agua
- **[F11]** Ley de Tránsito del Estado de Querétaro (texto anterior): https://www.gob.mx/cms/uploads/attachment/file/173009/LEY_TRANSITO_ESTADO_QUERETARO.pdf
- **[F12]** Directorio, versión de oct-dic 2024 (titular anterior): https://www.tequisquiapan.gob.mx/uploads/ARTICULO66/FRACCION%206%20DIRECTORIO/LTAIPEQArt66FraccVI.xlsx

---

## 1. Tránsito (SICT, Datos Viales)

Cada fila del libro es una estación y un sentido. Hay que sumar los sentidos 1 y 2 para obtener el TDPA bidireccional. Verifiqué que D = 12,666 / 23,832 = 0.531 coincide con el libro, así que la suma es correcta. K' parece el factor horario, pero su definición **no está en el PDF** y no la verifiqué.

**Las estaciones SICT enmarcan el corredor** (el semáforo más cercano está a la distancia indicada; la calculé yo con las coordenadas del libro y `osm-semaforos.json`):

| Estación (MEX-120 clave 00183; QRO-200 clave 22502) | Dist. | TDPA 2024 | TDPA 2023 |
|---|---|---|---|
| MEX-120 km 19.80 "T. Der. Tequisquiapan", tipo 1, **extremo sur** (20.5132, -99.9057) | 1.0 km | 12,666 + 11,166 = **23,832** | 24,669 |
| MEX-120 km 19.80 "T. Der. Tequisquiapan", tipo 3, **extremo norte** (20.5435, -99.9020) | 1.55 km | 11,333 + 11,044 = **22,377** | 22,463 |
| QRO-200 km 57.40 "Tequisquiapan" (fin de la QRO-200, sentido 0) (20.5338, -99.8976) | **0.49 km** | **12,237** | 10,938 |
| QRO-200 km 56.90 cruce con MEX-120 (20.5288, -99.9148) | 1.6 km | 5,434 + 5,403 = 10,837 | 10,787 |

**Composición 2024 (%)**, MEX-120 km 19.80 norte, sentidos 1 y 2: autos 89.0 y 87.8; buses 1.6 y 1.8; C2 2.7 y 3.1; C3 1.2 y 1.4; T3S2 1.1 y 1.3; T3S3 0.7 y 0.7; T3S2R4 0.3 y 0.3; otros 0.2 y 0.2; motos 3.2 y 3.4; camiones totales 6.2 y 7.0. D = 0.506; K' = 0.093 y 0.089.
QRO-200 km 57.40: autos 87.5, buses 0.8, C2 3.1, C3 0.7, T3S2 0.5, T3S3 0.3, T3S2R4 0.4, otros 0.2, motos 6.5, camiones 5.2. D = 0.525; K' = 0.076. Esta composición es idéntica en 2023 y 2024, probablemente arrastrada.
La columna de motos no tiene encabezado en el texto extraído. La identifiqué porque cuadra a 100 %.

**Estimación mía, no dato SICT:** con TDPA 22,377 y K' cercano a 0.09, la hora de proyecto sería de unos 2,000 veh/h bidireccionales y unos 1,000 en el sentido principal. Solo vale si K' es ese factor. Los aforos propios del estudio deben sustituirla.

**Otras cifras y documentos:**
- **[F9]** (2020) dice "18 mil 600 vehículos" diarios por cada entronque (Libramiento Ezequiel Montes y Desnivel "Yextho", este último de 600 m en Tequisquiapan). No lo llama TDPA y no da el año del aforo.
- Programa Municipal de Desarrollo Urbano abreviado (Periódico Oficial, 16-dic-2022): PDF escaneado, lo leí con OCR parcial. Solo cita "alta movilidad estudiantil y laboral a San Juan del Río" y no trae aforos. Su mapa de estructura vial rotula la "120" como Carretera Federal. https://www.tequisquiapan.gob.mx/uploads/ARTICULO66/FRACCION%201%20MARCO%20NORMATIVO/NORMATIVA/62.%20PROGRAMA%20MUNICIPAL%20DE%20DESARROLLO%20URBANO%20-%20abreviada.pdf
- Plan Municipal de Desarrollo 2024-2027 (145 páginas escaneadas) y Reglamento de Tránsito y Vialidad municipal (57 páginas escaneadas): **NO LEÍDOS**. El OCR es demasiado lento y la búsqueda web no devolvió su texto. El reglamento podría decir quién autoriza semáforos.
- Programa Municipal de Seguridad Pública 2025-2027: solo estadística de delitos.
- Estudio de movilidad, aforo municipal o tiempos de espera en los cruces: **NO ENCONTRADO** (varias búsquedas web y las páginas del municipio).

---

## 2. Jurisdicción

La pregunta tiene tres partes distintas.

### Dueño y jurisdicción de la vía: SICT (documentado)
- **[F1]** (índice) clasifica MEX-120 San Juan del Río - Xilitla como "RED FEDERAL LIBRE" y Querétaro - Tequisquiapan (QRO-200) como "RED ESTATAL LIBRE".
- **[F3]** art. 5: "Es de jurisdicción federal todo lo relacionado con los caminos, puentes, así como el **tránsito** y los servicios de autotransporte federal que en ellos operan". El art. 8 fr. IX exige permiso de la Secretaría para "construcción, modificación o ampliación de las obras en el derecho de vía". El art. 25 permite que la SICT convenga con los municipios el paso por poblaciones, "dejando la vigilancia y regulación del tránsito dentro de la zona urbana a las autoridades locales".
- **[F7]** (2013): la rehabilitación municipal de unos 3 km de la 120 incluía "eliminación de semáforos" y rotondas. La nota llama al tramo "de carácter federal que hoy está bajo control del municipio en materia de seguridad". La SCT dio su "visto bueno", el Estado aportó 10 millones y el Municipio 6 millones. Es el mejor indicio de la práctica real, pero tiene 13 años.
- **[F8]** (jul-2026): la conservación periódica es de la SICT, por el Centro SICT Querétaro (director general Carlos García Villaseñor): 96 millones de pesos en total, de los que la nota detalla 57.8 (53.55 en San Juan del Río - Xilitla km 10+000 al 31+000 y 4.26 en el ramal estación tren Bernal). El km 19.5 al 19.8 queda dentro de ese rango. El Municipio participó "en coordinación". La nota no menciona semáforos.
- **[F10]** (jun-2026): el alcalde la llama "carretera estatal 120". Es una imprecisión frente a [F1].

### Operador y autorizador de los semáforos: NO CONFIRMADO
- NO ENCONTRADO: convenio SICT-Estado-Municipio de transferencia o de paso por poblaciones en el tramo urbano; noticia o documento sobre quién instaló, paga la energía o mantiene cada controlador. Probé varias búsquedas web y las páginas del municipio.
- **[F4]** arts. 35, 38 y 39: la **Coordinación de Tránsito y Auxilio Vial** controla la circulación "en las vialidades a cargo del Municipio", y la **Jefatura del Departamento de Ingeniería Vial** se encarga de la "instalación, remoción o reubicación de los dispositivos de control de tránsito y de la geometría vial municipal". El texto cubre vialidades municipales y no menciona tramos federales.
- **[F11]** (ley estatal de tránsito, abrogada según nota del 24-nov-2026 por una nueva Ley de Movilidad y Seguridad Vial): arts. 13 y 14 ponen como municipales las vías dentro de las poblaciones y como estatales las que entroncan con vías federales. La nueva ley no se leyó. https://grupoanimal.mx/queretaro/politica/presion-ciudadana-auditoria-ley-movilidad-queretaro
- No abrí dos notas (Noticias de Querétaro 2024 y El Sol de San Juan del Río 2013; HTTP 403 desde la herramienta de lectura). No las cito.

**Lectura de trabajo (hipótesis):** el dueño es la SICT, y en la práctica el Municipio vigila el tránsito urbano y probablemente opera los semáforos (patrón de [F7]). Está sin documentar quién autoriza cambios de fases o de equipo. Con [F3] art. 8 fr. IX, cualquier obra en el derecho de vía necesita permiso de la SICT. Para cerrarlo hace falta una solicitud de transparencia al Centro SICT Querétaro (convenio, permisos, responsable de cada controlador) y otra a la Secretaría municipal.

### Dependencia municipal y titular
- **Nombre exacto:** Secretaría de Seguridad Pública y Tránsito Municipal. No existe una "dirección de tránsito" aparte: Tránsito es una coordinación dentro de ella.
- **Titular, según [F5] (periodo 1-ene a 31-mar-2026, último directorio publicado; el archivo se modificó el 2026-04-27):** [nombre omitido: verificar en el directorio oficial], "Secretario de Seguridad Pública y Tránsito Municipal", fecha de alta 02/01/2025. El directorio de oct-dic 2024 [F12] muestra a otra persona en el cargo, así que el cambio es coherente. No hallé nota de prensa que lo confirme.
- Los titulares de la Coordinación de Tránsito y de Ingeniería Vial no aparecen en el directorio.

---

## 3. Siniestros (INEGI, ATUS)

**[F6]** es el CSV de ATUS 1997-2023 (cifras definitivas 2023, actualizado el 2024-08-19). Filtré el municipio 22-017 y conté registros.

**Límite de cobertura.** INEGI explica que los datos los aportan gobiernos estatales y municipales sobre incidentes "en el ámbito de su jurisdicción", y los metadatos hablan de zonas no federales. Es probable que los choques en la carretera federal atendidos por la Guardia Nacional **no estén** en ATUS. Eso no está verificado y subestimaría el corredor.

| Año | Accidentes | Fatales | No fatales | Solo daños | Muertos | Heridos |
|---|---|---|---|---|---|---|
| 2019 | 373 | 6 | 32 | 335 | 8 | 56 |
| 2020 | 407 | 15 | 29 | 363 | 16 | 59 |
| 2021 | 415 | 7 | 41 | 367 | 7 | 60 |
| 2022 | 439 | 10 | 32 | 397 | 15 | 37 |
| 2023 | **504** | 10 | 47 | 447 | 10 | 65 |

Muertos y heridos son sumas mías de las columnas de víctimas.

**2023 por tipo (504):** colisión con vehículo automotor 304; objeto fijo 76; salida del camino 46; motocicleta 36; caída de pasajero 15; volcadura 14; atropellamiento 5; animal 5; ciclista 2; otro 1.
**2023 por zona:** intersección urbana 150; no intersección urbana 59; carretera estatal 104; otro camino 178; camino rural 13.

**2024 y 2025: NO OBTENIDO.** La consulta interactiva dice "1997 a 2025" y el programa de INEGI lista metadatos de 2024, pero el único ZIP de datos abiertos que existe en la ruta oficial llega a 2023. Probé otras rutas de ZIP (devuelven HTML), la página renderizada con Chrome y el PDF de microdatos 2025 (cifrado). La consulta OLAP necesita un formulario que no pude automatizar: https://www.inegi.org.mx/sistemas/olap/proyectos/bd/continuas/transporte/accidentes.asp

---

## Tabla final de cifras

| Valor | Unidad | Año | Fuente | Confianza |
|---|---|---|---|---|
| 22,377 | veh/día, ambos sentidos (MEX-120 km 19.80 norte) | 2024 | [F1] | Alta |
| 23,832 | veh/día, ambos sentidos (MEX-120 km 19.80 sur) | 2024 | [F1] | Alta |
| 12,237 | veh/día (QRO-200 km 57.40 Tequisquiapan) | 2024 | [F1] | Alta |
| 10,938 | veh/día (QRO-200 km 57.40) | 2023 | [F2] | Alta |
| 10,837 | veh/día (QRO-200 km 56.90 cruce con MEX-120) | 2024 | [F1] | Alta |
| 6.2 / 7.0 | % camiones, sentido 1 / 2 (MEX-120 norte) | 2024 | [F1] | Alta |
| 5.2 | % camiones (QRO-200 km 57.40) | 2024 | [F1] | Media (idéntico a 2023) |
| 0.506 | D, factor direccional (MEX-120 norte) | 2024 | [F1] | Alta |
| 0.089-0.093 | K', factor horario (MEX-120 norte) | 2024 | [F1] | Media (definición no verificada) |
| ~2,000 | veh/h, hora de proyecto (estimación propia: TDPA x K') | 2024 | derivado de [F1] | Baja |
| 18,600 | veh/día por entronque, no etiquetado TDPA | 2020 | [F9] | Baja (año del aforo desconocido) |
| 504 | accidentes ATUS, Tequisquiapan | 2023 | [F6] | Alta (solo zonas no federales) |
| 439 / 415 / 407 / 373 | accidentes ATUS | 2022 / 2021 / 2020 / 2019 | [F6] | Alta |
| 10 / 10 / 65 | fatales / muertos / heridos | 2023 | [F6] | Alta |
| 304 / 150 | colisión con vehículo / accidentes en intersección urbana | 2023 | [F6] | Alta |
| Red federal libre (MEX-120); red estatal libre (QRO-200) | clasificación SICT | 2024 | [F1] | Alta |
| Art. 5 y art. 25 LCPAF | jurisdicción federal del tránsito; convenio de paso por poblaciones | reforma 2025 | [F3] | Alta |
| Convenio de transferencia del tramo / responsable de los semáforos | NO ENCONTRADO | n/d | n/d | n/d |
| [nombre omitido: verificar en el directorio oficial], Secretario de Seguridad Pública y Tránsito Municipal | titular | al 31-mar-2026 | [F5] | Media-alta |
