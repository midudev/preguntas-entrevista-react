# Experto

Preguntas de nivel **Experto**. Tras cada explicación puedes encontrar un bloque *Pon a prueba*; las respuestas están al final del capítulo.

---

## ¿Es React una biblioteca o un framework? ¿Por qué?

Existe una fina línea hoy en día entre qué es una biblioteca o un framework. Oficialmente, React se autodenomina como biblioteca. Esto es porque para poder crear una aplicación completa, necesitas usar otras bibliotecas.

Por ejemplo, _React_ no ofrece un sistema de enrutado de aplicaciones oficial. Por ello, hay que usar una biblioteca como [React Router](https://reactrouter.com/) o usar un _framework_ como [Next.js](https://nextjs.org/) que ya incluye un sistema de enrutado.

Tampoco puedes usar React para añadir las cabeceras que van en el `<head>` en tu aplicación, y también necesitarás otra biblioteca o framework para solucionar esto.

Otra diferencia es que React no está opinionado sobre qué empaquetador de aplicaciones usar. En cambio `Angular` en su propio tutorial ya te indica que debes usar `@angular/cli` para crear una aplicación, en cambio React siempre te deja la libertad de elegir qué empaquetador usar y ofrece diferentes opciones.

Aún así, existe gente que considera a React como un framework. Aunque no hay una definición oficial de qué es un framework, la mayoría de la gente considera que un framework es una biblioteca que incluye otras bibliotecas para crear una aplicación completa de forma opinionada y casi sin configuración.

Por ejemplo, **Next.js se podría considerar un framework de React** porque incluye React, un sistema de enrutado, un sistema de renderizado del lado del servidor, etc.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Como se autodenomina oficialmente React?

- **a)** Como un motor de renderizado.
- **b)** Como una biblioteca.
- **c)** No tiene denominacion oficial.
- **d)** Como un sistema operativo.

**2.** ¿Por que React se considera biblioteca y no framework?

- **a)** Porque solo funciona en el navegador.
- **b)** Porque necesitas otras bibliotecas para crear una aplicacion completa.
- **c)** Porque es gratuito.
- **d)** Porque es mas pequeno.

**3.** ¿Que NO incluye React de forma nativa?

- **a)** Componentes funcionales.
- **b)** Props y state.
- **c)** Sistema de enrutado de aplicaciones.
- **d)** Virtual DOM.

**4.** ¿Que se considera un framework de React?

- **a)** Next.js, porque incluye React, enrutado, SSR, etc.
- **b)** Ninguno es un framework.
- **c)** React Router, porque maneja rutas.
- **d)** Axios, porque maneja peticiones.

---

## ¿Para qué sirve el hook `useImperativeHandle`?

Nos permite definir qué propiedades y métodos queremos que sean accesibles desde el componente padre.

En el siguiente ejemplo vamos a crear un componente `TextInput` que tiene un método `focus` que cambia el foco al elemento `<input>`.

```javascript
import { useRef, useImperativeHandle } from 'react'

function TextInput(props, ref) {
  const inputEl = useRef(null)

  useImperativeHandle(ref, () => ({
    focus: () => {
      inputEl.current.focus()
    },
  }))

  return <input ref={inputEl} type='text' />
}
```

Creamos una referencia `inputEl` con `useRef` y la pasamos al elemento `<input>` como prop `ref`. Cuando el componente se monta, la referencia `inputEl` apunta al elemento `<input>` del DOM.

Para acceder al elemento del DOM, usamos la propiedad `current` de la referencia.

Para que el componente padre pueda acceder al método `focus`, usamos el hook `useImperativeHandle`. Este hook recibe dos parámetros: una referencia y una función que devuelve un objeto con las propiedades y métodos que queremos que sean accesibles desde el componente padre.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Para que sirve useImperativeHandle?

- **a)** Manejar el estado del componente.
- **b)** Crear contextos.
- **c)** Memorizar valores calculados.
- **d)** Definir que propiedades y metodos son accesibles desde el componente padre.

**2.** ¿Cuantos parametros recibe useImperativeHandle?

- **a)** Dos: una referencia y una funcion que devuelve un objeto.
- **b)** Uno: solo la referencia.
- **c)** Ninguno.
- **d)** Solo un string con el nombre del metodo.

**3.** ¿Con que otro hook se suele usar useImperativeHandle?

- **a)** useEffect para efectos.
- **b)** useRef para crear la referencia interna.
- **c)** useMemo para memorizacion.
- **d)** No se usa con otros hooks.

---

## ¿Para qué sirve el método `cloneElement` de React?

Te permite clonar un elemento React y añadirle o modificar las props que recibe.

```javascript
import { cloneElement } from 'react'

const Hello = ({ name }) => <h1>Hello {name}</h1>

const App = () => {
  const element = <Hello name='midudev' />

  return (
    <div>
      {cloneElement(element, { name: 'TMChein' })}
      {cloneElement(element, { name: 'Madeval' })}
      {cloneElement(element, { name: 'Gorusuke' })}
    </div>
  )
}
```

En este ejemplo, clonamos `element` que tenía la prop `midudev` y le pasamos una prop `name` diferente cada vez. Esto renderizará tres veces el componente `Hello` con los nombres `TMChein`, `Madeval` y `Gorusuke`. Sin rastro de la prop original.

Puede ser útil para modificar un elemento que ya nos viene de un componente padre y del que no tenemos posibilidad de re-crear con el componente.

- [Código de ejemplo](https://stackblitz.com/edit/react-ts-tc39vr?file=App.tsx)


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Que permite hacer cloneElement?

- **a)** Duplicar hooks.
- **b)** Crear una copia profunda del estado.
- **c)** Clonar un elemento React y anadir o modificar sus props.
- **d)** Duplicar el DOM del navegador.

**2.** ¿Que pasa con las props originales al usar cloneElement con props nuevas?

- **a)** Se ignoran ambas.
- **b)** Se fusionan en un array.
- **c)** Las props nuevas reemplazan a las originales.
- **d)** Se genera un error.

**3.** ¿Cuando es util usar cloneElement?

- **a)** Nunca, esta deprecado.
- **b)** Siempre que se crea un componente.
- **c)** Para modificar un elemento que viene del padre sin posibilidad de re-crearlo.
- **d)** Solo en formularios.

---

## ¿Qué son los portales en React?

Los portales nos permiten renderizar un componente en un nodo del DOM que no es hijo del componente que lo renderiza.

Es perfecto para ciertos casos de uso como, por ejemplo, modales:

```javascript
import { createPortal } from 'react-dom'

function Modal() {
  return createPortal(
    <div className='modal'>
      <h1>Modal</h1>
    </div>,
    document.getElementById('modal')
  )
}
```

`createPortal` acepta dos parámetros:

- El primer parámetro es el componente que queremos renderizar
- El segundo parámetro es el nodo del DOM donde queremos renderizar el componente

En este caso el modal se renderiza en el nodo `#modal` del DOM.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Que permiten hacer los portales en React?

- **a)** Teletransportar datos entre componentes.
- **b)** Renderizar un componente en un nodo del DOM que no es hijo del componente que lo renderiza.
- **c)** Conectar con APIs externas.
- **d)** Crear rutas dinamicas.

**2.** ¿Que funcion se usa para crear un portal?

- **a)** No existe funcion especifica.
- **b)** document.createPortal().
- **c)** createPortal de react-dom.
- **d)** ReactDOM.portal().

**3.** ¿Cuantos parametros recibe createPortal?

- **a)** Dos: el componente a renderizar y el nodo del DOM destino.
- **b)** Solo un objeto de configuracion.
- **c)** Cuatro: componente, nodo, key y ref.
- **d)** Ninguno.

**4.** ¿Cual es un caso de uso perfecto para portales?

- **a)** Encabezados de pagina.
- **b)** Modales.
- **c)** Inputs de texto.
- **d)** Formularios de login.

---

## ¿Por qué `StrictMode` renderiza dos veces la aplicación?

En desarrollo, `StrictMode` fuerza ejecuciones adicionales de ciertos ciclos (incluyendo render y efectos) para ayudarte a detectar errores que en producción suelen ser más difíciles de reproducir.

En [React 19.3](https://react.dev/blog/2026/09/09/react-19-3#changelog), la comprobación adicional de efectos también se aplica durante la hidratación con `StrictMode` en la raíz. Una suscripción debe soportar la secuencia conectar, desconectar y volver a conectar sin duplicar listeners.

Su objetivo principal es destapar problemas como:

- Efectos con limpieza incompleta o ausente.
- Lógica no idempotente (código que se rompe si se ejecuta más de una vez).
- Side effects dentro del render.
- Posibles _race conditions_ en flujos asíncronos.

Punto importante: este comportamiento extra ocurre en desarrollo, no en producción. Si tu código falla con `StrictMode`, normalmente está señalando una fragilidad real que conviene corregir antes de publicar.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Por que StrictMode renderiza dos veces la aplicacion?

- **a)** Para encontrar efectos que necesitan limpieza y exponer problemas de race conditions.
- **b)** Para duplicar el estado del componente.
- **c)** Solo ocurre en produccion.
- **d)** Es un bug de React.

