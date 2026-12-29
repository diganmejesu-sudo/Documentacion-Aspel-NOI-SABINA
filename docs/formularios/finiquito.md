
# Cálculo del finiquito en Aspel NOI

## 1. Descripción

El finiquito es el pago de las prestaciones y cantidades que un trabajador tiene pendientes al terminar la relación laboral.

Se puede generar por diferentes causas, como:

- Renuncia voluntaria.
- Terminación de contrato.
- Separación laboral.
- Otras causas de terminación de la relación de trabajo.

El cálculo debe considerar las prestaciones devengadas y no pagadas, así como las deducciones legalmente procedentes.

## 2. Conceptos que integran el finiquito

Los conceptos que pueden formar parte del finiquito son:

- Sueldos pendientes de pago.
- Aguinaldo proporcional.
- Vacaciones pendientes o proporcionales.
- Prima vacacional.
- Otras prestaciones devengadas.
- Prima de antigüedad, cuando legalmente corresponda.

La integración dependerá de las condiciones laborales y de la causa de terminación.

## 3. Fórmulas matemáticas

### 3.1 Sueldos pendientes

Se calcula el importe correspondiente a los días trabajados que todavía no han sido pagados.

$$
S = SD \times DP
$$

Donde:

- $S$: Sueldos pendientes.
- $SD$: Salario diario.
- $DP$: Días pendientes de pago.

### 3.2 Aguinaldo proporcional

$$
AP = SD \times \frac{DA}{365} \times DT
$$

Donde:

- $AP$: Aguinaldo proporcional.
- $SD$: Salario diario.
- $DA$: Días de aguinaldo anuales.
- $DT$: Días trabajados durante el año.

### 3.3 Vacaciones proporcionales

Para calcular los días de vacaciones generados durante el periodo:

$$
DV = VA \times \frac{DT}{365}
$$

El importe correspondiente será:

$$
VP = SD \times DV
$$

Donde:

- $DV$: Días de vacaciones proporcionales.
- $VA$: Días de vacaciones correspondientes al año de servicio.
- $DT$: Días trabajados en el periodo.
- $VP$: Importe de vacaciones.
- $SD$: Salario diario.

A este cálculo deben agregarse, cuando proceda, los días de vacaciones de periodos anteriores que estén pendientes de disfrutar o pagar.

### 3.4 Prima vacacional

$$
PV = VP \times \frac{P}{100}
$$

Donde:

- $PV$: Prima vacacional.
- $VP$: Importe de vacaciones.
- $P$: Porcentaje de prima vacacional.

El porcentaje mínimo legal es del 25 %.

### 3.5 Prima de antigüedad

Cuando legalmente corresponda, se calcula considerando doce días de salario por cada año de servicio.

$$
PA = 12 \times SA \times SDB
$$

Donde:

- $PA$: Prima de antigüedad.
- $SA$: Años de servicio.
- $SDB$: Salario diario base para la prima de antigüedad.

El salario base está sujeto a los límites establecidos en los artículos 485 y 486 de la Ley Federal del Trabajo.

## 4. Ejemplo práctico

Supongamos los siguientes datos:

- Salario diario: $400.00
- Aguinaldo anual: 15 días.
- Días trabajados durante el año: 180.
- Días de vacaciones anuales: 12.
- Prima vacacional: 25 %.
- Días pendientes de pago: 5.

### 4.1 Sueldos pendientes

$$
S = 400 \times 5
$$

$$
\boxed{S = \$2,000.00}
$$

### 4.2 Aguinaldo proporcional

$$
AP = 400 \times \frac{15}{365} \times 180
$$

$$
\boxed{AP = \$2,958.90}
$$

### 4.3 Vacaciones proporcionales

$$
DV = 12 \times \frac{180}{365}
$$

$$
DV = 5.9178
$$

$$
VP = 400 \times 5.9178
$$

$$
\boxed{VP = \$2,367.12}
$$

### 4.4 Prima vacacional

$$
PV = 2,367.12 \times 0.25
$$

$$
\boxed{PV = \$591.78}
$$

### 4.5 Total ilustrativo

$$
F = S + AP + VP + PV
$$

$$
F = 2000 + 2958.90 + 2367.12 + 591.78
$$

$$
\boxed{F = \$7,917.80}
$$

Este ejemplo no contempla deducciones, prestaciones adicionales ni vacaciones anteriores pendientes. Es ilustrativo y supone que los 180 días corresponden al periodo aplicable para cada concepto.

## 5. Fundamento legal

