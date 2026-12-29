# Descuento de crédito FONACOT en Aspel NOI

## 1. Descripción

El Instituto del Fondo Nacional para el Consumo de los Trabajadores (FONACOT) es una institución del Gobierno de México que proporciona financiamiento a los trabajadores para adquirir bienes y servicios.

Cuando un trabajador obtiene un crédito FONACOT, la empresa debe realizar las retenciones correspondientes directamente de su nómina y posteriormente enterar las cantidades retenidas al Instituto.

En Aspel NOI, este procedimiento se administra mediante el catálogo de percepciones y deducciones y los movimientos individuales de cada trabajador.

El objetivo de esta documentación es explicar cómo identificar, configurar, registrar y comprobar los descuentos de crédito FONACOT en el sistema.

## 2. Fundamento legal

El procedimiento se encuentra respaldado por la Ley Federal del Trabajo (LFT), particularmente por los siguientes artículos:

### 2.1 Artículo 132, fracción XXVI

Establece la obligación del patrón de realizar las deducciones correspondientes a los créditos FONACOT y enterar los descuentos respetando el orden de prelación.

La ley establece que primero deben enterarse los descuentos al Instituto FONACOT y posteriormente a otras instituciones.

Esta obligación no convierte al patrón en deudor solidario del crédito concedido al trabajador.

### 2.2 Artículo 132, fracción XXVI Bis

Establece que los centros de trabajo deben afiliarse al Instituto FONACOT para que sus trabajadores puedan acceder a los créditos que proporciona.

La afiliación del centro de trabajo es gratuita para el patrón.

### 2.3 Artículo 110, fracción VII

Regula los descuentos salariales destinados al pago de créditos garantizados por el Instituto FONACOT.

Establece que:

- El descuento debe contar con la aceptación libre del trabajador.
- No puede exceder del 20% del salario.

### 2.4 Artículo 97, fracción IV

Establece una disposición especial para los trabajadores que perciben salario mínimo.

Los descuentos destinados a créditos otorgados o garantizados por el Instituto no pueden exceder del 10% del salario mínimo.

**Importante:** no debe confundirse el límite del 10% del artículo 97 con el límite general del 20% establecido en el artículo 110. La aplicación debe revisarse conforme al salario del trabajador y la legislación vigente.

## 3. Conceptos que intervienen en el descuento FONACOT

Para realizar correctamente el procedimiento es necesario identificar los siguientes elementos:

| Concepto | Descripción |
|---|---|
| Crédito FONACOT | Financiamiento otorgado al trabajador. |
| Amortización | Cantidad que corresponde pagar durante un periodo. |
| Retención | Cantidad descontada del salario del trabajador. |
| Cédula de notificación | Documento que identifica los créditos y descuentos que debe realizar la empresa. |
| Centro de trabajo | Empresa afiliada al Instituto FONACOT. |
| Entero | Pago de las cantidades retenidas al Instituto. |
| Incidencia | Situación laboral que puede modificar o suspender el descuento. |

## 4. Fórmulas matemáticas

Las siguientes expresiones permiten representar los límites legales y controlar los importes de los descuentos.

### 4.1 Límite general del descuento

Para los trabajadores sujetos al artículo 110, fracción VII, el descuento no puede superar el 20% del salario.

$$
D_{\max}=S\times 0.20
$$

Donde:

- \(D_{\max}\): descuento máximo permitido.
- \(S\): salario utilizado como referencia para el límite.
- \(0.20\): porcentaje máximo del 20%.

### 4.2 Límite para trabajadores que perciben salario mínimo

De acuerdo con el artículo 97, fracción IV:

$$
D_{\max}=S_{\min}\times 0.10
$$

Donde:

- \(D_{\max}\): descuento máximo permitido.
- \(S_{\min}\): salario mínimo correspondiente.
- \(0.10\): porcentaje máximo del 10%.

### 4.3 Determinación del descuento aplicable

El descuento que se registre deberá respetar tanto la amortización notificada como el límite legal correspondiente.

$$
D_{\text{aplicable}}=
\min(A,D_{\max})
$$

Donde:

- \(D_{\text{aplicable}}\): descuento que puede aplicarse.
- \(A\): amortización notificada por FONACOT.
- \(D_{\max}\): límite máximo permitido.

**Nota:** esta expresión es una regla de control simplificada. En la operación real también deben considerarse la base salarial aplicable, las condiciones del crédito, el consentimiento del trabajador y las instrucciones del Instituto. Si existe una diferencia, no debe modificarse unilateralmente el crédito: se debe aclarar con FONACOT.

