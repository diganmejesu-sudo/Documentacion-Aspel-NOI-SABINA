# Liquidación laboral en Aspel NOI

## 1. Introducción

La liquidación laboral comprende las prestaciones pendientes y las indemnizaciones que correspondan cuando termina una relación de trabajo bajo determinados supuestos establecidos en la Ley Federal del Trabajo (LFT).

En Aspel NOI, este procedimiento se realiza mediante el proceso de rescisión de contrato, donde se registran los conceptos de liquidación e indemnización correspondientes al trabajador.

El cálculo depende de la causa de separación, la duración de la relación laboral, el salario y las prestaciones devengadas.

## 2. Objetivo

Documentar el procedimiento de liquidación laboral en Aspel NOI mediante:

- Identificación de los conceptos que integran la liquidación.
- Determinación de las bases salariales.
- Desarrollo de las fórmulas matemáticas.
- Configuración de percepciones y deducciones.
- Ejecución del proceso de rescisión.
- Validación de los resultados y comprobantes fiscales.

## 3. Fundamento legal

El procedimiento considera principalmente los siguientes artículos de la Ley Federal del Trabajo:

| Artículo | Disposición |
|---|---|
| 33 | Formalidades de los convenios y liquidaciones. |
| 47 | Causas de rescisión sin responsabilidad para el patrón. |
| 48 | Reinstalación o indemnización de tres meses por despido injustificado. |
| 49 | Supuestos en los que el patrón puede quedar eximido de reinstalar. |
| 50 | Indemnizaciones correspondientes a los supuestos legales. |
| 76 | Días de vacaciones según antigüedad. |
| 79 | Pago proporcional de vacaciones al terminar la relación laboral. |
| 80 | Prima vacacional. |
| 84 | Integración del salario. |
| 87 | Aguinaldo. |
| 89 | Base salarial para calcular indemnizaciones. |
| 162 | Prima de antigüedad. |
| 485 y 486 | Límites salariales aplicables a indemnizaciones. |

## 4. Determinación de las bases salariales

Antes de efectuar cualquier operación es necesario distinguir el salario diario ordinario del salario diario integrado.

### 4.1 Salario diario (SD)

Es la cuota diaria que recibe el trabajador por sus servicios.

Cuando el salario está establecido mensualmente:

$$
SD = \frac{SM}{30}
$$

Donde:

- $SD$: salario diario.
- $SM$: salario mensual.

Para salarios semanales:

$$
SD = \frac{SS}{7}
$$

Donde $SS$ representa el salario semanal.

### 4.2 Salario diario integrado (SDI)

Para las indemnizaciones se debe considerar el salario correspondiente al día en que nace el derecho, incluyendo la cuota diaria y la parte proporcional de las prestaciones integrables conforme a los artículos 84 y 89 de la LFT.

Para un ejemplo simplificado con prestaciones fijas:

$$
SDI = SD \times FI
$$

El factor de integración puede expresarse como:

$$
FI = 1 + \frac{DA}{365}
+ \frac{DV \times PV\%}{365}
$$

Donde:

- $FI$: factor de integración.
- $DA$: días de aguinaldo anual.
- $DV$: días de vacaciones anuales.
- $PV\%$: porcentaje de prima vacacional.

Esta expresión es un modelo simplificado. El cálculo real debe incorporar las demás prestaciones integrables que reciba el trabajador y considerar los cambios de antigüedad y condiciones salariales.

## 5. Conceptos de liquidación

### 5.1 Sueldo pendiente

Corresponde al salario devengado que todavía no ha sido pagado.

$$
S = SD \times D
$$

Donde:

- $S$: sueldo pendiente.
- $SD$: salario diario.
- $D$: días pendientes de pago.

### 5.2 Aguinaldo proporcional

El artículo 87 de la LFT establece un mínimo de quince días de salario por año trabajado.

La fórmula para determinar el aguinaldo proporcional es:

$$
A = SD \times DA \times \frac{DT}{365}
$$

Donde:

- $A$: aguinaldo proporcional.
- $SD$: salario diario.
- $DA$: días de aguinaldo anuales.
- $DT$: días trabajados durante el periodo correspondiente.

Para el mínimo legal general:

$$
A = SD \times 15 \times \frac{DT}{365}
$$

### 5.3 Vacaciones proporcionales

Los días de vacaciones dependen de la antigüedad del trabajador.

