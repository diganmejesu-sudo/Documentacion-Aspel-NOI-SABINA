# Cálculo de PTU en Aspel NOI 11

## 1. Descripción

La Participación de los Trabajadores en las Utilidades (PTU) es una prestación laboral mediante la cual los trabajadores reciben una parte de las utilidades generadas por la empresa durante el ejercicio fiscal correspondiente.

El reparto se determina considerando dos factores principales:

- Los días computables de cada trabajador durante el ejercicio.
- Los salarios computables percibidos durante el ejercicio.

En Aspel NOI 11 existe un proceso que permite calcular y distribuir la PTU entre los trabajadores registrados en la base de datos.

El sistema utiliza los acumulados del ejercicio fiscal para determinar la participación individual y generar los movimientos correspondientes en una nómina especial.

## 2. Fundamento legal

El reparto de utilidades se encuentra establecido en los artículos 117 al 131 de la Ley Federal del Trabajo (LFT).

Los principales artículos relacionados con este procedimiento son:

| Artículo | Descripción |
|---|---|
| 117 | Establece el derecho de los trabajadores a participar en las utilidades de las empresas. |
| 118 | Establece que la Comisión Nacional determina el porcentaje de participación. |
| 120 | Define la utilidad repartible conforme a la renta gravable. |
| 121 | Establece el derecho de los trabajadores a formular observaciones sobre la declaración anual. |
| 122 | Establece el plazo para efectuar el reparto. |
| 123 | Establece la división de la utilidad en dos partes iguales. |
| 124 | Define el salario que debe utilizarse para el reparto. |
| 125 | Establece las reglas para determinar la participación individual. |
| 127 | Establece las reglas especiales, exclusiones y límites de participación. |

### 2.1 Porcentaje de reparto

El porcentaje general de participación de los trabajadores en las utilidades es del 10%.

La utilidad repartible se determina tomando como referencia la renta gravable correspondiente, conforme a las disposiciones fiscales.

La fórmula general es:

$$
PTU_{\text{total}}=R_g\times 0.10
$$

Donde:

- \(PTU_{\text{total}}\): importe total de PTU.
- \(R_g\): renta gravable determinada conforme a la legislación fiscal.

### 2.2 Trabajadores que no participan

De acuerdo con el artículo 127 de la LFT, existen trabajadores que no tienen derecho a participar en el reparto:

- Directores.
- Administradores.
- Gerentes generales.
- Trabajadores del hogar.
- Trabajadores eventuales que hayan laborado menos de 60 días durante el ejercicio fiscal.

Los trabajadores de confianza sí participan, pero su salario puede estar sujeto a un límite especial.

Los trabajadores permanentes no deben excluirse automáticamente por haber trabajado menos de 60 días.

### 2.3 Trabajadores de confianza

Cuando el salario de un trabajador de confianza sea superior al del trabajador sindicalizado de mayor salario, o al trabajador de planta con la misma característica, se considera como salario máximo el correspondiente al trabajador de referencia incrementado en un 20%.

La fórmula es:

$$
S_{\text{máximo}}=S_{\text{referencia}}\times 1.20
$$

Donde:

- \(S_{\text{máximo}}\): salario máximo computable.
- \(S_{\text{referencia}}\): salario del trabajador de referencia.

### 2.4 Límite individual de PTU

De acuerdo con el artículo 127, fracción VIII, el límite individual será el importe que resulte más favorable entre:

- Tres meses de salario del trabajador.
- El promedio de la participación recibida en los últimos tres años.

La fórmula es:

$$
L_1=3\times S_m
$$

$$
L_2=\frac{PTU_1+PTU_2+PTU_3}{3}
$$

Por lo tanto:

$$
L=\max(L_1,L_2)
$$

Donde:

- \(L_1\): límite de tres meses de salario.
- \(L_2\): promedio de PTU de los últimos tres años.
- \(S_m\): salario mensual del trabajador.
- \(L\): límite más favorable.