### 4.4 Total de descuentos realizados

Para llevar el control de las retenciones:

$$
D_{\text{total}}=\sum\limits_{i=1}^{n}D_i
$$

Donde:

- \(D_{\text{total}}\): total descontado.
- \(D_i\): descuento realizado en cada periodo.
- \(n\): número de periodos considerados.

### 4.5 Saldo pendiente del crédito

Cuando se dispone de un saldo inicial y de los pagos efectivamente aplicados:

$$
S_f=S_i-\sum\limits_{i=1}^{n}P_i
$$

Donde:

- \(S_f\): saldo final.
- \(S_i\): saldo inicial.
- \(P_i\): pagos aplicados al crédito.

Esta fórmula es una representación simplificada y no sustituye el estado de cuenta oficial, que puede considerar intereses, seguros y otros conceptos.

## 5. Ejemplo práctico

Supongamos que un trabajador presenta los siguientes datos:

- Salario mensual: $12,000.00.
- Amortización mensual notificada: $1,500.00.
- Porcentaje máximo general aplicable: 20%.

### 5.1 Cálculo del límite

Sustituyendo:

$$
D_{\max}=12,000\times 0.20
$$

Resultado:

$$
\boxed{D_{\max}=\$2,400.00}
$$

### 5.2 Determinación del descuento

La amortización notificada es de $1,500.00.

$$
D_{\text{aplicable}}=
\min(1,500,2,400)
$$

Resultado:

$$
\boxed{D_{\text{aplicable}}=\$1,500.00}
$$

El importe se encuentra por debajo del límite general utilizado en este ejemplo.

### 5.3 Ejemplo de distribución por periodos

Si la cédula y las condiciones de operación establecen una retención quincenal uniforme:

$$
D_q=\frac{1,500}{2}
$$

$$
\boxed{D_q=\$750.00}
$$

Por lo tanto, se descontarían $750.00 en cada quincena.

**Importante:** esta distribución es únicamente ilustrativa. No debe dividirse automáticamente el importe mensual entre dos o entre cuatro. Se debe utilizar la amortización correspondiente a la periodicidad indicada por FONACOT y verificar los límites legales.

## 6. Configuración previa en Aspel NOI

Antes de registrar los descuentos es necesario verificar que el concepto FONACOT esté configurado correctamente.

### 6.1 Ingresar al catálogo de percepciones y deducciones

1. Abrir Aspel NOI.
2. Ingresar a la empresa correspondiente.
3. Dirigirse al menú **Nómina**.
4. Seleccionar **Percepciones y deducciones**.
5. Localizar el concepto de FONACOT, si ya existe.

Si el concepto no está registrado, se deberá crear una nueva deducción.

### 6.2 Crear una deducción FONACOT

Al registrar una nueva deducción se deben definir los siguientes elementos:

| Campo | Configuración |
|---|---|
| Clave | Una clave D disponible en el catálogo. |
| Descripción | Crédito FONACOT. |
| Estatus | Alta. |
| Fórmula | Importe fijo o fórmula de cálculo según la modalidad de captura. |
| Aplicación | Individual, cuando se configure por trabajador. |
| Nómina | Según el tipo de nómina utilizado por la empresa. |

La clave debe ser única y no debe duplicar otra deducción existente.

**Importante:** no existe una fórmula universal que deba utilizarse para todos los créditos FONACOT. El importe debe corresponder a la amortización notificada por el Instituto.

### 6.3 Validación de bases fiscales

Dentro de la configuración del concepto se deben revisar las bases fiscales y los datos correspondientes al recibo electrónico.

El descuento FONACOT debe registrarse como deducción, no como percepción.

La clasificación y la clave SAT deben verificarse en el catálogo vigente de CFDI de nómina y en la configuración de la empresa. No se debe asignar una clave fiscal por suposición.

Una vez revisados los parámetros, guardar los cambios.

## 7. Registro del descuento por trabajador

Una vez configurada la deducción, se debe aplicar el movimiento al trabajador que tenga un crédito vigente.

### 7.1 Identificar al trabajador

1. Ingresar al catálogo de trabajadores.
2. Buscar al trabajador correspondiente.
3. Verificar su número de empleado.
4. Confirmar que tenga un crédito FONACOT vigente.
5. Consultar la amortización indicada en la cédula de notificación.

### 7.2 Registrar el movimiento