**2.** ¿Qué comprobación añade React 19.3 durante la hidratación con StrictMode en la raíz?

- **a)** Duplica las peticiones de producción obligatoriamente.
- **b)** Impide usar Suspense.
- **c)** Desactiva las funciones de limpieza.
- **d)** Repite el ciclo de los efectos en desarrollo.

**3.** ¿Que tipo de problemas ayuda a detectar el doble renderizado de StrictMode?

- **a)** Race conditions y efectos sin limpieza.
- **b)** Errores de tipado.
- **c)** Problemas de seguridad.
- **d)** Errores de sintaxis.

---

## ¿Qué problemas crees que pueden aparecer en una aplicación al querer visualizar listas de miles/millones de datos?

- **Tiempo de respuesta del servidor:** Hacer peticiones de millones de datos no es, en general, una buena estrategia. Incluso en el mejor de los casos, en el que el servidor solo debe devolver los datos sin tratarlos, hay un coste asociado al _parseo_ y _envío_ de los mismos a través de la red. Llamadas con un tamaño desmesurado pueden incurrir en interfaces lentas, e incluso en _timeouts_ en la respuesta.
- **Problemas de rendimiento:** Aunque es cierto que **React** se basa en un modelo _declarativo_ en el cual no debemos tener una exhaustivo control o gestión de cómo se _renderiza_, no hay que olvidar que malas decisiones técnicas pueden conllevar aplicaciones totalmente inestables incluso con las mejores tecnologías. No es viable _renderizar_ un _DOM_ con millones de elementos, el _navegador_ no podrá gestionarlo y, tarde o temprano, la aplicación no será usable.

Como developers, nuestra misión es encontrar el equilibrio entre rendimiento y experiencia, intentando priorizar siempre cómo el usuario sentirá la aplicación. No hay ningún caso lo suficientemente justificado para _renderizar_ en pantalla miles de datos.

**El espacio de visualización es limitado (_viewport_), al igual que deberían ser los datos que añadimos al DOM.**


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Que problema puede causar hacer peticiones de millones de datos?

- **a)** Solo problemas de seguridad.
- **b)** Solo problemas visuales.
- **c)** Mejora el rendimiento.
- **d)** Interfaces lentas y posibles timeouts en la respuesta.

**2.** ¿Por que no es viable renderizar un DOM con millones de elementos?

- **a)** React lo prohibe.
- **b)** Solo afecta en dispositivos moviles.
- **c)** Solo afecta a navegadores antiguos.
- **d)** El navegador no podra gestionarlo y la aplicacion sera inusable.

**3.** ¿Que debe priorizar un developer al mostrar grandes cantidades de datos?

- **a)** Usar siempre componentes de clase.
- **b)** Solo la velocidad de carga.
- **c)** Evitar usar React.
- **d)** El equilibrio entre rendimiento y experiencia de usuario.

---

## ¿Cómo puedes abortar una petición fetch con `useEffect` en React?

Si quieres evitar que exista una _race condition_ entre una petición asíncrona y que el componente se desmonte, puedes usar la API de `AbortController` para abortar la petición cuando lo necesites:

```javascript
import { useEffect, useState } from 'react'

function Movies() {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    // creamos un controlador para abortar la petición
    const abortController = new AbortController()

    // pasamos el signal al fetch para que sepa que debe abortar
    fetchMovies({ signal: abortController.signal })
      .then(() => {
        setMovies(data.results)
      })
      .catch(error => {
        if (error.name === 'AbortError') {
          console.log('fetch aborted')
        }
      })

    return () => {
      // al desmontar el componente, abortamos la petición
      // sólo funcionará si la petición sigue en curso
      abortController.abort()
    }
  })

  // ...
}

// Debemos pasarle el parámetro signal al `fetch`
// para que enlace la petición con el controlador
const fetchMovies = ({ signal }) => {
  return fetch('https://api.themoviedb.org/3/movie/popular', {
    signal, // <--- pasamos el signal
  }).then(response => response.json())
}
```

De esta forma evitamos que se produzca un error por parte de React de intentar actualizar el estado de un componente que ya no existe, además de evitar que se produzcan llamadas innecesarias al servidor.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Que API se usa para abortar una peticion fetch en React?

- **a)** No se puede abortar una peticion.
- **b)** FetchCancel
- **c)** CancelToken
- **d)** AbortController

**2.** ¿Donde se llama a abort() para cancelar la peticion?

- **a)** No hay lugar especifico.
- **b)** En la funcion de limpieza (return) del useEffect.
- **c)** En el componente padre.
- **d)** En el then de la promesa.

**3.** ¿Que se pasa al fetch para enlazarlo con el AbortController?

- **a)** Un ID unico.
- **b)** La propiedad signal del controller.
- **c)** El controller completo.
- **d)** Un callback de cancelacion.

**4.** ¿Que error se lanza cuando una peticion es abortada?

- **a)** AbortError
- **b)** CancelError
- **c)** NetworkError
- **d)** RequestError

---

## ¿Qué solución/es implementarías para evitar problemas de rendimiento al trabajar con listas de miles/millones de datos?

##### Pagination

En lugar de recibir la lista en una sola llamada a la API (lo cual sería negativo tanto para el rendimiento como para el propio servidor y tiempo de respuesta de la API), podríamos implementar un sistema de paginación en el cual la API recibirá un _offset_ o _rango_ de datos deseados. En el FE nuestra responsabilidad es mostrar unos controles adecuados (interfaz de paginación) y gestionar las llamadas a petición de cambio de página para siempre limitar la cantidad de DOM renderizado evitando así una sobrecarga del _DOM_ y, por lo tanto, problemas de rendimiento.

##### Virtualization

Existe una técnica llamada _Virtualización_ que gestiona cuántos elementos de una lista mantenemos **_vivos_** en el _DOM_. El concepto se basa en solo montar los elementos que estén dentro del _viewport_ más un _buffer_ determinado (para evitar falta de datos al hacer scroll) y, en cambio, desmontar del _DOM_ todos aquellos elementos que estén fuera de la vista del usuario. De este modo podremos obtener lo mejor de los dos mundos, una experiencia integrada y un DOM liviano que evitará posibles errores de rendimiento. Con esta solución también podremos aprovechar que contamos con los datos en memoria para realizar búsquedas/filtrados sin necesidad de más llamadas al servidor.

Puedes consultar esta librería para aplicar Virtualización con React: [React Virtualized](https://github.com/bvaughn/react-virtualized).

Hay que tener en cuenta que cada caso de uso puede encontrar beneficios y/o perjuicios en ambos métodos, dependiendo de factores como capacidad de respuesta de la API, cantidad de datos, necesidad de filtros complejos, etc. Por ello es importante analizar cada caso con criterio.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Que tecnica limita la cantidad de datos recibidos por llamada a la API?

- **a)** Virtualizacion.
- **b)** Memorizacion.
- **c)** Server-side rendering.
- **d)** Paginacion (Pagination).

**2.** ¿Que hace la tecnica de Virtualizacion?

- **a)** Elimina los datos duplicados.
- **b)** Carga todo en memoria.
- **c)** Solo monta los elementos visibles en el viewport mas un buffer.
- **d)** Crea una copia virtual de toda la lista.

**3.** ¿Que libreria de React se puede usar para Virtualizacion?

- **a)** react-dom-manager
- **b)** react-virtualized
- **c)** react-fast-list
- **d)** react-list-optimizer

**4.** ¿Cual es una ventaja de la Virtualizacion sobre la Paginacion?

- **a)** No tiene ninguna ventaja.
- **b)** No necesita JavaScript.
- **c)** Permite hacer busquedas/filtrados en memoria sin mas llamadas al servidor.
- **d)** Solo funciona con paginacion.

---

## ¿Qué es el hook `useDebugValue`?

`useDebugValue` es un hook pensado para mejorar la experiencia de depuración de _custom hooks_ en React DevTools.

Permite mostrar una etiqueta o valor descriptivo para entender rápidamente el estado interno de un hook mientras desarrollas.

```javascript
import { useDebugValue } from 'react'

function useCustomHook() {
  const value = 'custom value'
  useDebugValue(value)
  return value
}
```

En este ejemplo, React DevTools mostrará `custom value` como información adicional del hook.

Es especialmente útil en hooks reutilizables complejos (por ejemplo, hooks de formularios, sockets, estado remoto o sincronización).

Si quieres, también puedes formatear el valor para mostrar información más clara:

```javascript
useDebugValue(status, value => `Estado: ${value}`)
```

Aunque no suele tener impacto significativo, se usa principalmente con propósito de desarrollo y diagnóstico.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Para que sirve useDebugValue?

- **a)** Mostrar errores en la consola.
- **b)** Crear breakpoints automaticos.
- **c)** Mostrar un valor personalizado en React DevTools para depurar.
- **d)** Medir el rendimiento del componente.

**2.** ¿Donde se muestra el valor de useDebugValue?

- **a)** En la pestana de React DevTools.
- **b)** En el DOM de la pagina.
- **c)** En un alert del navegador.
- **d)** En un archivo de log.

**3.** ¿Se recomienda usar useDebugValue en produccion?

- **a)** No, solo es util para depurar en desarrollo.
- **b)** Solo en componentes de clase.
- **c)** Solo con TypeScript.
- **d)** No existe ese hook.

---

## ¿Qué es el `Profiler` en React?

`Profiler` es una herramienta de React para medir el coste de renderizado de un subárbol de componentes.

Su objetivo es ayudarte a detectar cuellos de botella de rendimiento y validar si una optimización realmente mejora tiempos de render.

```javascript
import { Profiler } from 'react'

function App() {
  return (
    <Profiler
      id='App'
      onRender={(id, phase, actualDuration) => {
        console.log({ id, phase, actualDuration })
      }}
    >
      <Component />
    </Profiler>
  )
}
```

El componente `Profiler` recibe dos props clave:

- `id`: es un identificador único para el componente
- `onRender`: es una función que se ejecuta cada vez que el componente se renderiza

Con esos datos puedes saber, por ejemplo, qué componentes renderizan más de lo esperado o cuáles tardan demasiado en actualizarse.

Recomendación práctica: úsalo en desarrollo para auditar zonas críticas, y combina sus resultados con React DevTools Profiler para obtener una visión completa del rendimiento.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Para que sirve el componente Profiler en React?

- **a)** Mostrar errores de la aplicacion.
- **b)** Crear tests automaticos.
- **c)** Medir el tiempo que tarda en renderizarse un componente y sus hijos.
- **d)** Validar props de componentes.

**2.** ¿Que parametros recibe el componente Profiler?

- **a)** Solo el nombre del componente.
- **b)** id (identificador unico) y onRender (funcion callback).
- **c)** Solo un objeto de configuracion.
- **d)** Una URL de reporte.

**3.** ¿Cuando se ejecuta la funcion onRender del Profiler?

- **a)** Solo cuando hay errores.
- **b)** Nunca se ejecuta automaticamente.
- **c)** Cada vez que el componente se renderiza.
- **d)** Solo al desmontar el componente.

---

## ¿Cómo puedes acceder al evento nativo del navegador en React?

En React, el manejador recibe un `SyntheticEvent`. Si necesitas acceder al evento nativo del navegador, puedes hacerlo con `event.nativeEvent`.

Esto es útil en casos avanzados donde necesitas una propiedad específica del evento nativo o integrarte con librerías que esperan ese objeto.

```javascript
function Button({ onClick }) {
  return <button onClick={e => onClick(e.nativeEvent)}>Haz clic aquí</button>
}
```

En la mayoría de escenarios no hace falta bajar al evento nativo: con la API de `SyntheticEvent` suele ser suficiente y más portable.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Que objeto crea React en lugar del evento nativo del navegador?

- **a)** ReactEvent
- **b)** SyntheticEvent
- **c)** DOMEvent
- **d)** BrowserEvent

**2.** ¿Que atributo se usa para acceder al evento nativo del navegador?

- **a)** originalEvent
- **b)** rawEvent
- **c)** browserEvent
- **d)** nativeEvent

**3.** ¿Cual es la sintaxis correcta para acceder al evento nativo?

- **a)** e.target.nativeEvent
- **b)** React.nativeEvent(e)
- **c)** this.nativeEvent
- **d)** e.nativeEvent

---

## ¿Cómo puedes registrar un evento en la fase de captura en React?

En React, los eventos se manejan por defecto en fase de burbuja. Si necesitas capturarlos antes de que lleguen al objetivo o de que suban por el árbol, debes usar la versión con sufijo `Capture`.

React sigue la convención:

- Burbuja: `onClick`, `onChange`, `onFocus`, etc.
- Captura: `onClickCapture`, `onChangeCapture`, `onFocusCapture`, etc.

Ejemplo:

```javascript
function Button({ onClick }) {
  return <button onClickCapture={onClick}>Haz clic aquí</button>
}
```

Usar la fase de captura es útil cuando quieres interceptar eventos de forma temprana (por ejemplo, logging global, analítica o reglas de interacción antes de que se ejecute la lógica de componentes hijos).


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿En que fase se registran los eventos por defecto en React?

- **a)** En la fase de target.
- **b)** En la fase de captura.
- **c)** En la fase de burbuja (bubbling).
- **d)** En ambas fases.

**2.** ¿Como se registra un evento en la fase de captura?

- **a)** Usando un segundo parametro capture: true.
- **b)** No se puede en React.
- **c)** Anadiendo 'Capture' al nombre del evento (ej: onClickCapture).
- **d)** Usando useCapture hook.

**3.** ¿Cual es el nombre correcto para registrar un click en fase de captura?

- **a)** onClickCapture
- **b)** onClick.capture
- **c)** onCaptureClick
- **d)** onClick_capture

---

## ¿Cómo puedes mejorar el rendimiento del Server Side Rendering en React para evitar que bloquee el hilo principal?

Con `renderToString` la generación de la cadena HTML es síncrona. En Node, `renderToPipeableStream` permite empezar a responder cuando la estructura inicial está lista y enviar el resto por partes. Un cálculo síncrono costoso dentro de un componente seguirá bloqueando el hilo, incluso con streaming.

```javascript
let didError = false
const stream = renderToPipeableStream(<App />, {
  onShellReady() {
    // El contenido por encima de los límites de Suspense ya están listos
    // Si hay un error antes de empezar a hacer stream, mostramos el error adecuado
    res.statusCode = didError ? 500 : 200
    res.setHeader('Content-type', 'text/html')
    stream.pipe(res)
  },
  onShellError(error) {
    // Si algo ha ido mal al renderizar el contenido anterior a los límites de Suspense, lo indicamos.
    res.statusCode = 500
    res.send(
      '<!doctype html><p>Loading...</p><script src="clientrender.js"></script>'
    )
  },
  onAllReady() {
    // Si no quieres hacer streaming de los datos, puedes usar
    // esto en lugar de onShellReady. Esto se ejecuta cuando
    // todo el HTML está listo para ser enviado.
    // Perfecto para crawlers o generación de sitios estáticos
    // res.statusCode = didError ? 500 : 200
    // res.setHeader('Content-type', 'text/html')
    // stream.pipe(res)
  },
  onError(err) {
    didError = true
    console.error(err)
  },
})
```


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Cual es el problema de usar renderToString para SSR?

- **a)** No soporta componentes funcionales.
- **b)** Es sincrono y bloquea el hilo principal.
- **c)** No funciona con React 18.
- **d)** Solo funciona en desarrollo.

**2.** ¿Qué API permite empezar a enviar HTML en Node antes de terminar toda la página?

- **a)** renderToPipeableStream
- **b)** createRoot
- **c)** renderToStaticMarkup
- **d)** renderToString

**3.** ¿Que callback de renderToPipeableStream se ejecuta cuando el contenido por encima de Suspense esta listo?

- **a)** onLoad
- **b)** onShellReady
- **c)** onRender
- **d)** onStart

---

## ¿Qué diferencia hay entre `renderToStaticNodeStream()` y `renderToPipeableStream()`?

[`renderToStaticNodeStream`](https://18.react.dev/reference/react-dom/server/renderToStaticNodeStream) era una API de Node para producir HTML estático que React no podía hidratar. Ya no forma parte de `react-dom/server` en React 19.

[`renderToPipeableStream`](https://react.dev/reference/react-dom/server/renderToPipeableStream) devuelve un objeto con `pipe` y `abort`. Puedes empezar a enviar la estructura de la página en `onShellReady` y completar los límites de `Suspense` cuando lleguen los datos. En el cliente, `hydrateRoot` conecta la interfaz con ese HTML.

Para generar una página por adelantado en Node que espere a los datos, usa [`prerenderToNodeStream`](https://react.dev/reference/react-dom/static/prerenderToNodeStream). Para una cadena de HTML sin hidratación, como un correo, puedes usar `renderToStaticMarkup`.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Qué generaba renderToStaticNodeStream en versiones anteriores de React?

- **a)** Un documento JSON.
- **b)** Un árbol de componentes de cliente.
- **c)** Un archivo de JavaScript.
- **d)** HTML estático sin soporte de hidratación.