### 2.5 Plazos para el reparto

El artículo 122 de la LFT establece que el reparto debe realizarse dentro de los 60 días siguientes a la fecha en que deba pagarse el impuesto anual.

Como referencia general:

| Tipo de patrón | Fecha límite |
|---|---|
| Persona moral | 30 de mayo |
| Persona física | 29 de junio |

## 3. Fórmulas matemáticas

### 3.1 División de la utilidad repartible

De acuerdo con el artículo 123 de la LFT, la utilidad repartible se divide en dos partes iguales.

Primera mitad:

$$
U_d=\frac{U}{2}
$$

Segunda mitad:

$$
U_s=\frac{U}{2}
$$

Donde:

- \(U\): utilidad total a repartir.
- \(U_d\): cantidad destinada al reparto por días.
- \(U_s\): cantidad destinada al reparto por salarios.

### 3.2 Cálculo por días trabajados

Primero se determina el factor de reparto por días:

$$
F_d=\frac{U_d}{D_T}
$$

Posteriormente, se calcula la participación individual:

$$
PTU_d=F_d\times D_i
$$

Donde:

- \(F_d\): factor de reparto por días.
- \(D_T\): total de días computables de los trabajadores.
- \(D_i\): días computables del trabajador.
- \(PTU_d\): participación individual por días.

### 3.3 Cálculo por salarios devengados

Se determina el factor de reparto por salarios:

$$
F_s=\frac{U_s}{S_T}
$$

Posteriormente:

$$
PTU_s=F_s\times S_i
$$

Donde:

- \(F_s\): factor de reparto por salarios.
- \(S_T\): suma de los salarios computables de todos los trabajadores.
- \(S_i\): salario computable individual.
- \(PTU_s\): participación individual por salarios.

### 3.4 Participación individual

El importe individual se obtiene sumando las dos participaciones:

$$
PTU_i=PTU_d+PTU_s
$$

### 3.5 Aplicación del límite individual

Después de determinar la participación individual, se verifica el límite legal.

$$
PTU_f=\min(PTU_i,L)
$$

Donde:

- \(PTU_i\): participación individual calculada.
- \(L\): límite individual aplicable.
- \(PTU_f\): participación individual final.

## 4. Días y salarios computables

### 4.1 Días computables

Para determinar la participación individual se deben considerar los días computables conforme a la legislación laboral.

Entre ellos se encuentran:

- Días efectivamente trabajados.
- Descansos semanales.
- Días festivos.
- Vacaciones disfrutadas.
- Permisos con goce de sueldo.
- Incapacidades temporales por riesgo de trabajo.
- Periodos prenatal y postnatal.

Las incapacidades por enfermedad general no deben confundirse con las incapacidades derivadas de riesgos de trabajo.

### 4.2 Salario computable

De acuerdo con el artículo 124 de la LFT, se utiliza la cuota diaria en efectivo.

No se consideran para esta base:

- Gratificaciones.
- Prestaciones adicionales.
- Percepciones distintas de la cuota diaria.
- Tiempo extraordinario.

Cuando el salario sea variable, se considera el promedio correspondiente al ejercicio.

Es importante diferenciar el salario utilizado para determinar la participación individual del salario que se utiliza para calcular el límite individual de PTU.

## 5. Configuración previa en Aspel NOI 11

Antes de iniciar el cálculo se debe verificar la información acumulada durante el ejercicio fiscal.

### 5.1 Crear una nómina especial

1. Ingresar a Aspel NOI 11.
2. Dirigirse al administrador de periodos.
3. Dar de alta un nuevo periodo.
4. Establecer una fecha de pago para la PTU.
5. Evitar que coincida con el periodo semanal o quincenal habitual.
6. Aceptar la creación del periodo.
7. Ingresar al nuevo periodo.
8. Abrir los parámetros de la nómina.
9. Seleccionar el tipo de nómina como especial.
10. Guardar los cambios.