La Ley Federal del Trabajo establece las disposiciones relacionadas con las prestaciones que deben considerarse al terminar una relación laboral.

Artículos relevantes:

- Artículo 79: remuneración proporcional de vacaciones cuando termina la relación laboral antes de completar el año.
- Artículo 80: prima vacacional mínima del 25 %.
- Artículo 84: integración del salario.
- Artículo 87: derecho al aguinaldo y pago proporcional.
- Artículo 162: prima de antigüedad.
- Artículos 485 y 486: bases y límites para calcular la prima de antigüedad.

La prima de antigüedad por renuncia voluntaria corresponde cuando se cumplen al menos quince años de servicios. En otros supuestos de separación, su procedencia se determina conforme al artículo 162.

## 6. Procedimiento en Aspel NOI

### 6.1 Verificación de parámetros

Antes de realizar el cálculo se deben revisar las percepciones y deducciones.

Ingresar al menú:

**Nómina → Percepciones y deducciones.**

Verificar los siguientes conceptos:

| Concepto | Verificación |
|---|---|
| Sueldo | Estatus y configuración fiscal |
| Aguinaldo | Clave y tratamiento fiscal |
| Vacaciones | Clave y configuración |
| Prima vacacional | Clave y tratamiento fiscal |
| ISR | Configuración de deducción |
| IMSS | Configuración de deducción |
| Prima de antigüedad | Configuración cuando corresponda |

Los números de concepto y claves deben comprobarse en el catálogo de la empresa; no deben asumirse como universales.

### 6.2 Renuncia voluntaria

Para realizar una renuncia voluntaria:

1. Ingresar al menú de Nómina.
2. Seleccionar Procesos de nómina.
3. Elegir Renuncia voluntaria.
4. Buscar al trabajador correspondiente.
5. Verificar los datos de identificación y la fecha de baja.
6. Revisar los conceptos de sueldo, aguinaldo, vacaciones y prima vacacional.
7. Revisar el sueldo diario y los días correspondientes.
8. Modificar los días cuando sea necesario, con base en los datos reales.
9. Verificar la causa de baja.
10. Revisar los importes calculados.
11. Aceptar el proceso una vez comprobada la información.

La prima de antigüedad deberá incluirse cuando se cumplan los requisitos legales.

### 6.3 Rescisión o separación del trabajador

En el procedimiento mostrado en el video:

1. Ingresar a Nómina.
2. Seleccionar Procesos de nómina.
3. Acceder al proceso de rescisión.
4. Seleccionar el tipo de contrato correspondiente.
5. Buscar al trabajador.
6. Seleccionar los procesos de liquidación e indemnización que correspondan al caso.
7. Revisar la fecha de ingreso y la fecha de baja.
8. Verificar la antigüedad y la causa de separación.
9. Revisar los conceptos de liquidación.
10. Revisar los conceptos de indemnización, cuando procedan.
11. Comprobar los días y salarios utilizados.
12. Aceptar una vez validados los importes.

**Importante:** el finiquito y la indemnización son conceptos diferentes. No se deben generar automáticamente ambos pagos sin analizar la causa de terminación y los derechos aplicables.

## 7. Verificación de resultados

Después de procesar el movimiento:

1. Consultar al trabajador en el módulo de nómina.
2. Revisar los movimientos generados.
3. Verificar los importes de las percepciones.
4. Comprobar las deducciones.
5. Revisar los días de vacaciones y demás acumulados.
6. Confirmar que los importes coincidan con los cálculos correspondientes.

## 8. Timbrado del CFDI

Antes de timbrar se debe verificar:

- Datos fiscales del trabajador.
- Tipo de régimen aplicable.
- Tipo de contrato.
- Tipo de nómina.
- Claves de percepciones y deducciones.
- Importes gravados y exentos.
- Información del complemento de nómina vigente.

Después del timbrado:

1. Consultar el recibo electrónico.
2. Descargar el PDF.
3. Obtener el archivo XML.
4. Comprobar los conceptos e importes.
5. Validar que la información del CFDI coincida con el cálculo realizado.

## 9. Consideraciones importantes

- Mantener actualizados los acumulados de nómina.
- Verificar los cortes anuales.
- Comprobar las fechas de ingreso y baja.
- Revisar los días realmente trabajados.
- No confundir finiquito con liquidación.
- No utilizar automáticamente los importes de indemnización.
- Verificar la configuración fiscal antes del timbrado.
- Comprobar la versión vigente de Aspel NOI y del complemento de nómina.

La documentación describe el procedimiento observado en el material de referencia. Los nombres de menús y configuraciones pueden variar según la versión del sistema.