**2.** ¿Qué API usarías en React 19 para prerenderizar HTML como stream de Node?

- **a)** hydrateRoot de react-dom/client.
- **b)** renderToStaticNodeStream de react-dom/server.
- **c)** prerenderToNodeStream de react-dom/static.
- **d)** createRoot de react-dom/client.

**3.** ¿Qué devuelve renderToPipeableStream?

- **a)** Una promesa con un nodo DOM.
- **b)** Un objeto con pipe y abort.
- **c)** Un array de etiquetas.
- **d)** Directamente una cadena de HTML.

---

## ¿Para qué sirve el hook `useDeferredValue`?

[`useDeferredValue`](https://react.dev/reference/react/useDeferredValue) permite que una parte lenta de la interfaz siga mostrando el valor anterior mientras React prepara la siguiente vista.

```javascript
import { useDeferredValue, useState } from 'react'
import Resultados from './Resultados'

function Buscador() {
  const [texto, setTexto] = useState('')
  const consulta = useDeferredValue(texto)
  return (
    <>
      <input value={texto} onChange={e => setTexto(e.target.value)} />
      <div aria-busy={texto !== consulta}>
        <Resultados consulta={consulta} />
      </div>
    </>
  )
}
```

Si `Resultados` está memoizado, puede saltarse el render urgente que conserva la consulta anterior. React reintenta el render en segundo plano y puede interrumpirlo si sigues escribiendo.

Desde React 19, el segundo argumento opcional es el **valor inicial**. El hook carece de un retraso fijo y por sí solo no reduce las peticiones de red.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Para que sirve useDeferredValue?

- **a)** Retrasar la ejecucion de efectos.
- **b)** Validar valores de estado.
- **c)** Renderizar un valor con prioridad baja.
- **d)** Crear animaciones.

**2.** ¿Qué representa el segundo argumento de useDeferredValue en React 19?

- **a)** Un retraso en milisegundos.
- **b)** Un controlador de red.
- **c)** Un número de reintentos.
- **d)** Un valor inicial opcional.

**3.** ¿Cual es un caso de uso tipico de useDeferredValue?

- **a)** Validar formularios.
- **b)** Guardar datos en localStorage.
- **c)** Crear rutas dinamicas.
- **d)** Actualizar una lista de resultados mientras el input sigue respondiendo.

---

## ¿Para qué sirve el método `renderToReadableStream()`?

[`renderToReadableStream`](https://react.dev/reference/react-dom/server/renderToReadableStream) genera HTML progresivamente con Web Streams. En Node.js también está disponible desde React 19.2, aunque React recomienda `renderToPipeableStream` con los streams nativos de Node.

Un ejemplo de uso sería el siguiente:

```javascript
const controller = new AbortController()
const { signal } = controller

let didError = false

try {
  const stream = await renderToReadableStream(
    <html>
      <body>Success</body>
    </html>,
    {
      signal,
      onError(error) {
        didError = true
        console.error(error)
      },
    }
  )

  // Si quieres enviar todo el HTML en vez de hacer streaming, puedes usar esta línea
  // Es útil para crawlers o generación estática:
  // await stream.allReady

  return new Response(stream, {
    status: didError ? 500 : 200,
    headers: { 'Content-Type': 'text/html' },
  })
} catch (error) {
  return new Response(
    '<!doctype html><p>Loading...</p><script src="clientrender.js"></script>',
    {
      status: 500,
      headers: { 'Content-Type': 'text/html' },
    }
  )
}
```


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Para que entornos esta pensado renderToReadableStream?

- **a)** Solo para React Native.
- **b)** Entornos que soporten Web Streams como Deno.
- **c)** Para cualquier entorno JavaScript.
- **d)** Solo para Node.js.

**2.** ¿Qué API de Node permite enviar HTML progresivamente con streams nativos?

- **a)** hydrateRoot
- **b)** renderToStaticMarkup
- **c)** renderToPipeableStream
- **d)** createRoot

**3.** ¿Que propiedad se puede usar para esperar todo el HTML antes de enviarlo?

- **a)** No se puede esperar.
- **b)** stream.finished
- **c)** stream.allReady
- **d)** stream.complete

---

## ¿Qué es la función `use` en React y para qué se utiliza?

[`use`](https://react.dev/reference/react/use) permite leer un contexto o el resultado de una promesa durante el render. Mientras la promesa está pendiente, React suspende esa parte del árbol. Si se rechaza, el error se propaga al Error Boundary más cercano.

```javascript
'use client'

import { Suspense, use } from 'react'

function Producto({ promesa }) {
  const producto = use(promesa)
  return <h2>{producto.nombre}</h2>
}

export function Ficha({ promesa }) {
  return (
    <Suspense fallback={<p>Cargando producto…</p>}>
      <Producto promesa={promesa} />
    </Suspense>
  )
}
```

Pasa una promesa estable creada en el servidor o reutilizada desde una caché. Crear una promesa nueva en cada render del cliente puede provocar suspensiones repetidas. En un Server Component asíncrono, suele ser más sencillo usar `await`.

Puedes llamar a `use` en bucles y condiciones dentro de un componente o hook. No lo llames en efectos, manejadores de eventos ni dentro de `try/catch`.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Que permite hacer la funcion use en React?

- **a)** Crear refs.
- **b)** Manejar efectos secundarios.
- **c)** Validar props.
- **d)** Suspender la renderizacion hasta que una promesa se resuelva.

**2.** ¿Qué promesa conviene pasar a use en el cliente?

- **a)** Una promesa estable creada en el servidor o reutilizada desde una caché.
- **b)** Una que se crea en cada llamada a Date.now().
- **c)** Una nueva en cada render.
- **d)** Solo promesas rechazadas.

**3.** ¿Dónde puedes llamar a use en un componente de cliente?

- **a)** Durante el render, incluso dentro de una condición.
- **b)** En un manejador de clic.
- **c)** En el cuerpo de useEffect.
- **d)** En la limpieza de un efecto.

---

## ¿Para qué sirve el hook `useInsertionEffect`?

`useInsertionEffect` se ejecuta de forma sincrónica justo antes de que React inserte mutaciones en el DOM. Es perfecto para librerías de CSS-in-JS que necesitan inyectar estilos antes de que el navegador pinte los cambios, evitando parpadeos (`FOUC`).

No debe usarse para lógica que lea o escriba en el DOM: para eso siguen existiendo `useLayoutEffect` o `useEffect`. El objetivo es añadir estilos (o anotaciones) en el orden correcto.

```javascript
import { useInsertionEffect } from 'react'

function useCss(className, rules) {
  useInsertionEffect(() => {
    const styleTag = document.createElement('style')
    styleTag.dataset.injected = className
    styleTag.append(rules)
    document.head.append(styleTag)

    return () => {
      styleTag.remove()
    }
  }, [className, rules])
}

export function Button({ children }) {
  useCss('btn', '.btn{padding:0.75rem 1rem;border-radius:9999px;}')
  return <button className='btn'>{children}</button>
}
```

Si no necesitas inyectar estilos dinámicamente, usa hojas de estilo tradicionales o CSS Modules; `useInsertionEffect` está pensado para casos muy concretos.

> Este hook está pensado para bibliotecas de CSS en JS y no para uso directo en aplicaciones. Si no estás creando una librería de estilos, probablemente no necesites usarlo.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Para que esta pensado useInsertionEffect?

- **a)** Para librerias de estilos (CSS-in-JS).
- **b)** Para manejar formularios.
- **c)** Para crear animaciones.
- **d)** Para insertar elementos en listas.

**2.** ¿Cuando se ejecuta useInsertionEffect?

- **a)** Nunca se ejecuta automaticamente.
- **b)** Al montar el componente unicamente.
- **c)** Solo al desmontar el componente.
- **d)** Antes de que el DOM se pinte, justo despues de calcular el JSX.

**3.** ¿Que problema evita useInsertionEffect al inyectar CSS?

- **a)** Errores de tipado.
- **b)** Conflictos de CSS.
- **c)** Errores de compilacion.
- **d)** Parpadeos o flash of unstyled content (FOUC).

---

## ¿Cómo se complementan `useMemo`, `useCallback`, `useTransition` y `useDeferredValue` para optimizar el rendimiento?

Elige la herramienta según el coste que hayas medido.

- `useMemo` memoriza valores derivados costosos (cálculos, filtros) mientras sus dependencias no cambien.
- `useCallback` permite reutilizar la referencia a una función mientras se mantengan sus dependencias.
- `useTransition` baja la prioridad de actualizaciones no urgentes (por ejemplo, recalcular una lista) para que la UI siga respondiendo.
- `useDeferredValue` retrasa la lectura de un valor concreto, útil cuando el input del usuario debe sentirse inmediato pero el resultado puede llegar con un pequeño retraso.

