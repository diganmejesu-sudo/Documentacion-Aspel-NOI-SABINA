# Cálculo del finiquito en Aspel NOI

## 1. Descripción

El finiquito es el pago de las prestaciones y cantidades que un trabajador tiene pendientes al terminar la relación laboral.

Puede generarse por renuncia voluntaria, terminación de contrato u otras causas de terminación.

El cálculo debe considerar las prestaciones devengadas y no pagadas, así como las deducciones legalmente procedentes.

## 2. Conceptos que integran el finiquito

- Sueldos pendientes de pago.
- Aguinaldo proporcional.
- Vacaciones pendientes o proporcionales.
- Prima vacacional.
- Otras prestaciones devengadas.
- Prima de antigüedad, cuando legalmente corresponda.

## 3. Fórmulas matemáticas

### 3.1 Sueldos pendientes

$$
S = SD \times DP
$$

Donde:

\[
\begin{aligned}
S &= \text{Sueldos pendientes}\\
SD &= \text{Salario diario}\\
DP &= \text{Días pendientes de pago}
\end{aligned}
\]

### 3.2 Aguinaldo proporcional

$$
AP = SD \times \frac{DA}{365} \times DT
$$

Donde:

\[
\begin{aligned}
AP &= \text{Aguinaldo proporcional}\\
SD &= \text{Salario diario}\\
DA &= \text{Días de aguinaldo anuales}\\
DT &= \text{Días trabajados durante el año}
\end{aligned}
\]

### 3.3 Vacaciones proporcionales

$$
DV = VA \times \frac{DT}{365}
$$

El importe de vacaciones se determina mediante:

$$
VP = SD \times DV
$$

Donde:

\[
\begin{aligned}
DV &= \text{Días de vacaciones proporcionales}\\
VA &= \text{Días de vacaciones correspondientes}\\
DT &= \text{Días trabajados en el periodo}\\
VP &= \text{Importe de vacaciones}\\
SD &= \text{Salario diario}
\end{aligned}
\]

También deben considerarse los días de vacaciones de periodos anteriores que estén pendientes de disfrutar o pagar.

### 3.4 Prima vacacional

$$
PV = VP \times \frac{P}{100}
$$

Donde:

\[
\begin{aligned}
PV &= \text{Prima vacacional}\\
VP &= \text{Importe de vacaciones}\\
P &= \text{Porcentaje de prima vacacional}
\end{aligned}
$$

El porcentaje mínimo legal es del 25 %.

### 3.5 Prima de antigüedad

Cuando legalmente corresponda:

$$
PA = 12 \times SA \times SDB
$$

Donde:

\[
\begin{aligned}
PA &= \text{Prima de antigüedad}\\
SA &= \text{Años de servicio}\\
SDB &= \text{Salario diario base}
\end{aligned}
$$

El salario base está sujeto a los límites establecidos en los artículos 485 y 486 de la Ley Federal del Trabajo.

## 4. Ejemplo práctico

Datos:

- Salario diario: $400.00.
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
DV = 5.917808
$$

$$
VP = 400 \times 5.917808
$$

$$
\boxed{VP = \$2,367.12}
$$

### 4.4 Prima vacacional

$$
PV = 2,367.12 \times \frac{25}{100}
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

Este ejemplo no contempla deducciones, prestaciones adicionales ni vacaciones anteriores pendientes.

## 5. Fundamento legal

- **Artículo 79:** remuneración proporcional de vacaciones cuando termina la relación laboral.
- **Artículo 80:** prima vacacional mínima del 25 %.
- **Artículo 84:** integración del salario.
- **Artículo 87:** derecho al aguinaldo y pago proporcional.
- **Artículo 162:** prima de antigüedad.
- **Artículos 485 y 486:** bases y límites para calcular la prima de antigüedad.

La prima de antigüedad por renuncia voluntaria corresponde cuando se cumplen al menos quince años de servicios. En otros supuestos se debe analizar su procedencia conforme al artículo 162.

## 6. Procedimiento en Aspel NOI

### 6.1 Verificación de parámetros

Antes del cálculo se deben revisar las percepciones y deducciones.

Ingresar al menú:

**Nómina → Percepciones y deducciones.**

Verificar:

| Concepto | Verificación |
|---|---|
| Sueldo | Configuración y estatus |
| Aguinaldo | Clave y tratamiento fiscal |
| Vacaciones | Clave y configuración |
| Prima vacacional | Clave y tratamiento fiscal |
| ISR | Configuración de deducción |
| IMSS | Configuración de deducción |
| Prima de antigüedad | Configuración cuando corresponda |

Las claves y números de concepto deben comprobarse en el catálogo de la empresa.

### 6.2 Renuncia voluntaria

1. Ingresar al menú de Nómina.
2. Seleccionar el proceso correspondiente a la baja.
3. Buscar al trabajador.
4. Verificar los datos de identificación.
5. Revisar la fecha de baja.
6. Comprobar los conceptos de sueldo, aguinaldo, vacaciones y prima vacacional.
7. Revisar el salario diario y los días correspondientes.
8. Comprobar los importes calculados.
9. Validar las deducciones.
10. Confirmar el proceso.

La prima de antigüedad deberá incluirse cuando se cumplan los requisitos legales.

### 6.3 Rescisión o separación del trabajador

1. Ingresar al proceso correspondiente en Aspel NOI.
2. Seleccionar al trabajador.
3. Verificar el tipo de separación.
4. Revisar la fecha de ingreso y la fecha de baja.
5. Comprobar la antigüedad.
6. Revisar los conceptos de finiquito.
7. Revisar los conceptos de indemnización, cuando procedan.
8. Comprobar los días y salarios utilizados.
9. Validar los importes antes de confirmar.

**Importante:** el finiquito y la indemnización son conceptos diferentes. No deben generarse ambos automáticamente sin analizar la causa de terminación.

## 7. Verificación de resultados

1. Consultar los movimientos del trabajador.
2. Revisar los importes de las percepciones.
3. Comprobar las deducciones.
4. Revisar los días de vacaciones y acumulados.
5. Confirmar que los importes coincidan con los cálculos.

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
5. Validar que la información coincida con el cálculo realizado.

## 9. Consideraciones importantes

- Mantener actualizados los acumulados de nómina.
- Verificar las fechas de ingreso y baja.
- Revisar los días realmente trabajados.
- No confundir finiquito con liquidación.
- Verificar la configuración fiscal antes del timbrado.
- Comprobar la versión vigente de Aspel NOI.