### 5.2 Configuración de percepciones y deducciones

Ingresar al catálogo de percepciones y deducciones.

Localizar la percepción correspondiente a PTU.

Seleccionar la opción Editar y verificar los siguientes parámetros:

- Aplicación general.
- Tipo de nómina especial.
- Bases fiscales.
- Tratamiento gravable y exento.
- Fórmula de cálculo configurada.

La percepción debe estar correctamente identificada para que se utilice en la nómina especial.

### 5.3 Configuración del ISR

Localizar la deducción correspondiente al ISR.

Verificar:

- Aplicación general.
- Tipo de nómina especial.
- Configuración de las bases fiscales.
- Tratamiento de la parte gravable de PTU.

La configuración fiscal debe corresponder al ejercicio en el que se realizará el pago.

### 5.4 Parámetros del sistema

Ingresar a:

**Configuración → Parámetros del sistema → Percepciones y deducciones.**

Localizar el apartado de PTU.

Verificar que esté seleccionada la percepción correspondiente al reparto de utilidades.

Guardar los cambios mediante las opciones Aplicar y Aceptar.

## 6. Procedimiento para calcular PTU

### 6.1 Acceso al proceso

Ingresar al menú:

**Procesos → Procesos de la nómina → Cálculo de PTU.**

Se abrirá una ventana con los parámetros necesarios para determinar la participación de los trabajadores.

### 6.2 Parámetros del cálculo

Los principales campos que deben revisarse son:

| Parámetro | Descripción |
|---|---|
| Conexión | Base de datos utilizada por el sistema. |
| Directorios | Directorio de datos predeterminado. |
| Fecha | Fecha de la última nómina del ejercicio fiscal que se desea considerar. |
| Personas | Identificación de trabajadores que no participan. |
| Días en el año | Total de días del ejercicio, 365 o 366. |
| Percepción de PTU | Clave de percepción utilizada para registrar el reparto. |
| Monto a repartir | Importe total de utilidades destinado a los trabajadores. |
| Tope de ingreso sobre el año | Salario de referencia incrementado en un 20%. |
| Descontar vacaciones disfrutadas | Control de los días de vacaciones considerados por el sistema. |
| Detallado | Permite consultar información detallada de la distribución. |

### 6.3 Configuración de personas

Se deben identificar los trabajadores que no participan conforme a la legislación.

Revisar:

- Directores.
- Administradores.
- Gerentes generales.
- Trabajadores eventuales con menos de 60 días.
- Trabajadores del hogar.
- Puestos que correspondan a exclusiones legales.

No se deben excluir automáticamente los trabajadores permanentes por tener menos de 60 días laborados.

### 6.4 Periodos anteriores

Para calcular el promedio de PTU de los últimos tres años se deben seleccionar los periodos correspondientes.

La fórmula es:

$$
PTU_{\text{promedio}}=
\frac{PTU_1+PTU_2+PTU_3}{3}
$$

Si no existen pagos anteriores, el promedio puede ser cero.

Es importante verificar que los periodos seleccionados correspondan a los ejercicios anteriores correctos.

### 6.5 Días en el año

En el apartado correspondiente se debe establecer la duración del ejercicio fiscal:

- 365 días para un año ordinario.
- 366 días para un año bisiesto.

La información debe corresponder al ejercicio fiscal que se está calculando.

### 6.6 Monto a repartir

En este campo se captura el importe total destinado al reparto de utilidades.

El monto debe estar previamente determinado conforme a la declaración fiscal y las disposiciones correspondientes.

### 6.7 Tope de ingreso sobre el año

Para determinar el salario máximo de los trabajadores de confianza se debe identificar al trabajador sindicalizado de mayor salario o, en su defecto, al trabajador de planta con la misma característica.

Ejemplo:

Salario anual de referencia:

$$
S_r=\$78,428.64
$$

Aplicando el incremento del 20%:

$$
S_{\text{máximo}}=78,428.64\times1.20
$$