```javascript
import { useState, useCallback, useDeferredValue, useMemo, useTransition } from 'react'

function SearchProducts({ products }) {
  const [query, setQuery] = useState('')
  const [soloStock, setSoloStock] = useState(false)
  const [isPending, startTransition] = useTransition()
  const deferredQuery = useDeferredValue(query)

  const filtered = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase()
    return products.filter(product =>
      (!soloStock || product.stock > 0) &&
      product.name.toLowerCase().includes(normalized)
    )
  }, [products, deferredQuery, soloStock])

  const handleChange = useCallback(event => {
    setQuery(event.target.value)
  }, [])

  return (
    <>
      <input value={query} onChange={handleChange} />
      <button
        aria-pressed={soloStock}
        onClick={() => startTransition(() => setSoloStock(v => !v))}
      >
        Solo con existencias
      </button>
      {(isPending || query !== deferredQuery) && <p>Filtrando…</p>}
      <ul>
        {filtered.map(product => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </>
  )
}
```

La escritura en un campo controlado debe actualizar su estado de inmediato. Aquí diferimos la consulta que usa la lista y marcamos como transición el filtro de existencias. En un input nativo puedes omitir `useCallback`. Mantener la referencia sería útil si pasaras el manejador a un componente memoizado.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Que hace useMemo en el contexto de optimizacion?

- **a)** Memoriza funciones.
- **b)** Baja la prioridad de actualizaciones.
- **c)** Retrasa la propagacion de valores.
- **d)** Memoriza valores costosos para evitar recomputarlos si sus dependencias no cambian.

**2.** ¿Que diferencia hay entre useCallback y useMemo?

- **a)** useCallback es para efectos.
- **b)** useCallback memoriza funciones, useMemo memoriza valores.
- **c)** Son identicos.
- **d)** useMemo solo funciona con primitivos.

**3.** ¿Para que sirve useTransition en optimizacion?

- **a)** Baja la prioridad de ciertas actualizaciones para mantener la UI fluida.
- **b)** Memoriza funciones.
- **c)** Crea animaciones de transicion.
- **d)** Valida datos de entrada.

**4.** ¿Que hace useDeferredValue?

- **a)** Retrasa la propagacion de un valor a la parte cara del render.
- **b)** No tiene efecto en optimizacion.
- **c)** Memoriza funciones.
- **d)** Memoriza valores.

---

## ¿Qué es Concurrent React y qué problemas resuelve?

**Concurrent React** (desde React 18, con `createRoot`) permite que el renderizado sea **interruptible y priorizable**. React puede empezar a renderizar una actualización, pausarla si llega algo más urgente (un clic, escritura) y reanudar o descartar el trabajo.

Problemas que aborda:

- UIs que se “congelan” al filtrar o renderizar listas grandes.
- Actualizaciones de baja prioridad que bloquean la interacción.
- Mejor integración con streaming SSR y `Suspense`.

APIs relacionadas: `useTransition`, `useDeferredValue`, `Suspense`, `startTransition`. No es un modo que actives con un flag aparte en apps nuevas: al usar `createRoot` ya entras en el modelo concurrente.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Qué permite Concurrent React?

- **a)** Usar solo class components.
- **b)** Compilar a WebAssembly de forma nativa siempre.
- **c)** Ejecutar React sin JavaScript en el cliente.
- **d)** Renderizado interruptible y priorizable para no bloquear la interacción.

**2.** ¿Qué API de entrada habilita el modelo concurrente en el cliente?

- **a)** eval del bundle.
- **b)** window.concurrent = true.
- **c)** createRoot (en lugar de ReactDOM.render legacy).
- **d)** Solo ReactDOM.render.

**3.** ¿Qué APIs se relacionan con concurrent features?

- **a)** useTransition, useDeferredValue, Suspense y startTransition.
- **b)** Solo React.createClass.
- **c)** Solo componentDidMount.
- **d)** Solo PropTypes.

---

## ¿Qué es React Fiber?

**Fiber** es la arquitectura de reconciliación de React (desde React 16). Representa cada unidad de trabajo del árbol como una estructura de datos (un “fiber”) que React puede procesar de forma **incremental**.

Aportó:

- Poder **partir** el trabajo de render en trozos y no bloquear el hilo principal tanto tiempo.
- Prioridades y, más adelante, las bases del concurrent rendering.
- Mejor manejo de errores con Error Boundaries y del ciclo de vida.

Como desarrollador de aplicación no usas Fiber directamente, pero explica por qué React puede pausar trabajo, por qué el orden de efectos importa y por qué algunas optimizaciones del runtime son posibles.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Qué es React Fiber?

- **a)** La arquitectura de reconciliación de React desde la versión 16.
- **b)** Un preprocesador de CSS.
- **c)** Un bundler como Vite.
- **d)** Un sustituto de npm.

**2.** ¿Qué permitió Fiber respecto al render?

- **a)** Dejar de usar JavaScript.
- **b)** Desactivar el Virtual DOM para siempre.
- **c)** Trabajo incremental, bases para concurrent rendering y mejor manejo de prioridades.
- **d)** Sustituir HTML por Markdown.

**3.** Como desarrollador de aplicación, ¿usas Fiber directamente?

- **a)** Sí; importas Fiber de "react-fiber" en cada archivo.
- **b)** Sí; es un hook useFiber obligatorio.
- **c)** Sí; es un componente <Fiber />.
- **d)** No; es un detalle del runtime, aunque explica capacidades de React.

---

## ¿Qué es el React Compiler y qué ventajas aporta?

El **React Compiler** (antes conocido en el ecosistema como React Forget) es un compilador que analiza tu código y **memoiza automáticamente** componentes y valores cuando es seguro, reduciendo la necesidad de escribir a mano `useMemo`, `useCallback` o `React.memo` en muchos casos.

Ventajas:

- Menos boilerplate de optimización manual.
- Menos riesgo de deps incorrectas en hooks de memoización.
- Rendimiento más consistente si el compilador puede demostrar pureza.

Limitaciones:

- No sustituye un buen diseño de estado y de límites de componentes.
- Aún hay que escribir componentes **puros** (sin efectos colaterales en el render).
- No elimina la necesidad de entender re-renders, keys o concurrent features.

Es una pieza moderna del ecosistema React: conviene conocerla en entrevistas senior aunque el proyecto aún no la use.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Qué hace el React Compiler?

- **a)** Genera bases de datos SQL.
- **b)** Sustituye al navegador.
- **c)** Analiza el código y memoiza automáticamente cuando es seguro.
- **d)** Elimina la necesidad de JSX sin alternativa.

**2.** ¿Qué boilerplate puede reducir el compilador?

- **a)** La necesidad de keys en listas.
- **b)** Muchos useMemo, useCallback y React.memo manuales.
- **c)** Todos los useEffect del proyecto sin excepción.
- **d)** TypeScript en general.

**3.** ¿El compilador elimina la necesidad de entender re-renders?

- **a)** Sí; Context deja de existir.
- **b)** Sí; ya no hace falta saber nada de rendimiento.
- **c)** No; sigue siendo importante un buen diseño de estado y componentes puros.
- **d)** Sí; solo sirve para class components.

---

## ¿Cómo puedo hacer testing de un componente?

Para hacer testing de un componente, la opción habitual es **React Testing Library** (`@testing-library/react`). Prioriza probar lo que ve y hace el usuario, no los detalles internos del componente.

```javascript
import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  )
}

test('Counter incrementa al hacer clic', async () => {
  const user = userEvent.setup()
  render(<Counter />)

  expect(screen.getByText('Count: 0')).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Increment' }))
  expect(screen.getByText('Count: 1')).toBeInTheDocument()
})
```

Buenas prácticas: consulta por rol/texto (`getByRole`, `getByLabelText`), evita acoplarte a classNames internos y prueba comportamientos, no implementación.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Qué librería se usa habitualmente para testear componentes React?

- **a)** Express test runner.
- **b)** jQuery unit.
- **c)** Lodash test.
- **d)** React Testing Library (@testing-library/react).

**2.** ¿Qué prioriza Testing Library?

- **a)** Prohibir el uso de roles ARIA en tests.
- **b)** Acoplarse a classNames generados por CSS-in-JS.
- **c)** Probar lo que el usuario ve y hace, no detalles de implementación.
- **d)** Probar solo los nombres de variables internas.

**3.** ¿Qué consulta es preferible para un botón?

- **a)** getByRole("button", { name: "..." }).
- **b)** document.getElementsByTagName("div")[7].
- **c)** Leer el código fuente del componente en el test.
- **d)** querySelector(".css-xyz-random").

---

## ¿Cómo puedo hacer testing de un hook?

Puedes probar un hook con `renderHook` de `@testing-library/react` (ya no hace falta el paquete antiguo `@testing-library/react-hooks` en versiones recientes).