La tabla general del artículo 76 es:

| Antigüedad | Días de vacaciones |
|---|---:|
| 1 año | 12 |
| 2 años | 14 |
| 3 años | 16 |
| 4 años | 18 |
| 5 años | 20 |
| 6 a 10 años | 22 |
| 11 a 15 años | 24 |
| 16 a 20 años | 26 |
| 21 a 25 años | 28 |
| 26 a 30 años | 30 |

Para calcular la parte proporcional del periodo en curso:

$$
V_p = SD \times DV \times \frac{DT_p}{365}
$$

Donde:

- $V_p$: importe de vacaciones proporcionales.
- $SD$: salario diario.
- $DV$: días de vacaciones correspondientes al año de servicio.
- $DT_p$: días transcurridos del periodo vacacional.

A este resultado se deben agregar las vacaciones devengadas de periodos anteriores que continúen pendientes de pago.

### 5.4 Prima vacacional

El artículo 80 establece una prima no menor al 25 % sobre los salarios correspondientes al periodo vacacional.

$$
PV = V \times \frac{25}{100}
$$

Donde:

- $PV$: prima vacacional.
- $V$: importe de vacaciones correspondiente.

### 5.5 Prima de antigüedad

El artículo 162 establece doce días de salario por cada año de servicio.

$$
PA = SD_{PA} \times 12 \times AT
$$

Donde:

- $PA$: prima de antigüedad.
- $SD_{PA}$: salario diario aplicable a esta prestación.
- $AT$: años de servicio.

Para determinar el salario aplicable se consideran los artículos 485 y 486:

$$
SD_{PA} = \min(SD,\;2SMG)
$$

Donde $SMG$ representa el salario mínimo general diario aplicable al área geográfica correspondiente.

Esta expresión presupone que el salario no es inferior al mínimo legal.

Cuando existen fracciones de año, se debe considerar la proporción correspondiente.

**Procedencia:**

- Separación voluntaria: se requiere una antigüedad mínima de quince años.
- Separación por causa justificada: corresponde conforme al artículo 162.
- Separación por despido: corresponde independientemente de que sea justificado o injustificado.

## 6. Indemnizaciones laborales

### 6.1 Indemnización constitucional de tres meses

El artículo 48 contempla la indemnización equivalente a tres meses de salario en el supuesto de despido injustificado cuando el trabajador ejerce la acción indemnizatoria correspondiente.

$$
I_3 = SDI \times 90
$$

Donde:

- $I_3$: indemnización de tres meses.
- $SDI$: salario diario integrado aplicable.
- $90$: días correspondientes a tres meses.

### 6.2 Indemnización de veinte días por año

El artículo 50 contempla indemnizaciones de veinte días de salario por cada año de servicio para las relaciones por tiempo indeterminado, dentro de los supuestos legales previstos en los artículos 49 y 50.

$$
I_{20} = SDI \times 20 \times AT
$$

Donde:

- $I_{20}$: indemnización de veinte días por año.
- $SDI$: salario diario integrado aplicable.
- $AT$: años de servicio.

**Importante:** esta indemnización no debe aplicarse automáticamente a todos los despidos injustificados ni confundirse con la indemnización de tres meses.

## 7. Integración del importe de liquidación

El importe bruto de las prestaciones pendientes puede expresarse como:

$$
L = S + A + V + PV + PA + O
$$

Donde:

- $L$: importe bruto de liquidación.
- $S$: sueldo pendiente.
- $A$: aguinaldo proporcional.
- $V$: vacaciones pendientes y proporcionales.
- $PV$: prima vacacional.
- $PA$: prima de antigüedad, cuando corresponda.
- $O$: otras prestaciones devengadas.

Cuando procede una indemnización, se agregan los conceptos legales correspondientes:

$$
T = L + I_3 + I_{20}
$$

Esta última expresión es una estructura general, no una regla para sumar automáticamente ambas indemnizaciones.

El importe neto se determina después de aplicar las retenciones fiscales y deducciones legalmente procedentes:

$$
N = T - ISR - D
$$

Donde:

- $N$: importe neto.
- $ISR$: impuesto sobre la renta retenido.
- $D$: otras deducciones procedentes.

## 8. Configuración en Aspel NOI

### 8.1 Recibo electrónico

Ingresar a:

**Parámetros del sistema → Recibo electrónico → Configuración de comprobantes.**

