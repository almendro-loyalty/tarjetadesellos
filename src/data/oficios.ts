// Datos de las 6 plantillas por oficio. El generador y las páginas /plantillas/<slug>/ leen de aquí.
export interface Oficio {
  slug: string;        // ruta de la plantilla
  key: string;         // clave corta que usa el generador (?oficio=)
  boton: string;       // texto del botón en el generador
  nombre: string;      // nombre del oficio en frase («una cafetería»)
  titulo: string;      // para títulos («cafetería»)
  ejemploNegocio: string;
  premio: string;
  sellos: 6 | 8 | 10 | 12;
  color: string;
  intro: string[];
  porQueSellos: string[];
  premios: string[];
  cuando: string[];
  errores: string[];
  vecinos: [string, string];
}

export const COLORES = [
  { hex: '#ff48b0', nombre: 'Rosa' },
  { hex: '#0b4f8a', nombre: 'Azul' },
  { hex: '#1c1c1c', nombre: 'Tinta' },
  { hex: '#e4572e', nombre: 'Terracota' },
  { hex: '#2a7f62', nombre: 'Verde' },
  { hex: '#ffe800', nombre: 'Amarillo' },
];

export const OFICIOS: Oficio[] = [
  {
    slug: 'cafeteria', key: 'cafe', boton: 'Café', nombre: 'una cafetería', titulo: 'cafetería',
    ejemploNegocio: 'Café Tostado', premio: '1 café gratis', sellos: 10, color: '#ff48b0',
    intro: [
      'La tarjeta de sellos nació para las cafeterías. El cliente que pasa por su café cada mañana ya tiene la costumbre; la tarjeta solo le da una razón para que esa costumbre sea contigo y no con el local de la esquina.',
      'Abajo tienes un diseño de ejemplo listo para abrir en el generador, cuántos sellos te conviene poner, qué premio dar y cómo sellar en la barra sin frenar la fila.',
    ],
    porQueSellos: [
      'En una cafetería el ticket es bajo y la visita es frecuente: hay clientes que vienen todos los días hábiles y otros que vienen dos o tres veces por semana. Con 10 sellos, el cliente diario completa la tarjeta en unas dos semanas y el de tres veces por semana en algo más de tres. Es un plazo corto: lo ve cerca desde el primer sello y no la abandona en la cartera.',
      'Con 6 sellos el premio llega tan rápido que regalas demasiado. Con 12 el plazo se estira y el cliente que viene una vez por semana tardaría tres meses: para entonces ya perdió la tarjeta. Por eso 10 es el punto de partida que recomendamos para café.',
      'Regla práctica: el premio vale una bebida y el cliente pagó diez. Le devuelves cerca de una décima parte de lo que gastó, y la mayoría de esa bebida es margen tuyo, no costo.',
    ],
    premios: [
      'Una bebida de la carta del tamaño que el cliente suele pedir (más fácil de explicar en la barra).',
      'Un café del día más un pan o galleta, si quieres que prueben tu panadería.',
      'Una bolsa pequeña de tu café en grano, si vendes café para llevar a casa; así el premio también vende.',
      'Subir de tamaño gratis durante una semana, si prefieres un premio que no salga del inventario de un golpe.',
    ],
    cuando: [
      'Sella al cobrar, no al entregar la bebida: en la caja ya tienes la tarjeta del cliente en la mano y la fila no se detiene.',
      'Un sello por visita, no por bebida. Si alguien paga cuatro cafés de la oficina, sigue siendo una visita; así evitas que la tarjeta se llene en un día.',
      'Usa un sello de goma con tu logo o una forma propia (un grano, una taza). Un sello genérico de papelería se copia fácil.',
      'Ten tarjetas nuevas junto a la caja y ofrécela tú: «¿te doy tu tarjeta de sellos? A los 10 te invitamos un café».',
    ],
    errores: [
      'Poner el premio en letra chica. El premio es lo único que el cliente lee; que se vea en el frente.',
      'Cambiar las reglas a medias. Si subes el número de sellos, respeta las tarjetas que ya están en la calle.',
      'Imprimir en papel delgado: una tarjeta de café vive en la billetera y se dobla en una semana.',
    ],
    vecinos: ['panaderia', 'restaurante'],
  },
  {
    slug: 'barberia', key: 'barberia', boton: 'Barbería', nombre: 'una barbería', titulo: 'barbería',
    ejemploNegocio: 'Barbería El Filo', premio: '1 corte gratis', sellos: 6, color: '#0b4f8a',
    intro: [
      'En una barbería el cliente que vuelve es el negocio. Quien encuentra un barbero que le entiende el corte suele quedarse, y una tarjeta de sellos ayuda a que esa vuelta sea siempre a tu silla.',
      'Aquí tienes un diseño de ejemplo para barbería, cuántos sellos conviene, qué premios funcionan y cómo manejar la tarjeta entre varios barberos.',
    ],
    porQueSellos: [
      'El corte de cabello no es diario. Muchos clientes vuelven cada tres o cuatro semanas, otros cada dos si se arreglan la barba. Con 6 sellos, el cliente que viene una vez al mes completa la tarjeta en medio año; con 10 tardaría casi un año y la tarjeta deja de motivar.',
      'Por eso en barbería recomendamos 6 sellos. Es el mínimo del generador y aquí tiene sentido: el ticket es más alto que el de un café y cada visita vale más para ti.',
      'Si en tu barbería hay mucho cliente de cada semana (perfilado, barba), puedes subir a 8. Pruébalo con un lote pequeño de tarjetas antes de imprimir cientos.',
    ],
    premios: [
      'Un corte gratis: es el más claro y el que el cliente entiende sin preguntar.',
      'Un servicio de barba o un perfilado gratis, si quieres que el cliente pruebe un servicio que todavía no usa.',
      'Un producto para el cabello o la barba de los que vendes en el local.',
      'Un corte para un acompañante (hijo, amigo): el premio te trae un cliente nuevo.',
    ],
    cuando: [
      'Sella al cobrar, con el sello guardado en la caja y no en cada puesto: así sabes cuántos sellos se dan.',
      'Si trabajan varios barberos, la tarjeta es del local, no del barbero. Que todos la acepten igual evita discusiones.',
      'Pide que el cliente escriba su nombre en el reverso. Si se pierde en el local, sabes de quién es.',
      'Recuérdale el siguiente premio al despedirlo: «te faltan dos para el corte gratis».',
    ],
    errores: [
      'Dar un sello por cualquier servicio, aunque sea un retoque de cinco minutos. Define qué cuenta como visita.',
      'Premiar con un descuento difícil de calcular («15 % en tu próximo servicio»). Un servicio gratis se entiende mejor.',
      'Que el sello de goma sea igual al de la papelería de enfrente. Usa uno propio.',
    ],
    vecinos: ['unas', 'lavado-de-autos'],
  },
  {
    slug: 'unas', key: 'unas', boton: 'Uñas', nombre: 'un salón de uñas', titulo: 'salón de uñas',
    ejemploNegocio: 'Uñas Coral', premio: '1 manicure gratis', sellos: 6, color: '#e4572e',
    intro: [
      'En un salón de uñas la clienta vuelve por mantenimiento: el esmalte se gasta, el acrílico crece y la cita se repite. Una tarjeta de sellos convierte esa cita que de todos modos va a pasar en una cita contigo.',
      'Abajo tienes el diseño de ejemplo, cuántos sellos usar, qué premios funcionan en un salón y cómo sellar cuando cada servicio tiene un precio distinto.',
    ],
    porQueSellos: [
      'La frecuencia en uñas depende del servicio: hay quien viene cada dos semanas por un esmaltado y quien viene cada tres o cuatro por relleno de acrílico o gel. Con 6 sellos, la clienta de cada tres semanas completa la tarjeta en unos cuatro meses.',
      'Más de 8 sellos estira demasiado el plazo para el ticket de un salón. Recomendamos 6 si casi todo es manicure o relleno, y 8 si tienes muchas clientas de cada semana.',
      'Como los servicios tienen precios distintos, decide desde el principio qué servicio cuenta como visita. Lo más simple: cualquier servicio desde un monto mínimo que tú fijas.',
    ],
    premios: [
      'Una manicure básica gratis, que es el servicio que casi todas conocen.',
      'Un decorado o diseño gratis en la siguiente cita, si quieres que prueben tu trabajo de arte.',
      'Un tratamiento de manos o pedicure básico, para que conozcan otro servicio del salón.',
      'Un esmalte o aceite de cutícula de los que vendes, si tienes productos a la venta.',
    ],
    cuando: [
      'Sella al cobrar y anota en tu agenda que ya va por cierto sello; así puedes recordárselo cuando agende.',
      'Si tu salón trabaja por cita, ofrece la tarjeta al confirmar la primera cita, no solo en caja.',
      'Define si el premio se puede cambiar por otro servicio de igual valor. Escríbelo en el reverso para no negociar cada vez.',
      'Un sello con forma propia (una gota, una flor) hace la tarjeta más difícil de copiar.',
    ],
    errores: [
      'Que el premio dependa de la manicurista. La tarjeta es del salón y vale con cualquiera.',
      'No poner fecha de vencimiento si tu salón cambia precios seguido. Si la pones, que sea larga y visible.',
      'Diseñar la tarjeta con tanto adorno que el premio no se lee.',
    ],
    vecinos: ['barberia', 'cafeteria'],
  },
  {
    slug: 'panaderia', key: 'panaderia', boton: 'Panadería', nombre: 'una panadería', titulo: 'panadería',
    ejemploNegocio: 'Panadería La Espiga', premio: '1 pan dulce gratis', sellos: 10, color: '#2a7f62',
    intro: [
      'La panadería es de las visitas más frecuentes que hay: pan para el desayuno, para la tarde, para el fin de semana. Una tarjeta de sellos te ayuda a que esa compra frecuente se quede en tu mostrador.',
      'Aquí tienes un diseño de ejemplo para panadería, el número de sellos que conviene, premios que no te descuadran el inventario y cómo sellar cuando la compra es chica.',
    ],
    porQueSellos: [
      'En panadería el ticket es bajo y la frecuencia alta, como en el café. Con 10 sellos, el cliente que viene a diario la completa en menos de dos semanas y el que viene el fin de semana en poco más de dos meses.',
      'Si casi todas tus ventas son de piezas sueltas de muy bajo precio, pon una compra mínima para el sello («un sello por compra desde…»). Si no, la tarjeta se llena con compras que casi no dejan margen.',
      'Con 12 sellos solo si tu clientela es casi toda diaria. Para la mayoría, 10 es el número que recomendamos.',
    ],
    premios: [
      'Una pieza de pan dulce a elegir: fácil de entregar y sale del inventario del día.',
      'Una bolsa de pan del día, si tu fuerte es el pan salado.',
      'Una porción de pastel o una galleta grande, para que prueben otra línea.',
      'Un café o una bebida caliente si también vendes, para subir el ticket de la siguiente visita.',
    ],
    cuando: [
      'Sella al cobrar y ten el sello pegado a la caja: en hora pico no hay tiempo de buscarlo.',
      'Si hay más de una persona atendiendo, que solo quien cobra pueda sellar.',
      'Deja tarjetas nuevas a la vista en el mostrador, junto al pan, con un letrero pequeño del premio.',
      'Entrega el premio en el momento en que la tarjeta se llena, no «la próxima vez»: es cuando el cliente está más contento.',
    ],
    errores: [
      'Regalar la pieza más cara como premio. Elige un premio que el cliente quiera y que a ti no te cueste más que una venta normal.',
      'Imprimir la tarjeta en papel que se mancha con grasa. Mejor papel grueso y con acabado mate.',
      'No explicar si la compra mínima aplica. Escríbelo en el reverso.',
    ],
    vecinos: ['cafeteria', 'restaurante'],
  },
  {
    slug: 'lavado-de-autos', key: 'lavado', boton: 'Lavado', nombre: 'un lavado de autos', titulo: 'lavado de autos',
    ejemploNegocio: 'Lavado Brillo', premio: '1 lavado gratis', sellos: 8, color: '#0b4f8a',
    intro: [
      'El lavado de autos tiene un cliente que vuelve sí o sí: el carro se ensucia con la lluvia, el polvo y el uso diario. Que vuelva a tu lavado y no al de la otra avenida depende de detalles, y una tarjeta de sellos es uno de los más simples.',
      'Abajo ves un diseño de ejemplo, cuántos sellos recomendamos para un lavado, premios que funcionan y cómo evitar que la tarjeta se pierda dentro del carro.',
    ],
    porQueSellos: [
      'Muchos clientes lavan cada semana o cada dos semanas, y la frecuencia sube en temporada de lluvia. Con 8 sellos, quien lava cada semana completa la tarjeta en dos meses y quien lava cada quince días en cuatro.',
      'Con 6 regalas demasiado seguido para un ticket que ya es medio; con 10 o 12 el cliente de cada quince días tardaría casi medio año.',
      'Si ofreces paquetes (exterior, completo, encerado), decide si cualquier lavado da un sello o solo el completo. Lo más simple es un sello por lavado desde el paquete básico.',
    ],
    premios: [
      'Un lavado básico gratis: es lo que el cliente espera y lo entiende al instante.',
      'Subir de paquete gratis (de exterior a completo), si quieres que pruebe tu servicio más caro.',
      'Un aromatizante o un lavado de motor, como premio que suma sin regalar un servicio entero.',
      'Un lavado de interiores, si es un servicio que quieres empujar.',
    ],
    cuando: [
      'Sella al cobrar, no al recibir el carro: el cliente ya está fuera del auto y con la billetera en la mano.',
      'Dale la tarjeta en tamaño billetera: la que se queda en la guantera se pierde y se moja.',
      'Ten un registro simple de premios entregados (una libreta basta) para saber cuántos lavados regalas al mes.',
      'Si atiende más de un turno, que todos tengan el mismo sello y la misma regla.',
    ],
    errores: [
      'Dar sellos extra en días flojos «para que vuelvan». Rompes la regla y el cliente lo nota.',
      'No decir qué lavado es el premio. «Un lavado gratis» sin decir cuál genera discusiones en la caja.',
      'Papel que no aguanta humedad. Elige papel grueso o con laminado mate.',
    ],
    vecinos: ['barberia', 'restaurante'],
  },
  {
    slug: 'restaurante', key: 'restaurante', boton: 'Restaurante', nombre: 'un restaurante', titulo: 'restaurante',
    ejemploNegocio: 'Fonda Doña Rosa', premio: '1 postre gratis', sellos: 8, color: '#e4572e',
    intro: [
      'En un restaurante, la tarjeta de sellos funciona mejor con el cliente de todos los días: el que almuerza cerca del trabajo, el que pide la comida corrida o el menú del día. Para ese cliente, una razón más para elegirte es suficiente.',
      'Aquí tienes el diseño de ejemplo para restaurante, el número de sellos que conviene, premios que no se comen tu margen y cómo sellar cuando vienen en grupo.',
    ],
    porQueSellos: [
      'El cliente de almuerzo puede venir varias veces por semana; el de cena o fin de semana, una vez cada semana o dos. Con 8 sellos, el de almuerzo completa la tarjeta en unas tres semanas y el de fin de semana en dos meses.',
      'Si tu restaurante es de visita ocasional (celebraciones, cenas), una tarjeta de sellos tarda demasiado en llenarse. Ahí conviene 6 sellos con un premio pequeño.',
      'Si tu cliente es de todos los días (menú del día, comida corrida), puedes subir a 10 con un premio más grande, como un almuerzo completo.',
    ],
    premios: [
      'Un postre o una bebida gratis: cuesta poco y se siente como regalo.',
      'Un almuerzo del menú del día gratis, si tu cliente es de todos los días.',
      'Una entrada para compartir, que además hace que vuelva acompañado.',
      'Un platillo de la casa que quieres dar a conocer.',
    ],
    cuando: [
      'Sella al cobrar. Si vienen en grupo, decide si es un sello por persona o por mesa y escríbelo en el reverso.',
      'Si cobra el mesero, que el sello viaje con la cuenta en la charola; así no se olvida.',
      'Ofrece la tarjeta con la primera cuenta, no a mitad de la comida.',
      'Si haces pedidos para llevar, decide si también suman sello. Si sí, mete la tarjeta en la bolsa.',
    ],
    errores: [
      'Un premio tan grande que la tarjeta se vuelve un descuento caro. Empieza chico y sube si funciona.',
      'Sellos por mesa sin decirlo: el cliente que pagó la cuenta de cuatro espera cuatro sellos.',
      'Tarjetas sin espacio para el nombre: en un restaurante con clientela fija es útil saber de quién es.',
    ],
    vecinos: ['cafeteria', 'panaderia'],
  },
];

export const bySlug = (s: string) => OFICIOS.find((o) => o.slug === s)!;