```javascript
import { useState } from 'react'
import { renderHook, act } from '@testing-library/react'

function useCounter() {
  const [count, setCount] = useState(0)
  const increment = () => setCount(c => c + 1)
  return { count, increment }
}

test('useCounter', () => {
  const { result } = renderHook(() => useCounter())

  expect(result.current.count).toBe(0)
  act(() => {
    result.current.increment()
  })
  expect(result.current.count).toBe(1)
})
```

Si el hook depende de Context o de un router, envuélvelo con un `wrapper` en las opciones de `renderHook`. Cuando el hook solo existe para un componente, a menudo es más simple testear el componente que lo usa.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Cómo se suele testear un hook aislado?

- **a)** Con document.write del resultado.
- **b)** Con renderHook de @testing-library/react.
- **c)** Con alert() del valor.
- **d)** Importándolo en el navegador sin assert.

**2.** ¿Cómo envuelves actualizaciones de estado en el test del hook?

- **a)** Con ReactDOM.render legacy obligatorio.
- **b)** Con window.forceUpdate().
- **c)** Con act(() => { ... }).
- **d)** Con setTimeout de 10 segundos siempre.

**3.** Si el hook depende de Context, ¿qué haces?

- **a)** No se puede testear.
- **b)** Mockear process.exit.
- **c)** Usar solo class components en tests.
- **d)** Pasar un wrapper con el Provider en las opciones de renderHook.

---

## ¿Qué es Flux?

_Flux_ es un patrón de arquitectura de aplicaciones de **flujo de datos unidireccional**. Los datos van en una sola dirección: acciones → dispatcher → stores → vistas.

No es específico de React. Los stores guardan el estado y emiten eventos al cambiar; las vistas se suscriben para actualizarse.

Facebook lo creó para gestionar UIs complejas. **Redux** y otras librerías de estado se inspiraron en este patrón (acción → reducer/store → UI).


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Que es Flux?

- **a)** Un hook de React.
- **b)** Un patron de arquitectura de aplicaciones basado en flujo unidireccional de datos.
- **c)** Un empaquetador de aplicaciones.
- **d)** Un sistema de testing.

**2.** ¿En que direccion fluyen los datos en Flux?

- **a)** Bidireccional.
- **b)** En multiples direcciones.
- **c)** En una sola direccion: de las vistas a los stores.
- **d)** Solo del servidor al cliente.

**3.** ¿Que libreria se baso en el patron Flux?

- **a)** React Router
- **b)** Redux
- **c)** Axios
- **d)** jQuery

---

## ¿Cómo se puede renderizar un Context desde un Server Component?

Los Server Components **no pueden crear** un Context (`createContext` es de cliente), pero desde React 19.3 **sí pueden renderizarlo** si lo importan de un módulo `'use client'`.

Antes hacía falta un Provider envoltorio que solo reenviaba la prop:

```javascript
// user-context.js
'use client'
import { createContext } from 'react'

export const UserContext = createContext(null)

export function UserProvider({ currentUser, children }) {
  return <UserContext value={currentUser}>{children}</UserContext>
}
```

```javascript
// layout.server.js
import { UserProvider } from './user-context'

export async function Layout({ children }) {
  const currentUser = await getCurrentUser()
  return <UserProvider currentUser={currentUser}>{children}</UserProvider>
}
```

Ahora el Server Component importa el Context y lo usa directo:

```javascript
// user-context.js
'use client'
import { createContext } from 'react'

export const UserContext = createContext(null)
```

```javascript
// layout.server.js
import { UserContext } from './user-context'

export async function Layout({ children }) {
  const currentUser = await getCurrentUser()

  return <UserContext value={currentUser}>{children}</UserContext>
}
```

Es especialmente útil cuando el Context solo existe para **pasar datos del servidor al árbol de cliente**. La creación sigue siendo del lado cliente; el servidor solo lo _renderiza_ con un `value`.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Puede un Server Component crear un Context con createContext?

- **a)** Solo si usa useState en el servidor.
- **b)** Sí, y es la forma recomendada de compartir estado entre peticiones.
- **c)** Sí, si el Context no tiene value.
- **d)** No: createContext es de cliente. El servidor solo puede renderizar un Context importado de un módulo 'use client'.

**2.** ¿Qué cambió en React 19.3 respecto a renderizar Context desde el servidor?

- **a)** El servidor puede llamar a useContext.
- **b)** Hay que usar siempre Redux en el servidor.
- **c)** Ya no hace falta un Provider envoltorio: puedes renderizar <UserContext value={...}> directo.
- **d)** Context se ha eliminado en favor de props.

**3.** ¿De dónde debe importar el Server Component el Context?

- **a)** No se importa: se crea inline en el Server Component.
- **b)** De un módulo marcado con 'use client' que exporta el Context.
- **c)** De window.React.
- **d)** De react-dom/server.

**4.** ¿Para qué es especialmente útil este patrón?

- **a)** Mutar el Context desde varios Server Components a la vez.
- **b)** Crear animaciones ViewTransition.
- **c)** Pasar datos del servidor al árbol de cliente sin un Provider que solo reenvía props.
- **d)** Sustituir a las Server Actions.

---

## ¿Qué son Trusted Types y cómo los soporta React 19.3?

[Trusted Types](https://developer.mozilla.org/en-US/docs/Web/API/Trusted_Types_API) es una API del navegador para reducir XSS basado en DOM. Si la página envía `Content-Security-Policy: require-trusted-types-for 'script'`, el navegador exige que valores peligrosos (`innerHTML`, scripts, URLs de script) sean objetos tipados (`TrustedHTML`, `TrustedScript`, `TrustedScriptURL`) creados por **tus políticas de sanitización**, no strings crudos.

Antes, React convertía siempre el valor a string (`'' + value`) antes de pasarlo al DOM. Eso **rompía** los objetos Trusted Types: el navegador recibía un string y lo rechazaba.

En React 19.3 esos valores **se pasan sin coercionar**. El navegador puede validarlos y tus políticas funcionan como toca.

En la práctica: si sanitizas HTML con una política Trusted Types y lo inyectas (por ejemplo con `dangerouslySetInnerHTML`), React ya no te lo convierte en string a espaldas. Sigue siendo tu responsabilidad sanitizar; React solo deja de destruir el tipo.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Qué problema de seguridad atacan Trusted Types?

- **a)** El mismatch de hidratación.
- **b)** Clickjacking en iframes.
- **c)** XSS basado en DOM: exigen objetos tipados en sinks como innerHTML.
- **d)** Fugas de memoria por closures.

**2.** ¿Qué hacía React antes con un TrustedHTML y por qué fallaba?

- **a)** Lo coercía a string ('' + value) y el navegador rechazaba el string crudo.
- **b)** Lo guardaba en Context.
- **c)** Lo ignoraba y no pintaba nada.
- **d)** Lo sanitizaba dos veces y lo vaciaba.

**3.** ¿Qué cambia en React 19.3?

- **a)** Solo funciona en Internet Explorer.
- **b)** Pasa los objetos Trusted Types al DOM sin coercionarlos a string.
- **c)** React sanitiza todo el HTML por ti.
- **d)** Se elimina dangerouslySetInnerHTML.

**4.** Con Trusted Types, ¿quién sigue siendo responsable de sanitizar?

- **a)** useEffect.
- **b)** React, de forma automática en cada render.
- **c)** Tú, con tus políticas. React solo deja de destruir el tipo.
- **d)** El bundler, al minificar.

---

## ¿Qué cambia en las Transitions independientes de React 19.3?

Antes, React **entrelazaba** todas las Transitions en un único render. Si una Transition era lenta (filtrar una lista enorme, revelar un `Suspense` pesado), **retenía** a las demás aunque no tuvieran nada que ver.

Desde React 19.3 cada Transition se renderiza **por su cuenta**. Una Transition lenta ya no bloquea a otra urgente-pero-no-tanto que el usuario acaba de disparar.

```javascript
function Dashboard() {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('home')
  const [isPending, startTransition] = useTransition()

  const onSearch = value => {
    startTransition(() => setQuery(value))
  }

  const onTab = next => {
    startTransition(() => setTab(next))
  }

  return (
    <>
      <input onChange={e => onSearch(e.target.value)} />
      <nav>
        <button onClick={() => onTab('home')}>Inicio</button>
        <button onClick={() => onTab('stats')}>Stats</button>
      </nav>
      {isPending && <p>Actualizando…</p>}
      <Results query={query} tab={tab} />
    </>
  )
}
```

Cambiar de pestaña no tiene que esperar a que termine el filtrado anterior. El modelo mental no cambia (`startTransition` sigue marcando trabajo no urgente), pero la **planificación** deja de meter todas las Transitions en el mismo saco.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Cómo se planificaban las Transitions antes de React 19.3?