Verificar que se encuentre configurada la plantilla correspondiente a indemnizaciones.

La plantilla debe corresponder a la versión instalada de Aspel NOI y al esquema de CFDI vigente.

### 8.2 Percepciones

Ingresar a:

**Nómina → Percepciones y deducciones.**

Verificar los siguientes conceptos y sus configuraciones:

| Concepto | Clave SAT |
|---|---:|
| Sueldos | 001 |
| Aguinaldo | 002 |
| Vacaciones | 001 |
| Prima vacacional | 021 |
| Prima por antigüedad | 022 |
| Pagos por separación | 023 |
| Indemnizaciones | 025 |

Las claves anteriores corresponden al catálogo de tipos de percepción del SAT. No representan las claves internas de percepción de Aspel NOI.

Se debe verificar el estado de alta, la fórmula interna y la clasificación fiscal de cada concepto.

### 8.3 Deducciones

Verificar los conceptos de ISR y seguridad social, así como sus claves fiscales y fórmulas internas.

La clasificación de cada deducción debe corresponder a su naturaleza y al catálogo vigente del SAT.

## 9. Procedimiento de rescisión en Aspel NOI

### 9.1 Acceso al proceso

1. Ingresar al menú Nómina.
2. Abrir Procesos de nómina.
3. Seleccionar Rescisión.
4. Elegir tiempo determinado o tiempo indeterminado.
5. Seleccionar los procesos de liquidación e indemnización que correspondan.
6. Buscar al trabajador.

### 9.2 Datos del trabajador

Verificar:

- Clave del trabajador.
- Fecha de ingreso.
- Fecha de baja.
- Antigüedad.
- Causa de baja.
- Salario diario.
- Datos de prestaciones y acumulados.

### 9.3 Pestaña de liquidación

Revisar los conceptos de:

- Sueldo.
- Aguinaldo.
- Vacaciones.
- Prima vacacional.
- Otros conceptos pendientes.

Comprobar los días y los importes calculados.

### 9.4 Pestaña de indemnización

Verificar los conceptos que correspondan:

- Indemnización de tres meses.
- Indemnización de veinte días por año.
- Prima de antigüedad.

Comprobar los salarios utilizados, los días calculados y los importes generados.

Una vez revisada la información, aceptar el proceso.

## 10. Validación del resultado

Después de generar la rescisión:

1. Ingresar a Nómina del trabajador.
2. Buscar al trabajador procesado.
3. Verificar los apartados de liquidación e indemnización.
4. Revisar los movimientos generados.
5. Comprobar los acumulados.
6. Ingresar a Recibos electrónicos.
7. Revisar los comprobantes correspondientes.
8. Realizar el timbrado.

### 10.1 Validación de archivos CFDI

Revisar el PDF y el XML para comprobar:

- Datos del patrón.
- Datos del trabajador.
- Fecha de pago.
- Percepciones gravadas y exentas.
- Deducciones.
- Régimen del trabajador.
- Tipo de contrato.
- Tipo de nómina.
- Total del comprobante.
- Información de separación e indemnización cuando corresponda.

## 11. Consideraciones técnicas

- No utilizar el salario diario ordinario como sustituto automático del salario integrado para indemnizaciones.
- No calcular veinte días por año sin verificar su procedencia legal.
- Aplicar el límite salarial de la prima de antigüedad.
- Revisar los periodos vacacionales y los saldos pendientes.
- Verificar los acumulados anuales antes de realizar la rescisión.
- No confundir las claves internas de NOI con las claves del catálogo SAT.
- No utilizar plantillas fiscales obsoletas.
- Comprobar que los importes del sistema coincidan con los cálculos de control.

## 12. Referencias

- Ley Federal del Trabajo, artículos 33, 47, 48, 49, 50, 76, 79, 80, 84, 87, 89, 162, 485 y 486.
- Catálogo de tipos de percepción del SAT.
- Documentación técnica de Aspel NOI sobre rescisión de contratos y pagos de indemnización.

## 13. Conclusión

El proceso de liquidación en Aspel NOI requiere combinar el cálculo de prestaciones devengadas con las indemnizaciones que correspondan de acuerdo con la legislación laboral.

La correcta configuración del sistema, la determinación de las bases salariales y la validación de los comprobantes fiscales permiten obtener resultados consistentes y reducir errores durante la terminación de la relación laboral.