1. Ingresar al menú **Nómina**.
2. Seleccionar la opción de movimientos a la nómina.
3. Elegir la captura de movimientos por trabajador.
4. Seleccionar al trabajador.
5. Identificar la deducción de FONACOT.
6. Capturar el importe correspondiente al periodo.
7. Guardar el movimiento.

La captura debe coincidir con la amortización que corresponde al periodo de pago.

### 7.3 Comprobar el descuento

Después de registrar el movimiento:

1. Consultar la nómina del trabajador.
2. Revisar el apartado de deducciones.
3. Confirmar que aparezca el concepto FONACOT.
4. Verificar que el importe sea correcto.
5. Comprobar que no exista una duplicidad del movimiento.

## 8. Proceso de retención y pago en el portal FONACOT

Aspel NOI permite administrar los movimientos de nómina, pero el entero de los recursos se realiza mediante los mecanismos establecidos por el Instituto FONACOT.

El procedimiento general es el siguiente:

### 8.1 Obtener la cédula de notificación

La empresa debe ingresar al portal oficial de FONACOT y consultar la Cédula de Notificación de Altas y Pagos.

Este documento permite identificar:

- Trabajadores con créditos vigentes.
- Nuevas altas de créditos.
- Importes de las amortizaciones.
- Información necesaria para programar las retenciones.

### 8.2 Revisar las cantidades

Comparar la información de la cédula con los movimientos registrados en Aspel NOI.

Se debe verificar:

- Nombre del trabajador.
- Identificación del crédito.
- Importe de la retención.
- Periodicidad del descuento.
- Incidencias que puedan modificar la retención.

### 8.3 Capturar incidencias

Cuando existan situaciones que afecten las percepciones del trabajador, deberán reportarse mediante los mecanismos del portal FONACOT.

Entre las incidencias contempladas en la operación del Instituto se encuentran:

- Baja del trabajador.
- Incapacidad.
- Pago de más.
- Pago de menos.
- Suspensión o permiso sin goce de sueldo, según corresponda.

### 8.4 Cerrar la cédula

Una vez revisadas las retenciones y capturadas las incidencias:

1. Revisar los importes.
2. Confirmar las incidencias.
3. Cerrar la cédula cuando toda la información sea correcta.
4. Consultar el importe total que debe enterarse.

El cierre debe realizarse después de verificar la información, ya que puede impedir modificaciones posteriores de esa cédula.

### 8.5 Realizar el pago

El pago se efectúa mediante el Portal Multibancos o los medios que el Instituto tenga habilitados.

La empresa debe:

1. Seleccionar la cédula correspondiente.
2. Revisar el total a pagar.
3. Seleccionar el medio de pago disponible.
4. Confirmar la operación.
5. Conservar el comprobante de pago.

El importe enterado debe corresponder a las retenciones reportadas y a los ajustes autorizados.

## 9. Tratamiento de incidencias

Las incidencias laborales deben comunicarse al Instituto para evitar diferencias entre las retenciones de nómina y las cantidades exigidas en la cédula.

### 9.1 Baja del trabajador

Cuando un trabajador termina su relación laboral:

- Se debe registrar la baja en Aspel NOI.
- Se debe revisar el último descuento que corresponda.
- Se debe informar la separación al Instituto FONACOT.
- Se debe actualizar la información en el portal.

El convenio de afiliación establece que la separación definitiva debe notificarse dentro de los cinco días hábiles siguientes a que el centro de trabajo tenga conocimiento de ella.

### 9.2 Incapacidad

Cuando un trabajador presenta una incapacidad:

- Registrar la incidencia correspondiente en Aspel NOI.
- Revisar cómo afecta sus percepciones.
- Comunicar la incidencia a FONACOT.
- Seguir las instrucciones del Instituto para el tratamiento del crédito.

No se debe aplicar automáticamente una retención completa cuando no existe el salario correspondiente o cuando se actualiza un supuesto de suspensión previsto en el convenio.

### 9.3 Permiso sin goce de sueldo

Cuando el trabajador obtiene un permiso sin goce de sueldo:

- Registrar el permiso en Aspel NOI.
- Revisar si existe salario disponible para realizar el descuento.
- Informar la situación a FONACOT.
- Aplicar el tratamiento indicado por el Instituto.

### 9.4 Nuevo trabajador con crédito vigente

Cuando ingresa un trabajador que ya cuenta con un crédito FONACOT:

1. Verificar si tiene un crédito vigente.
2. Obtener la información de su amortización.
3. Incorporar el descuento a su nómina.
4. Informar el ingreso al Instituto.