- **a)** Se ejecutaban en el servidor.
- **b)** Se entrelazaban en un único render: una Transition lenta retenía a las demás.
- **c)** Siempre eran síncronas con flushSync.
- **d)** Solo había una Transition por aplicación.

**2.** ¿Qué cambia en React 19.3?

- **a)** Hay que marcar a mano la prioridad con un número.
- **b)** Todas las actualizaciones pasan a ser urgentes.
- **c)** Cada Transition se renderiza por su cuenta y una lenta ya no bloquea a otra.
- **d)** useTransition ahora es síncrono.

**3.** ¿Cambia el modelo mental de startTransition?

- **a)** No: sigue marcando trabajo no urgente. Cambia la planificación, no la API.
- **b)** Sí: solo se puede tener una Transition activa.
- **c)** Sí: ya no existe isPending.
- **d)** Sí: hay que pasar un id único a cada Transition.

**4.** En la práctica, ¿qué ejemplo ilustra la mejora?

- **a)** Los Server Components ya no necesitan await.
- **b)** useState deja de ser asíncrono.
- **c)** Las listas ya no necesitan key.
- **d)** Cambiar de pestaña no tiene que esperar a que termine un filtrado lento anterior.

---

## ¿Qué diferencia hay entre SSR y React Server Components?

El **SSR** genera HTML para que el navegador pueda mostrar la página antes de descargar el JavaScript. Los [React Server Components](https://react.dev/reference/rsc/server-components) determinan qué componentes se ejecutan exclusivamente en el servidor y qué resultado se envía al cliente.

En una ficha de producto se pueden combinar ambas técnicas.

1. Un Server Component consulta el catálogo. Su código y la biblioteca de acceso a datos se quedan en el servidor.
2. El resultado serializado incluye una referencia al componente de cliente `Comprar` y sus props.
3. En la primera visita, el framework usa ese resultado para generar HTML, incluido el del botón.
4. El navegador muestra el HTML y React hidrata la parte interactiva.

Una aplicación puede generar HTML en el servidor sin usar Server Components. También puedes ejecutar Server Components durante el build sin tener un servidor de renderizado en cada visita.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Qué produce el SSR para la primera visita?

- **a)** Una copia del compilador.
- **b)** HTML que el navegador puede mostrar.
- **c)** Solo una hoja de estilos.
- **d)** Una base de datos local.

**2.** ¿Qué sucede con el código exclusivo del Server Component?

- **a)** Solo se ejecuta tras hidratar.
- **b)** Se inyecta como un efecto de cliente.
- **c)** Se descarga en cada clic.
- **d)** Se ejecuta en el servidor y queda fuera del JavaScript del navegador.

---

## ¿Cómo funcionan `cache` y `cacheSignal` en el servidor?

En Server Components, [`cache`](https://react.dev/reference/react/cache) permite reutilizar el resultado de una función para los mismos argumentos durante una petición. [`cacheSignal`](https://react.dev/reference/react/cacheSignal), disponible desde React 19.2, devuelve una señal que se aborta al terminar o cancelar el render.

```javascript
import { cache, cacheSignal } from 'react'

export const leerPerfil = cache(async id => {
  const url = 'https://example.com/perfiles/' + encodeURIComponent(id)
  const respuesta = await fetch(url, { signal: cacheSignal() })
  if (!respuesta.ok) throw new Error('Perfil no disponible')
  return respuesta.json()
})
```

Si la cabecera y la ficha llaman a `leerPerfil(42)`, comparten la misma promesa. Exporta una única función memoizada. Dos llamadas independientes a `cache` crean cachés distintas y dos objetos recién creados tampoco son el mismo argumento.

La señal corresponde al render del servidor completo. Para cancelar trabajo en un efecto del navegador puedes usar `AbortController`.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Qué comparten dos componentes que llaman a leerPerfil(42) durante la misma petición?

- **a)** Todos los perfiles de todas las sesiones.
- **b)** El estado local del navegador.
- **c)** El resultado de la misma función memoizada.
- **d)** El DOM de la cabecera.

**2.** ¿Cuándo se aborta la señal de cacheSignal?

- **a)** Cada vez que se lee la caché.
- **b)** Al terminar cada componente hijo.
- **c)** Solo al cerrar la pestaña.
- **d)** Cuando React termina o abandona el render del servidor.

---

## ¿Cómo funciona el prerenderizado parcial en React?

El [prerenderizado parcial](https://react.dev/blog/2025/10/01/react-19-2#partial-pre-rendering) permite preparar por adelantado la parte común de una página y completar el resto al recibir una petición. En una tienda, la descripción del producto puede ser pública mientras el carrito depende de la sesión.

1. Coloca el contenido dinámico bajo un límite de `Suspense`.
2. Durante la generación, [`prerender`](https://react.dev/reference/react-dom/static/prerender) puede interrumpirse con una señal. El resultado incluye el HTML disponible en `prelude` y el trabajo aplazado en `postponed`.
3. Si hay trabajo pendiente, [`resume`](https://react.dev/reference/react-dom/server/resume) recibe el mismo árbol y ese estado para continuar y enviar el resto por streaming.

El framework suele coordinar estas fases. Comparte en caché solo contenido público. Los datos del carrito deben resolverse para la sesión de la petición.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Qué parte del resultado describe el trabajo aplazado?

- **a)** prelude
- **b)** fallback
- **c)** children
- **d)** postponed

**2.** ¿Qué API permite continuar el render mediante streaming?

- **a)** createPortal
- **b)** useEffect
- **c)** hydrateRoot
- **d)** resume

---

## ¿Cómo investigar un render lento con React Performance Tracks?

[React Performance Tracks](https://react.dev/reference/dev-tools/react-performance-tracks) añade pistas de React al panel de rendimiento de navegadores compatibles. En una compilación de desarrollo o de perfilado, graba una interacción concreta, por ejemplo escribir una letra en un buscador.

- En **Scheduler**, localiza la actualización urgente, el trabajo de transición y el commit.
- En **Components**, busca qué ramas han consumido más tiempo. Inspecciona las props que cambiaron cuando esa información esté disponible.
- Compara la misma ventana temporal con los eventos del navegador. Si el coste está en recalcular el layout de miles de filas, memoizar el filtro puede aportar poco.

Repite la misma interacción con los mismos datos después del cambio. Para comparar tiempos usa una compilación de perfilado y ten en cuenta el coste de la instrumentación.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Qué pista permite distinguir trabajo urgente y transiciones?

- **a)** Scheduler.
- **b)** Elements.
- **c)** Storage.
- **d)** Network.

**2.** Si domina el cálculo de layout de una lista enorme, ¿qué probarías primero?

- **a)** Memoizar todas las funciones sin medir.
- **b)** Añadir más nodos al DOM.
- **c)** Renderizar solo las filas visibles y volver a medir.
- **d)** Mover el filtro a un efecto sin dependencias.

---

## ¿Cómo precargar recursos con `preload` y `preinit`?

[`preload`](https://react.dev/reference/react-dom/preload) avisa al navegador para que empiece a descargar un recurso que necesitarás pronto. [`preinit`](https://react.dev/reference/react-dom/preinit) también aplica la hoja de estilos o ejecuta el script cuando está disponible.

```javascript
import { preload } from 'react-dom'

function Portada({ imagen, titulo }) {
  preload(imagen, { as: 'image', fetchPriority: 'high' })
  return <img src={imagen} alt={titulo} width="960" height="540" />
}
```

La pista es útil si el navegador descubriría la imagen tarde, por ejemplo detrás de una parte del árbol que suspende. Si ya está al principio del HTML, mide antes de añadirla. Precargar toda una galería puede retrasar la imagen principal.


##### Pon a prueba

*Responde sin mirar el solucionario del final del capítulo. Marca una sola opción.*

**1.** ¿Qué hace preload con un script?

- **a)** Lo guarda en el estado del componente.
- **b)** Bloquea siempre la hidratación.
- **c)** Inicia su descarga sin ejecutarlo.
- **d)** Lo ejecuta inmediatamente.

**2.** ¿Qué puede hacer preinit con una hoja de estilos?

- **a)** Eliminar las reglas globales.
- **b)** Convertirla en una imagen.
- **c)** Transformarla en JSX.
- **d)** Descargarla y aplicarla.

---


{pagebreak}

## Solucionario

*Comprueba tus respuestas cuando hayas terminado las preguntas del capítulo.*

### ¿Es React una biblioteca o un framework? ¿Por qué?

1. **b)** Como una biblioteca.
2. **b)** Porque necesitas otras bibliotecas para crear una aplicacion completa.
3. **c)** Sistema de enrutado de aplicaciones.
4. **a)** Next.js, porque incluye React, enrutado, SSR, etc.