$$
\boxed{S_{\text{máximo}}=\$94,114.37}
$$

El resultado se captura en el campo correspondiente.

### 6.8 Descontar vacaciones disfrutadas

Aspel dispone de una opción para descontar las vacaciones disfrutadas.

Es necesario revisar su aplicación antes de ejecutar el cálculo, ya que las vacaciones son días computables para PTU conforme a la legislación laboral.

No debe activarse automáticamente esta opción sin verificar que el resultado respete el tratamiento legal.

### 6.9 Detallado

La opción Detallado permite consultar información de la distribución de la utilidad entre los trabajadores.

Se recomienda utilizarla para revisar:

- Días computables.
- Salarios considerados.
- Participación por días.
- Participación por salarios.
- Participación individual.
- Límites aplicados.

Una vez revisados los parámetros, seleccionar Aceptar.

## 7. Ejemplo práctico

Supongamos los siguientes datos:

- Utilidad total a repartir: $100,000.00.
- Total de días computables: 5,000.
- Total de salarios computables: $1,000,000.00.
- Días computables del trabajador: 250.
- Salario computable individual: $50,000.00.

### 7.1 Primera mitad: reparto por días

Se divide la utilidad entre dos:

$$
U_d=\frac{100,000}{2}
$$

$$
U_d=\$50,000.00
$$

Se calcula el factor por día:

$$
F_d=\frac{50,000}{5,000}
$$

$$
F_d=10
$$

Se determina la participación individual:

$$
PTU_d=10\times250
$$

$$
\boxed{PTU_d=\$2,500.00}
$$

### 7.2 Segunda mitad: reparto por salarios

Se determina la segunda mitad:

$$
U_s=\frac{100,000}{2}
$$

$$
U_s=\$50,000.00
$$

Se calcula el factor por salario:

$$
F_s=\frac{50,000}{1,000,000}
$$

$$
F_s=0.05
$$

Se determina la participación individual:

$$
PTU_s=0.05\times50,000
$$

$$
\boxed{PTU_s=\$2,500.00}
$$

### 7.3 Resultado individual

Se suman ambas participaciones:

$$
PTU_i=2,500+2,500
$$

$$
\boxed{PTU_i=\$5,000.00}
$$

El resultado corresponde a la participación individual antes de aplicar los límites legales y las retenciones fiscales correspondientes.

## 8. Tratamiento fiscal de PTU

La PTU tiene un tratamiento fiscal específico conforme al artículo 93, fracción XIV, de la Ley del Impuesto sobre la Renta.

Una parte se encuentra exenta del ISR hasta el límite establecido de 15 UMA.

### 8.1 Cálculo de la parte exenta

$$
PTU_{\text{exenta}}=\min(PTU_{\text{pagada}},15\times UMA)
$$

### 8.2 Cálculo de la parte gravable

$$
PTU_{\text{gravable}}=
PTU_{\text{pagada}}-PTU_{\text{exenta}}
$$

Ejemplo ilustrativo:

- PTU pagada: $10,000.00.
- Límite de exención ilustrativo: $1,697.00.

$$
PTU_{\text{gravable}}=10,000-1,697
$$

$$
\boxed{PTU_{\text{gravable}}=\$8,303.00}
$$

**Importante:** El importe de exención debe actualizarse según el valor de UMA correspondiente al año del pago. El ejemplo anterior no debe utilizarse como valor fiscal universal.

El ISR se determina sobre la parte gravable conforme a las disposiciones fiscales aplicables.

## 9. Validación de resultados

Después de ejecutar el cálculo se debe revisar la información generada por Aspel NOI.

Procedimiento:

1. Consultar el listado de trabajadores.
2. Seleccionar un trabajador.
3. Revisar sus acumulados de ingresos.
4. Verificar los días considerados.
5. Confirmar los movimientos generados.
6. Revisar el importe individual de PTU.
7. Verificar el límite legal.
8. Revisar las deducciones de ISR.
9. Comprobar que los importes sean correctos.

