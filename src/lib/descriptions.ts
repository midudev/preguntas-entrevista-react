export const descriptions: Record<string, string> = {
  'cant-perform-a-react-state-update-on-an-unmounted-component':
    'React 18 retiró el aviso de actualización tras el desmontaje. Aprende a limpiar suscripciones y a evitar que una respuesta antigua sobrescriba datos.',
  'como-anadir-un-evento-a-un-componente-en-react':
    'Los eventos en React reciben funciones como props. Así puedes responder a un clic con onClick y evitar que el manejador se ejecute al renderizar.',
  'como-crear-un-componente-en-react':
    'Un componente de React puede ser una función que devuelve JSX. Aprende a nombrarlo, pasarle datos con props y reutilizarlo en distintas vistas.',
  'como-crear-un-hook-personalizado-custom-hook':
    'Un hook personalizado extrae lógica compartida entre componentes. Aprende a nombrarlo con el prefijo use y a devolver los valores que necesita la vista.',
  'como-funciona-el-hook-use-form-status-y-que-aporta-junto-a-las-server-actions':
    'useFormStatus permite a un botón saber si su formulario sigue enviándose. Revisa dónde leer pending y cómo acceder a los datos de la última acción.',
  'como-funciona-react-memo-y-cuando-es-util':
    'React.memo puede ahorrar un render si las props siguen iguales. Descubre cuándo compensa y por qué una función nueva puede invalidar la comparación.',
  'como-mantener-los-componentes-puros-y-que-ventajas-tiene':
    'Un componente puro devuelve el mismo resultado si recibe los mismos datos. Aprende a evitar mutaciones y a separar los efectos del renderizado.',
  'como-podemos-ejecutar-codigo-cuando-el-componente-se-desmonta-del-arbol':
    'Devuelve una función desde useEffect para liberar recursos al desmontar el componente. Úsala para cancelar temporizadores o eliminar suscripciones.',
  'como-podemos-ejecutar-codigo-cuando-el-componente-se-monta':
    'Un efecto con dependencias vacías se ejecuta tras el montaje. Entiende en qué momento corre y qué ocurre si React vuelve a montar el componente.',
  'como-puedes-abortar-una-peticion-fetch-con-use-effect-en-react':
    'Evita que una respuesta antigua sobrescriba datos recientes en React. Cancela la petición pendiente con AbortController cuando cambie el efecto.',
  'como-puedes-acceder-al-evento-nativo-del-navegador-en-react':
    'La propiedad nativeEvent da acceso al evento del navegador. Descubre cuándo usarla y qué diferencia hay entre el objeto original y el de React.',
  'como-puedes-aplicar-clases-css-a-un-componente-en-react-y-por-que-no-se-puede-usar-class':
    'Usa className para asignar clases CSS a un elemento JSX. Aprende a pasar una cadena o una expresión y a comprobar el resultado en el DOM.',
  'como-puedes-aplicar-estilos-en-linea-a-un-componente-en-react':
    'La prop style admite un objeto de JavaScript. Aprende a escribir propiedades CSS en camelCase y a calcular estilos a partir de datos del componente.',
  'como-puedes-cancelar-una-peticion-a-una-api-en-use-effect-correctamente':
    'Pasa una señal de AbortController a fetch y llama a abort desde la limpieza de useEffect para detener la descarga al desmontar el componente.',
  'como-puedes-crear-un-server-side-rendering-con-react-desde-cero':
    'Genera el HTML inicial de una aplicación de React en el servidor y conecta después la interfaz en el navegador. Repasa el papel de la hidratación.',
  'como-puedes-escribir-comentarios-en-react':
    'Dentro de JSX puedes encerrar un comentario de bloque entre llaves. Fuera del marcado se aplican las reglas habituales de comentarios de JavaScript.',
  'como-puedes-evitar-re-renders-innecesarios-al-usar-context':
    'Cuando cambia el valor del proveedor, React actualiza a sus consumidores. Aprende a separar contextos y a mantener estables las referencias.',
  'como-puedes-exportar-multiples-componentes-de-un-mismo-archivo':
    'Las exportaciones nombradas permiten compartir varios componentes de React en un módulo. Aprende a declararlos e importarlos usando sus nombres.',
  'como-puedes-inicializar-un-proyecto-de-react-desde-cero':
    'Crea un proyecto de React con Vite, instala las dependencias e inicia el servidor local. Repasa las opciones para arrancar una aplicación desde cero.',
  'como-puedes-mejorar-el-rendimiento-del-server-side-rendering-en-react-para-evitar-que-bloquee-el-hilo-principal':
    'renderToString genera el HTML de forma síncrona. Descubre cómo enviar una respuesta por partes desde el servidor con las API de streaming de React.',
  'como-puedes-prevenir-el-comportamiento-por-defecto-de-un-evento-en-react':
    'Llama a preventDefault durante el evento para impedir la acción habitual del navegador, como recargar la página cuando se envía un formulario.',
  'como-puedes-registrar-un-evento-en-la-fase-de-captura-en-react':
    'Los eventos en fase de captura recorren primero los elementos padre. Comprueba en qué orden se ejecutan onClickCapture y onClick en una jerarquía.',
  'como-puedo-aplicar-estilos-de-forma-condicional-a-un-componente-en-react':
    'Elige clases CSS o calcula propiedades de style con expresiones de JavaScript. Así puedes cambiar la apariencia de un componente según su estado.',
  'como-puedo-hacer-testing-de-un-componente':
    'Renderiza un componente en un test, busca sus controles y simula una interacción para comprobar el resultado que vería una persona al usarlo.',
  'como-puedo-hacer-testing-de-un-hook':
    'Prueba un hook personalizado con renderHook. Aprende a leer el valor devuelto y a envolver las actualizaciones en act antes de verificar el estado.',
  'como-puedo-importar-de-forma-dinamica-un-componente-en-react':
    'Combina import() con React.lazy para descargar un componente cuando haga falta. Muestra una alternativa con Suspense mientras llega el módulo.',
  'como-puedo-inyectar-html-directamente-en-un-componente-de-react':
    'dangerouslySetInnerHTML permite insertar marcado en un elemento. Conoce el formato de la prop y por qué hay que revisar el origen del HTML.',
  'como-puedo-pasar-un-parametro-a-una-funcion-que-maneja-un-evento-en-react':
    'Usa una función como manejador de onClick para pasar el identificador de un elemento y el evento sin ejecutar la acción durante el renderizado.',
  'como-puedo-validar-el-tipo-de-mis-props':
    'React 19 ignora propTypes. Aprende a tipar props con TypeScript, asignar valores por defecto y validar datos externos en tiempo de ejecución.',
  'como-puedo-validar-las-propiedades-de-un-array-con-prop-types':
    'Cómo funcionaba PropTypes.arrayOf en React 18 y cómo describir una lista de objetos en TypeScript al migrar a React 19.',
  'como-puedo-validar-las-propiedades-de-un-objeto-con-prop-types':
    'Compara PropTypes.shape y exact en React 18 y aprende a describir la estructura de un objeto con TypeScript para React 19.',
  'como-se-complementan-use-memo-use-callback-use-transition-y-use-deferred-value-para-optimizar-el-rendimiento':
    'Compara cuatro herramientas de React para memorizar valores y funciones o posponer trabajo costoso. Identifica el problema que resuelve cada una.',
  'como-se-puede-renderizar-un-context-desde-un-server-component':
    'Desde React 19.3 puedes renderizar un contexto de cliente directamente en un Server Component. Descubre dónde crearlo y cómo pasar su valor.',
  'como-se-transforma-el-jsx':
    'El compilador convierte JSX en llamadas de JavaScript. Sigue el paso de una etiqueta con atributos e hijos al objeto que React utiliza para renderizar.',
  'como-suscribirse-a-un-evento-en-use-effect':
    'Registra un listener desde useEffect y elimínalo en la limpieza. Comprueba por qué necesitas conservar la misma referencia al manejador del evento.',
  'cual-es-el-proposito-del-atributo-key-en-react-y-por-que-es-importante-usarlo-correctamente-al-renderizar-listas-de-elementos':
    'React usa la key para reconocer cada elemento entre renders. Elige un identificador estable para conservar su estado al insertar o reordenar una lista.',
  'cual-es-la-diferencia-entre-componente-y-elemento-en-react':
    'Un componente define cómo se crea una parte de la interfaz. Un elemento describe una aparición concreta de ese componente con sus props e hijos.',
  'cual-es-la-diferencia-entre-la-prop-action-y-el-atributo-form-action-en-react-next-js':
    'La prop action indica cómo procesar el formulario y formAction permite cambiar esa acción desde un botón. Compara los dos usos en React y Next.js.',
  'cual-es-la-diferencia-entre-use-callback-y-use-memo':
    'useMemo conserva el resultado de un cálculo y useCallback conserva una función. Compara sus dependencias y elige según el valor que necesites reutilizar.',
  'cuales-son-las-caracteristicas-principales-de-react':
    'React combina componentes, estado y una descripción declarativa de la interfaz. Repasa cómo viajan los datos y qué provoca una actualización de la vista.',
  'cuales-son-las-reglas-de-los-hooks-en-react':
    'Llama a los hooks en el nivel superior de componentes o hooks personalizados. Entiende por qué un condicional puede alterar el orden de las llamadas.',
  'cuando-y-por-que-es-recomendable-importar-componentes-de-forma-dinamica':
    'Una importación dinámica retrasa la descarga de un módulo. Descubre cuándo separar rutas o componentes pesados y qué mostrar mientras se cargan.',
  'cuantos-use-effect-puede-tener-un-componente':
    'Puedes definir varios efectos en un componente. Separa las tareas que se sincronizan con recursos distintos y elige las dependencias de cada una.',
  'en-react-19-se-necesita-todavia-forward-ref':
    'En React 19 los componentes de función pueden recibir ref como prop. Compara este patrón con forwardRef y revisa cómo exponer el nodo interno.',
  'es-buena-idea-usar-siempre-use-callback-para-optimizar-nuestros-componentes':
    'useCallback resulta útil cuando la identidad de una función afecta a otro componente o a las dependencias de un efecto. Aprende a reconocer esos casos.',
  'es-buena-idea-usar-siempre-use-memo-para-optimizar-nuestros-componentes':
    'Reserva useMemo para cálculos costosos o valores que necesitan una referencia estable. Comprueba qué dependencias obligan a calcular el valor de nuevo.',
  'es-react-una-biblioteca-o-un-framework-por-que':
    'React se centra en construir interfaces con componentes. Descubre qué decisiones siguen en manos del proyecto y qué aporta un framework basado en React.',
  'explica-casos-de-uso-del-hook-use-effect':
    'Conecta un componente a recursos externos con useEffect. Repasa cuándo iniciar una petición o una suscripción y qué liberar al cambiar las dependencias.',
  'para-que-sirve-add-transition-type':
    'addTransitionType identifica el motivo de una transición. Así puedes elegir animaciones distintas al avanzar y retroceder entre las mismas vistas.',
  'para-que-sirve-el-hook-use-action-state':
    'useActionState conserva el último resultado de una acción. Aprende a usar ese estado para mostrar errores o confirmaciones junto a un formulario.',
  'para-que-sirve-el-hook-use-callback':
    'Con useCallback puedes reutilizar una referencia a una función mientras sus dependencias sigan iguales. Descubre qué ocurre cuando cambia alguna.',
  'para-que-sirve-el-hook-use-deferred-value':
    'useDeferredValue permite seguir escribiendo mientras React prepara una vista más costosa con el nuevo valor. Comprueba cómo se actualizan los resultados.',
  'para-que-sirve-el-hook-use-imperative-handle':
    'useImperativeHandle controla qué operaciones puede invocar un componente padre mediante una ref. Expón solo las acciones que necesita, como enfocar.',
  'para-que-sirve-el-hook-use-insertion-effect':
    'Las bibliotecas de estilos usan useInsertionEffect para insertar reglas CSS antes de que los efectos de diseño necesiten medir los elementos del DOM.',
  'para-que-sirve-el-hook-use-sync-external-store':
    'Conecta React a una fuente de datos externa con useSyncExternalStore. Define cómo suscribirse a los cambios y cómo leer una instantánea del valor.',
  'para-que-sirve-el-hook-use-transition-y-cuando-deberias-usarlo':
    'useTransition permite marcar actualizaciones que pueden esperar y saber si siguen pendientes. Mantén la respuesta inmediata en los controles de entrada.',
  'para-que-sirve-el-metodo-clone-element-de-react':
    'cloneElement crea otro elemento de React a partir del original. Aprende cómo conserva o sustituye sus props y qué ocurre si le pasas nuevos hijos.',
  'para-que-sirve-el-metodo-render-to-readable-stream':
    'renderToReadableStream produce un flujo de HTML en entornos compatibles con Web Streams. Descubre cómo empezar a responder antes de completar la vista.',
  'por-que-debemos-utilizar-una-funcion-para-actualizar-el-estado-de-react':
    'Si el nuevo estado depende del anterior, pasa una función al setter. Compara qué ocurre al encadenar varios incrementos dentro del mismo manejador.',
  'por-que-es-recomendable-exportar-los-componentes-de-react-de-forma-nombrada':
    'Las exportaciones nombradas hacen explícitos los componentes disponibles en un archivo. Repasa cómo facilitan las importaciones y los cambios de nombre.',
  'por-que-es-recomendable-usar-fragment-en-vez-de-un-div':
    'Un Fragment agrupa varios elementos hermanos sin añadir un contenedor al DOM. Descubre por qué importa en tablas y diseños que dependen de la jerarquía.',
  'por-que-no-podemos-usar-un-if-en-el-renderizado-de-un-componente':
    'Las llaves de JSX esperan una expresión de JavaScript. Usa un operador ternario para elegir entre dos vistas o coloca el if antes de devolver el marcado.',
  'por-que-no-se-debe-mutar-el-estado-directamente-en-react':
    'Cambiar un objeto de estado en el sitio puede impedir que React detecte la actualización. Aprende a crear una copia conservando los valores anteriores.',
  'por-que-puede-ser-mala-idea-pasar-siempre-todas-las-props-de-un-objeto-a-un-componente':
    'Expandir un objeto con spread puede trasladar props inesperadas al DOM o sobrescribir valores. Revisa qué recibe el componente y en qué orden se asigna.',
  'por-que-puede-ser-mala-practica-usar-el-index-como-key-en-un-listado-de-react':
    'El índice de una lista cambia al insertar o borrar elementos. Entiende cómo esto puede mover el estado a otra fila y cuándo usar un identificador propio.',
  'por-que-strict-mode-renderiza-dos-veces-la-aplicacion':
    'StrictMode repite ciertas operaciones en desarrollo para detectar renders impuros y efectos sin limpieza. Revisa qué comprobar si ves mensajes duplicados.',
  'puedes-poner-un-ejemplo-de-efectos-colaterales-en-react':
    'Una petición o una suscripción cambia algo fuera del render. Aprende a distinguir las acciones del usuario de la sincronización con recursos externos.',
  'que-cambia-en-las-transitions-independientes-de-react-19-3':
    'Las transiciones independientes permiten que una actualización termine aunque otra siga esperando. Examina el caso de una lista lenta y una vista rápida.',
  'que-diferencia-existe-entre-shadow-dom-y-virtual-dom':
    'El Shadow DOM proporciona encapsulación en el navegador y el Virtual DOM representa una interfaz en memoria. Compara qué problema aborda cada mecanismo.',
  'que-diferencia-hay-entre-componentes-controlados-y-no-controlados-que-ventajas-y-desventajas-tienen':
    'Un campo controlado lee su valor del estado de React. En uno no controlado el DOM conserva el valor y puedes consultarlo cuando envíes el formulario.',
  'que-diferencia-hay-entre-componentes-de-servidor-y-componentes-de-cliente-en-react-next-js':
    'Los componentes de servidor pueden leer datos cerca de su origen. Aprende dónde situar el límite de cliente para usar estado y responder a eventos.',
  'que-diferencia-hay-entre-props-y-state':
    'Las props llegan desde el componente padre y el estado recoge datos que cambian durante la interacción. Descubre quién puede actualizar cada valor.',
  'que-diferencia-hay-entre-react-dom-render-create-root-y-hydrate-root':
    'Compara la API clásica de ReactDOM con createRoot para una interfaz nueva y hydrateRoot para conectar una vista cuyo HTML ya llegó desde el servidor.',
  'que-diferencia-hay-entre-render-to-static-node-stream-y-render-to-pipeable-stream':
    'Compara los flujos de HTML de React en Node.js. Elige entre una página estática y una respuesta que permita hidratar la interfaz en el navegador.',
  'que-diferencia-hay-entre-use-effect-y-use-layout-effect':
    'useLayoutEffect permite medir el DOM antes de que el navegador pinte. Compara su coste con useEffect y decide cuándo es necesario bloquear el pintado.',
  'que-es-concurrent-react-y-que-problemas-resuelve':
    'React puede interrumpir trabajo de renderizado para atender una interacción prioritaria. Descubre cómo se mantiene visible una interfaz coherente.',
  'que-es-el-batching-de-actualizaciones-de-estado-en-react':
    'React puede agrupar varias actualizaciones de estado en un render. Revisa cómo se procesan los setters y qué ocurre al leer el valor dentro del evento.',
  'que-es-el-binding':
    'Entiende cómo llega el valor de this a los manejadores de una clase de React y por qué se usa bind o una función flecha para conservar el contexto.',
  'que-es-el-ciclo-de-vida-de-un-componente-en-react':
    'Sigue el montaje, las actualizaciones y el desmontaje de un componente. Identifica en qué momento empezar una suscripción y cuándo liberar sus recursos.',
  'que-es-el-componente-view-transition-en-react':
    'ViewTransition coordina cambios visuales entre dos estados de la interfaz. Aprende qué elementos participan en la transición y cuándo se activa.',
  'que-es-el-compound-components-pattern':
    'El patrón de componentes compuestos permite diseñar piezas que comparten estado y se usan juntas. Descubre cómo coordinar el padre con sus hijos.',
  'que-es-el-estado-derivado-y-por-que-conviene-calcularlo-en-el-render':
    'Si un dato se obtiene de las props o del estado actual, puedes calcularlo al renderizar y evitar mantener dos valores que podrían desincronizarse.',
  'que-es-el-estado-en-react':
    'El estado permite recordar información entre renders. Descubre cómo un componente de React conserva sus datos y solicita una actualización de la interfaz.',
  'que-es-el-hook-use-debug-value':
    'Añade una etiqueta a un hook personalizado con useDebugValue para reconocer su estado en React DevTools y facilitar la depuración del componente.',
  'que-es-el-hook-use-form-state-y-cuando-conviene-usarlo':
    'Migra de useFormState a useActionState en React 19. Aprende a leer el resultado de una acción y a desactivar el botón mientras se envía el formulario.',
  'que-es-el-profiler-en-react':
    'Profiler mide el trabajo de renderizado de una parte del árbol de React. Revisa los datos que recibe onRender para localizar actualizaciones costosas.',
  'que-es-el-react-compiler-y-que-ventajas-aporta':
    'React Compiler analiza componentes y hooks para reutilizar cálculos cuando sus entradas siguen iguales. Entiende su relación con la memoización manual.',
  'que-es-el-renderizado-condicional-en-react':
    'Usa condiciones de JavaScript para elegir qué parte de la interfaz mostrar. Compara un retorno anticipado con un ternario y el operador lógico AND.',
  'que-es-el-renderizado-de-listas-en-react':
    'Transforma un array de datos en elementos de React con map y asigna una key estable para que cada fila conserve su identidad cuando cambie la lista.',
  'que-es-el-strict-mode-en-react':
    'StrictMode activa comprobaciones adicionales en desarrollo. Aprende a detectar efectos mal limpiados y operaciones que modifican datos durante el render.',
  'que-es-el-synthetic-event-en-react':
    'SyntheticEvent ofrece una interfaz común para los eventos de React. Revisa cómo identificar el elemento de origen y acceder al evento del navegador.',
  'que-es-el-virtual-dom':
    'El Virtual DOM describe la interfaz en memoria. Descubre cómo React compara dos versiones de esa representación para decidir qué cambios aplicar al DOM.',
  'que-es-flush-sync-en-react':
    'flushSync fuerza a React a aplicar actualizaciones de forma síncrona. Revisa cuándo una integración necesita leer el DOM actualizado y qué coste tiene.',
  'que-es-flux':
    'Flux organiza el estado mediante un flujo de datos unidireccional. Sigue el recorrido de una acción hasta el almacén y la actualización de la vista.',
  'que-es-la-composicion-de-componentes-y-por-que-react-la-prefiere-a-la-herencia':
    'La composición combina componentes con props y children para reutilizar una interfaz. Compara este enfoque con especializar una clase por herencia.',
  'que-es-la-funcion-use-en-react-y-para-que-se-utiliza':
    'La función use permite leer recursos como una promesa o un contexto durante el render. Descubre qué muestra Suspense mientras se espera la respuesta.',
  'que-es-la-hidratacion-hydration-en-react':
    'La hidratación conecta React al HTML generado en el servidor. Entiende por qué el primer render del cliente debe coincidir con el contenido recibido.',
  'que-es-la-reconciliacion-reconciliation-en-react':
    'Durante la reconciliación React compara elementos por tipo y posición. Descubre cuándo conserva el estado y qué cambia al asignar una key diferente.',
  'que-es-react-dom':
    'React DOM conecta los componentes de React con el navegador. Aprende a crear una raíz para renderizar la aplicación o hidratar el HTML del servidor.',
  'que-es-react-fiber':
    'Fiber organiza el trabajo de renderizado en unidades pequeñas. Descubre cómo React puede priorizar una actualización y retomar el trabajo pendiente.',
  'que-es-react-lazy-y-como-se-combina-con-suspense':
    'React.lazy carga el código de un componente bajo demanda. Sitúalo dentro de Suspense para mostrar una vista de espera mientras se resuelve la importación.',
  'que-es-start-transition-y-en-que-se-diferencia-de-actualizar-el-estado-de-forma-normal':
    'startTransition marca actualizaciones de estado como trabajo que puede interrumpirse. Descubre cómo priorizar la respuesta inmediata a una interacción.',
  'que-es-suspense-en-react-y-para-que-se-usa':
    'Suspense permite definir una vista de espera para una parte del árbol. Aprende cuándo aparece el fallback y qué sucede al estar listo el contenido.',
  'que-es-un-componente':
    'Un componente representa una parte reutilizable de la interfaz. Descubre cómo recibe datos a través de props y se combina con otras piezas mediante JSX.',
  'que-es-una-stale-closure-y-como-afecta-a-los-hooks':
    'Una función puede conservar valores de un render anterior. Revisa las dependencias de hooks para evitar lecturas desactualizadas en efectos y callbacks.',
  'que-es-y-para-que-sirve-la-prop-children-en-react':
    'La prop children contiene lo que escribes entre las etiquetas de un componente. Úsala para crear contenedores que aceptan contenido variado.',
  'que-hace-el-hook-use-id':
    'useId genera identificadores para relacionar controles, etiquetas y ayudas accesibles. Descubre por qué las claves de listas deben proceder de los datos.',
  'que-hace-el-hook-use-layout-effect':
    'useLayoutEffect se ejecuta después de actualizar el DOM y antes de pintar la vista. Aprende cuándo usarlo para medir un elemento y ajustar su posición.',
  'que-hace-el-hook-use-reducer':
    'Con useReducer describes los cambios de estado mediante acciones. Repasa cómo se calcula el siguiente valor a partir del estado anterior y de cada acción.',
  'que-hace-la-api-browser-de-react-dom':
    'La llamada use(browser()) permite reservar una parte de la interfaz para el navegador. Revisa qué ocurre con ese componente durante el render del servidor.',
  'que-java-script-necesito-para-aprender-react':
    'Repasa funciones, arrays, objetos, módulos y sintaxis moderna de JavaScript. Relaciona cada concepto con las expresiones de los componentes de React.',
  'que-problema-resuelve-el-hook-use-optimistic':
    'useOptimistic permite mostrar el resultado esperado de una acción mientras llega la respuesta. Descubre cómo vuelve la interfaz al estado confirmado.',
  'que-problemas-crees-que-pueden-aparecer-en-una-aplicacion-al-querer-visualizar-listas-de-miles-millones-de-datos':
    'Una lista con miles de nodos aumenta el trabajo de renderizado y del navegador. Identifica por qué se ralentiza el desplazamiento y cómo reducir ese coste.',
  'que-provoca-un-re-render-en-un-componente-de-react':
    'Los cambios de estado o contexto y el render del padre pueden volver a ejecutar un componente. Distingue ese trabajo de modificar el DOM.',
  'que-quiere-decir-warning-each-child-in-a-list-should-have-a-unique-key-prop':
    'El aviso de key aparece cuando React no puede distinguir los elementos hermanos de una lista. Asigna una clave estable al elemento que devuelve map.',
  'que-significa-exactamente-que-sea-declarativo':
    'En React describes qué interfaz corresponde a cada estado y la biblioteca aplica los cambios al DOM. Compara este enfoque con manipular nodos paso a paso.',
  'que-significa-la-expresion-subir-el-estado':
    'Subir el estado consiste en llevar un dato compartido al ancestro común de los componentes que lo usan y pasarles el valor y las acciones mediante props.',
  'que-solucion-es-implementarias-para-evitar-problemas-de-rendimiento-al-trabajar-con-listas-de-miles-millones-de-datos':
    'La virtualización limita el número de filas montadas a las que necesita la vista. Revisa otras formas de reducir el trabajo al actualizar listas grandes.',
  'que-son-las-forward-refs':
    'forwardRef permite pasar una referencia a través de un componente hasta un nodo interno. Descubre cómo se usa para controlar el foco desde el padre.',
  'que-son-las-fragment-refs-y-que-problemas-resuelven':
    'Una ref de Fragment permite operar sobre varios nodos hermanos como grupo. Conoce los usos de FragmentInstance sin añadir un contenedor al marcado.',
  'que-son-las-refs-en-react':
    'Las refs conservan valores entre renders y permiten acceder a nodos del DOM. Aprende cuándo cambiar current y qué diferencia hay con actualizar el estado.',
  'que-son-las-render-props':
    'Una render prop es una función que decide qué interfaz mostrar con los datos que recibe. Descubre cómo compartir comportamiento entre componentes.',
  'que-son-las-server-actions-y-como-se-usan-con-formularios-en-react':
    'Una Server Action puede procesar los datos enviados desde un formulario de React. Repasa cómo conectar la acción y mostrar el resultado en la interfaz.',
  'que-son-los-componentes-stateless':
    'Un componente sin estado propio calcula su vista a partir de las props. Descubre cómo delegar los cambios al padre mediante funciones recibidas como datos.',
  'que-son-los-error-boundaries-en-react':
    'Un Error Boundary muestra una vista alternativa si un componente hijo falla durante el render. Revisa qué errores captura y dónde colocarlo en el árbol.',
  'que-son-los-fragments-en-react':
    'Agrupa elementos hermanos en React sin añadir un nodo extra al DOM. Compara la sintaxis abreviada con Fragment cuando necesitas asignar una key.',
  'que-son-los-high-order-components-hoc':
    'Un componente de orden superior recibe otro componente y devuelve una versión nueva. Descubre cómo se reutiliza lógica sin cambiar el componente original.',
  'que-son-los-portales-en-react':
    'createPortal permite montar contenido en otro nodo DOM manteniendo su lugar en el árbol de React. Revisa su uso en diálogos y la propagación de eventos.',
  'que-son-mejores-los-componentes-de-clase-o-los-componentes-funcionales':
    'Compara cómo los componentes de clase y de función reciben props, guardan estado y ejecutan efectos mediante métodos del ciclo de vida o hooks.',
  'que-son-trusted-types-y-como-los-soporta-react-19-3':
    'Trusted Types permite controlar qué valores acepta el navegador en operaciones que insertan HTML. Revisa cómo se relacionan React y la CSP del sitio.',
  'react-hook-use-xxx-is-called-conditionally-react-hooks-must-be-called-in-the-exact-same-order-in-every-component-render':
    'Los hooks necesitan conservar el orden entre renders. Mueve la condición al interior del efecto o extrae un componente que se monte por separado.',
  'se-puede-inicializar-un-estado-con-el-valor-de-una-prop-que-pasa-si-lo-haces-y-que-hay-que-tener-en-cuenta':
    'Una prop puede proporcionar el valor inicial de useState. Comprueba qué ocurre si el padre cambia después esa prop y cuándo evitar duplicar el dato.',
  'solo-se-pueden-cargar-componentes-de-forma-dinamica-si-se-exportan-por-defecto':
    'React.lazy espera un módulo con una exportación por defecto. Adapta el resultado de import() para cargar bajo demanda un componente con nombre.',
  'too-many-re-renders-react-limits-the-number-of-renders-to-prevent-an-infinite-loop':
    'Un setter llamado durante cada render puede provocar un bucle. Revisa si estás ejecutando el manejador al crear el JSX en vez de pasar una función.',
  'que-diferencia-hay-entre-render-y-commit-en-react':
    'React calcula una vista durante el render y aplica los cambios al DOM en el commit. Descubre por qué ejecutar un componente puede dejar el DOM intacto.',
  'como-reiniciar-el-estado-de-un-componente-con-key':
    'Al cambiar de conversación puedes reiniciar el borrador con una key estable. Aprende qué estado se pierde y dónde colocar la clave del componente.',
  'como-gestionar-el-titulo-y-los-metadatos-en-react-19':
    'React 19 coloca title y meta en la cabecera del documento. Aprende a generar un título por producto y evitar etiquetas duplicadas al cambiar de vista.',
  'que-novedades-trae-react-19-3':
    'Repasa ViewTransition, refs de Fragment, browser y los cambios de React 19.3 en hidratación y Server Components con casos de uso para entrevistas.',
  'cuando-conviene-usar-activity-en-react':
    'Activity oculta una vista y conserva su estado mientras limpia los efectos. Compara este comportamiento con desmontar una pestaña o esconderla con CSS.',
  'para-que-sirve-use-effect-event':
    'Lee el tema actual al recibir un mensaje sin reconectar el chat. Descubre qué lógica extraer con useEffectEvent y qué dependencias debes conservar.',
  'como-limpiar-una-ref-de-callback-en-react-19':
    'Una ref de callback puede devolver una limpieza para liberar un observador al retirar el nodo. Evita retornos accidentales y reconexiones en cada render.',
  'como-animar-un-elemento-compartido-con-view-transition':
    'Conecta una miniatura y una imagen de detalle en React 19.3. Descubre cuándo compartir name y por qué key tiene una función diferente.',
  'como-enfocar-varios-campos-con-una-ref-de-fragment':
    'Enfoca el primer o el último campo disponible en un grupo de controles con FragmentInstance sin alterar la estructura del formulario.',
  'que-diferencia-hay-entre-ssr-y-react-server-components':
    'SSR genera HTML para mostrar la página y los Server Components reducen el código enviado al navegador. Sigue el recorrido de una ficha de producto.',
  'como-funcionan-cache-y-cache-signal-en-el-servidor':
    'Comparte una consulta entre Server Components y cancela el trabajo pendiente cuando termina el render con la señal de React.',
  'como-funciona-el-prerenderizado-parcial-en-react':
    'Aprende a preparar la parte común del HTML con prerender y completar las secciones pendientes con resume cuando llega cada petición.',
  'como-investigar-un-render-lento-con-react-performance-tracks':
    'Relaciona una interacción lenta con las tareas de React y el trabajo del navegador. Identifica cuándo medir un componente y cuándo investigar el layout.',
  'como-precargar-recursos-con-preload-y-preinit':
    'Distingue descargar un recurso con preload de preparar una hoja de estilos o ejecutar un script con preinit. Evita competir con la imagen principal.',
  'como-solucionar-un-error-de-hidratacion-en-react':
    'Detecta diferencias entre el HTML del servidor y el primer render del cliente. Corrige fechas, datos variables y accesos prematuros al navegador.',
  'por-que-un-input-cambia-de-no-controlado-a-controlado':
    'Evita que value pase de undefined a texto al cargar datos. Aprende cuándo usar una cadena vacía, checked o defaultValue en formularios de React.',
  'por-que-un-efecto-se-ejecuta-en-bucle':
    'Detecta actualizaciones de estado que cambian las dependencias de useEffect. Evita reconexiones al crear objetos y funciones durante el render.',
}