### ¿Para qué sirve el hook `useImperativeHandle`?

1. **d)** Definir que propiedades y metodos son accesibles desde el componente padre.
2. **a)** Dos: una referencia y una funcion que devuelve un objeto.
3. **b)** useRef para crear la referencia interna.

### ¿Para qué sirve el método `cloneElement` de React?

1. **c)** Clonar un elemento React y anadir o modificar sus props.
2. **c)** Las props nuevas reemplazan a las originales.
3. **c)** Para modificar un elemento que viene del padre sin posibilidad de re-crearlo.

### ¿Qué son los portales en React?

1. **b)** Renderizar un componente en un nodo del DOM que no es hijo del componente que lo renderiza.
2. **c)** createPortal de react-dom.
3. **a)** Dos: el componente a renderizar y el nodo del DOM destino.
4. **b)** Modales.

### ¿Por qué `StrictMode` renderiza dos veces la aplicación?

1. **a)** Para encontrar efectos que necesitan limpieza y exponer problemas de race conditions.
2. **d)** Repite el ciclo de los efectos en desarrollo.
3. **a)** Race conditions y efectos sin limpieza.

### ¿Qué problemas crees que pueden aparecer en una aplicación al querer visualizar listas de miles/millones de datos?

1. **d)** Interfaces lentas y posibles timeouts en la respuesta.
2. **d)** El navegador no podra gestionarlo y la aplicacion sera inusable.
3. **d)** El equilibrio entre rendimiento y experiencia de usuario.

### ¿Cómo puedes abortar una petición fetch con `useEffect` en React?

1. **d)** AbortController
2. **b)** En la funcion de limpieza (return) del useEffect.
3. **b)** La propiedad signal del controller.
4. **a)** AbortError

### ¿Qué solución/es implementarías para evitar problemas de rendimiento al trabajar con listas de miles/millones de datos?

1. **d)** Paginacion (Pagination).
2. **c)** Solo monta los elementos visibles en el viewport mas un buffer.
3. **b)** react-virtualized
4. **c)** Permite hacer busquedas/filtrados en memoria sin mas llamadas al servidor.

### ¿Qué es el hook `useDebugValue`?

1. **c)** Mostrar un valor personalizado en React DevTools para depurar.
2. **a)** En la pestana de React DevTools.
3. **a)** No, solo es util para depurar en desarrollo.

### ¿Qué es el `Profiler` en React?

1. **c)** Medir el tiempo que tarda en renderizarse un componente y sus hijos.
2. **b)** id (identificador unico) y onRender (funcion callback).
3. **c)** Cada vez que el componente se renderiza.

### ¿Cómo puedes acceder al evento nativo del navegador en React?

1. **b)** SyntheticEvent
2. **d)** nativeEvent
3. **d)** e.nativeEvent

### ¿Cómo puedes registrar un evento en la fase de captura en React?

1. **c)** En la fase de burbuja (bubbling).
2. **c)** Anadiendo 'Capture' al nombre del evento (ej: onClickCapture).
3. **a)** onClickCapture

### ¿Cómo puedes mejorar el rendimiento del Server Side Rendering en React para evitar que bloquee el hilo principal?

1. **b)** Es sincrono y bloquea el hilo principal.
2. **a)** renderToPipeableStream
3. **b)** onShellReady

### ¿Qué diferencia hay entre `renderToStaticNodeStream()` y `renderToPipeableStream()`?

1. **d)** HTML estático sin soporte de hidratación.
2. **c)** prerenderToNodeStream de react-dom/static.
3. **b)** Un objeto con pipe y abort.

### ¿Para qué sirve el hook `useDeferredValue`?

1. **c)** Renderizar un valor con prioridad baja.
2. **d)** Un valor inicial opcional.
3. **d)** Actualizar una lista de resultados mientras el input sigue respondiendo.

### ¿Para qué sirve el método `renderToReadableStream()`?

1. **b)** Entornos que soporten Web Streams como Deno.
2. **c)** renderToPipeableStream
3. **c)** stream.allReady

### ¿Qué es la función `use` en React y para qué se utiliza?

1. **d)** Suspender la renderizacion hasta que una promesa se resuelva.
2. **a)** Una promesa estable creada en el servidor o reutilizada desde una caché.
3. **a)** Durante el render, incluso dentro de una condición.

### ¿Para qué sirve el hook `useInsertionEffect`?

1. **a)** Para librerias de estilos (CSS-in-JS).
2. **d)** Antes de que el DOM se pinte, justo despues de calcular el JSX.
3. **d)** Parpadeos o flash of unstyled content (FOUC).

### ¿Cómo se complementan `useMemo`, `useCallback`, `useTransition` y `useDeferredValue` para optimizar el rendimiento?

1. **d)** Memoriza valores costosos para evitar recomputarlos si sus dependencias no cambian.
2. **b)** useCallback memoriza funciones, useMemo memoriza valores.
3. **a)** Baja la prioridad de ciertas actualizaciones para mantener la UI fluida.
4. **a)** Retrasa la propagacion de un valor a la parte cara del render.

### ¿Qué es Concurrent React y qué problemas resuelve?

1. **d)** Renderizado interruptible y priorizable para no bloquear la interacción.
2. **c)** createRoot (en lugar de ReactDOM.render legacy).
3. **a)** useTransition, useDeferredValue, Suspense y startTransition.

### ¿Qué es React Fiber?

1. **a)** La arquitectura de reconciliación de React desde la versión 16.
2. **c)** Trabajo incremental, bases para concurrent rendering y mejor manejo de prioridades.
3. **d)** No; es un detalle del runtime, aunque explica capacidades de React.

### ¿Qué es el React Compiler y qué ventajas aporta?

1. **c)** Analiza el código y memoiza automáticamente cuando es seguro.
2. **b)** Muchos useMemo, useCallback y React.memo manuales.
3. **c)** No; sigue siendo importante un buen diseño de estado y componentes puros.

### ¿Cómo puedo hacer testing de un componente?

1. **d)** React Testing Library (@testing-library/react).
2. **c)** Probar lo que el usuario ve y hace, no detalles de implementación.
3. **a)** getByRole("button", { name: "..." }).

### ¿Cómo puedo hacer testing de un hook?

1. **b)** Con renderHook de @testing-library/react.
2. **c)** Con act(() => { ... }).
3. **d)** Pasar un wrapper con el Provider en las opciones de renderHook.

### ¿Qué es Flux?

1. **b)** Un patron de arquitectura de aplicaciones basado en flujo unidireccional de datos.
2. **c)** En una sola direccion: de las vistas a los stores.
3. **b)** Redux

### ¿Cómo se puede renderizar un Context desde un Server Component?

1. **d)** No: createContext es de cliente. El servidor solo puede renderizar un Context importado de un módulo 'use client'.
2. **c)** Ya no hace falta un Provider envoltorio: puedes renderizar <UserContext value={...}> directo.
3. **b)** De un módulo marcado con 'use client' que exporta el Context.
4. **c)** Pasar datos del servidor al árbol de cliente sin un Provider que solo reenvía props.

### ¿Qué son Trusted Types y cómo los soporta React 19.3?

1. **c)** XSS basado en DOM: exigen objetos tipados en sinks como innerHTML.
2. **a)** Lo coercía a string ('' + value) y el navegador rechazaba el string crudo.
3. **b)** Pasa los objetos Trusted Types al DOM sin coercionarlos a string.
4. **c)** Tú, con tus políticas. React solo deja de destruir el tipo.

### ¿Qué cambia en las Transitions independientes de React 19.3?

1. **b)** Se entrelazaban en un único render: una Transition lenta retenía a las demás.
2. **c)** Cada Transition se renderiza por su cuenta y una lenta ya no bloquea a otra.
3. **a)** No: sigue marcando trabajo no urgente. Cambia la planificación, no la API.
4. **d)** Cambiar de pestaña no tiene que esperar a que termine un filtrado lento anterior.

### ¿Qué diferencia hay entre SSR y React Server Components?

1. **b)** HTML que el navegador puede mostrar.
2. **d)** Se ejecuta en el servidor y queda fuera del JavaScript del navegador.

### ¿Cómo funcionan `cache` y `cacheSignal` en el servidor?

1. **c)** El resultado de la misma función memoizada.
2. **d)** Cuando React termina o abandona el render del servidor.

### ¿Cómo funciona el prerenderizado parcial en React?

1. **d)** postponed
2. **d)** resume

### ¿Cómo investigar un render lento con React Performance Tracks?

1. **a)** Scheduler.
2. **c)** Renderizar solo las filas visibles y volver a medir.

### ¿Cómo precargar recursos con `preload` y `preinit`?

1. **c)** Inicia su descarga sin ejecutarlo.
2. **d)** Descargarla y aplicarla.
