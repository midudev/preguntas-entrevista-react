export const examples: Record<
  string,
  {
    title: string
    description: string
    code: string
    warning: string
    links: string[]
  }
> = {
  'que-hace-el-hook-use-effect': {
    title: 'useEffect en React: qué hace y cuándo usarlo',
    description:
      'Sincroniza un componente con un sistema externo. Aprende a elegir dependencias y a limpiar un temporizador cuando el componente se desmonta.',
    code: "import { useState, useEffect } from 'react'\nexport default function Reloj() {\n  const [hora, setHora] = useState(null)\n  useEffect(() => {\n    const id = setInterval(() => setHora(new Date().toLocaleTimeString()), 1000)\n    return () => clearInterval(id)\n  }, [])\n  return <time>{hora}</time>\n}",
    warning:
      'Si creas un intervalo durante el render se acumularán temporizadores. Devuelve una función de limpieza y comprueba que al desmontar el reloj dejan de llegar actualizaciones.',
    links: ['que-son-los-hooks', 'que-hace-el-hook-use-state'],
  },
  'que-son-los-hooks': {
    title: 'Hooks de React: qué son y lista con ejemplos',
    description:
      'useState guarda el estado, useEffect sincroniza recursos y useRef conserva referencias. Descubre cómo combinar hooks y dónde puedes llamarlos.',
    code: "import { useState, useRef } from 'react'\nexport default function Buscador() {\n  const campo = useRef(null)\n  const [texto, cambiar] = useState('')\n  return <>\n    <input ref={campo} value={texto} onChange={e => cambiar(e.target.value)} />\n    <button onClick={() => { cambiar(''); campo.current.focus() }}>Limpiar</button>\n  </>\n}",
    warning:
      'Llama a useState y useRef antes de cualquier retorno condicional. Si cambias su orden entre renders, React pierde la correspondencia con el estado guardado.',
    links: ['que-hace-el-hook-use-effect', 'como-funciona-el-hook-use-ref'],
  },
  'que-es-el-server-side-rendering-y-que-ventajas-tiene': {
    title: 'Server Side Rendering (SSR): qué es y ventajas',
    description:
      'El servidor envía HTML con contenido antes de cargar el JavaScript. Revisa cómo funciona la hidratación y cuándo compensa renderizar en el servidor.',
    code: 'import { renderToString } from \'react-dom/server\'\nfunction Portada({ titulo }) {\n  return <h1>{titulo}</h1>\n}\nconst html = renderToString(<Portada titulo="Noticias" />)\nconsole.log(html)',
    warning:
      'Este ejemplo genera HTML en el servidor. Para hacerlo interactivo, usa hydrateRoot en el cliente con el mismo árbol y los mismos datos iniciales. Evita leer window durante el render del servidor.',
    links: ['que-es-jsx', 'que-es-react'],
  },
  'para-que-sirve-el-hook-use-memo': {
    title: 'useMemo en React: cuándo merece la pena usarlo',
    description:
      'Reutiliza el resultado de un cálculo costoso mientras sus dependencias sigan iguales. Comprueba qué ocurre al filtrar una lista por precio.',
    code: "import { useMemo } from 'react'\nexport default function Ofertas({ productos, limite }) {\n  const visibles = useMemo(\n    () => productos.filter(p => p.precio < limite), [productos, limite]\n  )\n  return <ul>{visibles.map(p => <li key={p.id}>{p.nombre}</li>)}</ul>\n}",
    warning:
      'Si el padre crea un array nuevo en cada render, la referencia cambia y se repite el cálculo. Mide cuánto tarda el filtrado antes de mantener esta optimización.',
    links: ['que-son-los-hooks', 'que-son-las-props-en-react'],
  },
  'que-son-las-props-en-react': {
    title: 'Props en React: qué son y cómo pasar datos',
    description:
      'Pasa valores y funciones de un componente padre a sus hijos. Usa una prop de texto y otra de evento para crear un botón reutilizable en React.',
    code: 'function Boton({ texto, alPulsar }) {\n  return <button onClick={alPulsar}>{texto}</button>\n}\nexport default function App() {\n  return <Boton texto="Guardar" alPulsar={() => console.log(\'Guardado\')} />\n}',
    warning:
      'No invoques alPulsar al asignarlo a onClick. Con los paréntesis ejecutarías la acción durante el render. Pasa la función y deja que el botón la llame al recibir el clic.',
    links: [
      'que-hace-el-hook-use-state',
      'que-es-el-contexto-en-react-como-puedo-crearlo-y-consumirlo',
    ],
  },
  'que-hace-el-hook-use-state': {
    title: 'useState en React: cómo actualizar el estado',
    description:
      'Declara una variable de estado, muestra su valor y actualízala con una función. Entiende por qué dos incrementos seguidos pueden contar solo uno.',
    code: "import { useState } from 'react'\nexport default function Contador() {\n  const [n, setN] = useState(0)\n  return <button onClick={() => {\n    setN(anterior => anterior + 1)\n    setN(anterior => anterior + 1)\n  }}>{n}</button>\n}",
    warning:
      'Si escribes dos veces setN(n + 1), ambas llamadas leen la misma instantánea. Con una función, el segundo incremento recibe el resultado del primero.',
    links: ['que-son-las-props-en-react', 'que-son-los-hooks'],
  },
  'como-funciona-el-hook-use-ref': {
    title: 'useRef en React: referencias al DOM y valores persistentes',
    description:
      'Conserva una referencia entre renders y úsala para enfocar un campo. Aprende cuándo actualizar current y cuándo necesitas estado para cambiar la interfaz.',
    code: "import { useRef } from 'react'\nexport default function Formulario() {\n  const input = useRef(null)\n  return <>\n    <input ref={input} />\n    <button onClick={() => input.current?.focus()}>Escribir</button>\n  </>\n}",
    warning:
      'El nodo aún no existe durante el primer render. Lee la referencia desde el manejador del clic. Si el valor debe aparecer en pantalla al cambiar, usa estado.',
    links: ['que-hace-el-hook-use-state', 'que-hace-el-hook-use-effect'],
  },
  'que-es-el-contexto-en-react-como-puedo-crearlo-y-consumirlo': {
    title: 'Context en React: crear y consumir un contexto',
    description:
      'Comparte el idioma entre componentes con createContext y useContext. Comprueba qué valor recibe un consumidor si no encuentra un proveedor.',
    code: "import { createContext, useContext } from 'react'\nconst Idioma = createContext('es')\nfunction Saludo() {\n  return <p>{useContext(Idioma) === 'es' ? 'Hola' : 'Hello'}</p>\n}\nexport default function App() {\n  return <Idioma.Provider value=\"en\"><Saludo /></Idioma.Provider>\n}",
    warning:
      'Si Saludo queda fuera del proveedor, leerá el valor por defecto y mostrará Hola. Coloca el proveedor por encima de todos los consumidores que deban compartir el idioma.',
    links: ['que-son-las-props-en-react', 'que-son-los-hooks'],
  },
  'que-es-jsx': {
    title: 'JSX en React: sintaxis y ejemplos con JavaScript',
    description:
      'Escribe la interfaz con JSX e inserta expresiones entre llaves. Aprende a renderizar una lista con map y a elegir una clave para cada elemento.',
    code: "export default function Lista() {\n  const frutas = [{ id: 1, nombre: 'Pera' }, { id: 2, nombre: 'Kiwi' }]\n  return <ul>{frutas.map(f => <li key={f.id}>{f.nombre}</li>)}</ul>\n}",
    warning:
      'Si usas llaves para abrir el cuerpo de la función de map, añade return. Sin él obtendrás un array de valores undefined y la lista aparecerá vacía.',
    links: ['que-son-las-props-en-react', 'que-es-react'],
  },
  'que-es-react': {
    title: 'Qué es React y cómo funciona un componente',
    description:
      'React permite construir interfaces con componentes reutilizables. Sigue un ejemplo con dos botones para entender la relación entre estado y renderizado.',
    code: "import { useState } from 'react'\nfunction Voto() {\n  const [total, votar] = useState(0)\n  return <button onClick={() => votar(total + 1)}>{total}</button>\n}\nexport default function Encuesta() {\n  return <><Voto /><Voto /></>\n}",
    warning:
      'Cada instancia de Voto tiene su propio contador. Si los dos botones deben mostrar el mismo total, mueve el estado al componente Encuesta y pasa el valor y la acción mediante props.',
    links: ['que-es-jsx', 'que-hace-el-hook-use-state'],
  },
}