Una vez validada la información se puede continuar con el proceso de pago.

## 10. Aplicación de movimientos en la nómina

Después de revisar los resultados del cálculo:

1. Confirmar la información individual de cada trabajador.
2. Revisar que los acumulados sean correctos.
3. Aplicar los movimientos generados.
4. Confirmar la operación.
5. Ingresar a la consulta de recibos.
6. Verificar que aparezca la percepción de PTU.
7. Revisar el ISR correspondiente.
8. Confirmar que los recibos reflejen los importes esperados.

La PTU debe registrarse en la nómina especial correspondiente.

## 11. Configuración posterior del ISR

Después de realizar el cálculo de PTU se debe verificar la configuración de la deducción de ISR para los siguientes periodos.

Cuando se genere nuevamente una nómina ordinaria, revisar que la deducción D001 de ISR tenga configurado el tipo de nómina normal.

Verificar:

- Aplicación general.
- Tipo de nómina.
- Bases fiscales.
- Fórmula de cálculo.
- Percepciones y deducciones.

Esto permite evitar que la configuración de la nómina especial afecte los cálculos posteriores.

## 12. Consideraciones importantes

Antes de finalizar el proceso se deben tener presentes los siguientes puntos:

- Verificar que los acumulados del ejercicio estén completos.
- Confirmar que la fecha de la última nómina corresponda al ejercicio que se va a repartir.
- Revisar los trabajadores excluidos.
- No excluir trabajadores permanentes por tener menos de 60 días.
- Verificar los días computables.
- Confirmar los salarios computables.
- Revisar el límite salarial de trabajadores de confianza.
- Confirmar los periodos anteriores de PTU.
- Revisar el tratamiento de vacaciones.
- Comprobar la exención fiscal.
- Verificar las retenciones de ISR.
- Revisar los movimientos generados.
- Comprobar los recibos individuales.

## 13. Lista de verificación final

Antes de terminar el procedimiento:

- [ ] Respaldar la base de datos.
- [ ] Verificar los acumulados del ejercicio.
- [ ] Revisar las fechas de ingreso y baja.
- [ ] Identificar trabajadores eventuales.
- [ ] Identificar puestos excluidos.
- [ ] Verificar días computables.
- [ ] Verificar salarios computables.
- [ ] Confirmar el monto total a repartir.
- [ ] Revisar los tres periodos anteriores.
- [ ] Verificar el límite de trabajadores de confianza.
- [ ] Revisar la configuración de PTU.
- [ ] Revisar el tratamiento fiscal.
- [ ] Ejecutar el cálculo.
- [ ] Validar los importes individuales.
- [ ] Aplicar los movimientos.
- [ ] Revisar los recibos de nómina.
- [ ] Verificar el ISR.

## 14. Referencias legales y fuentes de consulta

### Legislación mexicana

- Ley Federal del Trabajo, artículos 117 al 131.
- Ley Federal del Trabajo, artículo 123.
- Ley Federal del Trabajo, artículo 124.
- Ley Federal del Trabajo, artículo 127.
- Ley del Impuesto sobre la Renta, artículo 93, fracción XIV.

### Fuentes oficiales

- [Ley Federal del Trabajo – Cámara de Diputados](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf)
- [Ley del Impuesto sobre la Renta – Cámara de Diputados](https://www.diputados.gob.mx/LeyesBiblio/pdf/LISR.pdf)
- [PROFEDET – Reparto de utilidades](https://profedet.gob.mx/micrositio/index.php/reparto-de-utilidades-o-participacion-de-los-trabajadores-en-las-utilidades)
- [SAT – Portal oficial](https://www.sat.gob.mx/)
- [Siigo Aspel – Portal oficial](https://www.aspel.com.mx/)

---

**Documento técnico de procedimientos, fórmulas y configuración del reparto de utilidades en Aspel NOI 11.**