El convenio establece un plazo de siete días hábiles para informar el ingreso de trabajadores con créditos vigentes.

## 10. Comprobaciones finales

Antes de cerrar la nómina se recomienda realizar las siguientes validaciones:

| Validación | Resultado esperado |
|---|---|
| Crédito vigente | Confirmado. |
| Deducción configurada | Correctamente registrada. |
| Importe del periodo | Coincide con la notificación. |
| Límite legal | Respetado. |
| Movimiento individual | Aplicado una sola vez. |
| Recibo de nómina | Muestra la deducción. |
| Incidencias | Registradas y notificadas. |
| Cédula | Conciliada con la nómina. |
| Entero | Realizado en la fecha correspondiente. |
| Comprobante | Conservado. |

## 11. Errores frecuentes

### 11.1 No aparece la deducción en el recibo

**Posibles causas:**

- El concepto está inactivo.
- El movimiento no fue registrado.
- El concepto no corresponde al tipo de nómina.
- El trabajador no tiene asignado el movimiento.

**Solución:** revisar el catálogo de percepciones y deducciones y los movimientos individuales.

### 11.2 El descuento no coincide con FONACOT

**Posibles causas:**

- Se capturó un importe incorrecto.
- Se utilizó una periodicidad equivocada.
- No se actualizaron las amortizaciones.
- No se registró una incidencia.

**Solución:** comparar el movimiento con la Cédula de Notificación de Altas y Pagos.

### 11.3 El descuento aparece duplicado

**Posibles causas:**

- Se capturó manualmente y también se generó mediante otro proceso.
- Se registró dos veces el mismo movimiento.

**Solución:** revisar los movimientos del trabajador y conservar únicamente el que corresponda.

### 11.4 No coincide el importe a enterar

**Posibles causas:**

- Diferencias entre las retenciones y la cédula.
- Incidencias pendientes.
- Pagos o ajustes no registrados.

**Solución:** conciliar los importes antes de cerrar la cédula y realizar el pago.

## 12. Conclusión

El manejo del crédito FONACOT en Aspel NOI permite controlar las deducciones aplicadas a los trabajadores y mantener un registro de las amortizaciones correspondientes.

Para realizar correctamente este procedimiento es indispensable configurar la deducción, registrar los movimientos individuales, comprobar los recibos de nómina y conciliar los importes con las cédulas de notificación del Instituto.

El uso conjunto de Aspel NOI y el portal oficial FONACOT permite mantener un control ordenado de las retenciones, incidencias y pagos, evitando diferencias en la administración de los créditos.

## 13. Fuentes de consulta

Las siguientes fuentes se utilizaron para fundamentar la documentación:

1. **Ley Federal del Trabajo.** Cámara de Diputados, texto vigente con última reforma publicada el 14 de mayo de 2026. Artículos 97, 103 Bis, 110 y 132.  
   https://www.imss.gob.mx/sites/all/statics/pdf/leyes/4107_LFT.pdf

2. **Instituto FONACOT.** Convenio de afiliación como centro de trabajo. Contiene las obligaciones de retención, entero, bajas e incidencias.  
   https://www.fonacot.gob.mx/empresa/Documents/Convenio%20de%20Afiliaci%C3%B3n%20de%20Centro%20de%20Trabajo%20Apartado%20A%20Persona%20F%C3%ADsica.pdf

3. **Instituto FONACOT.** Taller de capacitación para empresas: descuento, entero y pago de créditos.  
   https://www.fonacot.gob.mx/empresa/Paginas/TallerdeCapacitacion.aspx

4. **Instituto FONACOT.** Procedimiento de pago mediante el Portal Multibancos.  
   https://fonacot.gob.mx/empresa/Paginas/comopagar.aspx

5. **Siigo Aspel.** Crear o dar de alta percepciones y deducciones en Aspel NOI.  
   https://noiportaldeclientes.aspel.com.mx/crear-o-dar-de-alta-percepciones-y-deducciones/

6. **Instituto FONACOT.** Proceso de retención, entero y pago del crédito FONACOT.  
   https://www.fonacot.gob.mx/empresa/Documents/triptico_interactivo_2020.pdf

**Nota de actualización:** las rutas y nombres de opciones de Aspel NOI pueden variar entre versiones. La configuración descrita corresponde al procedimiento general del catálogo y movimientos de nómina; los importes, incidencias y fechas de entero deben validarse siempre con la cédula y el portal vigente de FONACOT.