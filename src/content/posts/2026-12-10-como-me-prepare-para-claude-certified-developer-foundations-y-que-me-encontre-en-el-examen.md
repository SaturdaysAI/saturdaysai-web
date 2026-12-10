---
title: >-
  Cómo me preparé para Claude Certified Developer – Foundations y qué me
  encontré en el examen
description: >-
  La víspera del examen de **Claude Certified Developer – Foundations**, acabé
  buscando vídeos de gente que ya lo había hecho. Llevaba un mes estudiando y
  sabía explicar qué era MCP o para qué servía un hook. Me quedaba una duda. Si
  me daban un problema concreto y varias soluciones que sonaban bien, ¿sabría
  cuál elegir? De esa pregunta parte el artículo, donde cuento qué probé durante
  la preparación, qué me sorprendió del examen y qué haría si volviera a
  empezarlo.
author: Marc Pérez Reguero
pubDate: 2026-12-10
updatedDate: 2026-12-10
draft: true
legacyPath: /2026/12/10/ccdv-f-review
category: Build with AI
kind: article
language: es
tags:
  - Claude Code
  - Agentes de IA
  - MCP
  - Tools
  - Hooks
  - Skills
  - Anthropic
image: /media/ccdvf-portrait.png
imageAlt: >-
  Un escritorio de madera iluminado por una lámpara naranja. En el centro, un
  monitor muestra una sesión de Claude Code con una consulta a GitHub mediante
  MCP, 24 pruebas superadas y tres agentes trabajando en segundo plano. Junto al
  teclado hay un cuaderno de estudio para la certificación CCDV-F, cuatro
  tarjetas ilustradas con los conceptos «MCP», «Tool», «Hooks» y «Skills», y una
  taza naranja. Al fondo se ven una planta y varios servidores.
---
# **Cómo me preparé para Claude Certified Developer – Foundations y qué me encontré en el examen**

![](/media/CCDV-F%20Review/ccdvf-portrait.png)

**El día antes del examen busqué vídeos de personas que ya lo habían hecho. Quería saber qué tipo de preguntas salían, porque aunque había estudiado los materiales del curso, aún no tenía claro qué repasar. En varios vídeos decían lo mismo. Te plantean una situación, te dan varias opciones y tienes que elegir qué harías.**

**Eso me ayudó a centrar el último repaso. Sabía explicar qué es MCP o para qué sirve un hook, pero la pregunta que faltaba era otra. Si tengo un problema específico, ¿cómo sé cuál de esas herramientas me va a servir?**

#   
**¿Quién puede obtener la certificación?**

**Claude Certified Developer – Foundations (CCDV-F) es la certificación de Anthropic para desarrolladores que quieren integrar Claude en aplicaciones, crear agentes o montar flujos de trabajo. Si ya sabes programar y quieres ver qué pasa entre probar un prompt en un chat y ponerlo en una aplicación, el curso te ofrece varias pruebas prácticas. [Guía oficial del examen de Anthropic.](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf)**

**Tuve un mes para prepararme. Revisé el temario y calculé cuánto tiempo necesitaría. La plataforma estima que cada módulo comporta una hora de media. Eso parecía fácil de organizar. Pero al hacer los ejercicios de los primeros cursos, vi que esa hora dependía mucho de cuánto quisieras probar. Los módulos de implementación, que al principio pensaba que serían los más difíciles, resultaron más sencillos.**

#   
**Los diez módulos, uno a uno**

## **Core Courses**

![](/media/CCDV-F%20Review/Cuatro%20decisiones%20para%20trabajar%20con%20Claude.png)

**Los cuatro Core Courses muestran cómo el modelo usa el contexto para generar una respuesta, qué tareas conviene delegarle al modelo y cuáles revisar, cómo preparar el entorno antes de escribir el prompt y qué modelo elegir según la tarea.**

### **AI Capabilities and Limitations**

**Al principio pensé que solo iba a repasar cosas que ya conocía. En parte fue así. Hablan de cómo afectan los datos de entrenamiento, de las alucinaciones y de cómo estos modelos tienden a darte la razón con demasiada facilidad. Lo que me gustó fue ver todas esas ideas juntas. Cuando algo falla, es fácil pensar “Claude se ha equivocado”.**

### **AI Fluency for Builders**

**Este módulo me hizo pensar en qué tareas de un trabajo conviene delegar. Si quieres clasificar mensajes de clientes, preguntas como “¿Dónde está mi pedido?” se pueden mandar a envíos sin problemas. Pero si alguien escribe “Me habéis cobrado dos veces y además el pedido sigue sin llegar”, es más complicado. Puedes poner dos etiquetas, decidir cuál pesa más o pedir que alguien revise esos mensajes. Al escribir las instrucciones tienes que elegir una opción. Si solo le pides a Claude que “clasifique bien” los mensajes, esa decisión queda sin resolver.**

### **Claude Platform and Model Foundations**

**Aquí se muestran diferentes maneras de usar Claude, cómo juntar los materiales necesarios en proyectos y qué pasa cuando la conversación se hace larga. La ventana de contexto es la cantidad de información que el modelo puede considerar en cada petición. Esto me ayudó a ver por qué una instrucción que escribí al principio puede perderse en una sesión larga. Si la instrucción sigue siendo útil, puedo volver a ponerla junto con los datos que necesito para esa parte del trabajo. Arrastrar toda la conversación no asegura que el modelo encuentre lo que busco.**

### **Choosing the right Claude model**

**En este apartado se sugiere empezar con Sonnet y cambiar la elección según la tarea. Lo entendí mejor al pensar en clasificar muchos textos cortos. Puedes probar un modelo más sencillo con algunos ejemplos fáciles y otros que incluso a ti te resulten dudosos. Da las mismas instrucciones a ambos modelos y observa cuánto tardan, cuánto cuesta cada prueba y en qué fallan. Si las diferencias solo aparecen en casos que igual vas a revisar, ya tienes una base para decidir si te conviene pagar más por cada consulta.**

## **Role Courses**

![](/media/CCDV-F%20Review/De%20la%20API%20a%20los%20subagentes.png)

**Desde la primera llamada a la API hasta el trabajo en paralelo con subagentes. Los seis Role Courses muestran cómo usar Claude Code en un repositorio, automatizar comprobaciones con hooks, conectar herramientas y datos con MCP y compartir con el equipo los procedimientos que conviene repetir.**

### **Claude Platform 101**

**Aquí comienza la parte de integración. Ves cómo tu aplicación envía una petición y qué pasa cuando Claude solicita usar una herramienta. Si alguien pregunta por su pedido, Claude puede pedir que se consulte el número. La aplicación busca la información y le devuelve el resultado. Después, el modelo puede responder o pedir otro dato. Al ver cada paso, es más fácil saber dónde buscar si la respuesta no es la correcta. Puede que el número estuviera bien, pero la consulta falló. O la aplicación entregó el dato correcto, pero Claude lo entendió mal.**

**Para ver ese intercambio en detalle, revisa los [ejemplos de cómo se usan las herramientas con la API de Claude](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview).**

### **Claude Code 101**

**Este módulo comienza con la instalación de Claude Code y su uso en un proyecto. Puedes probar a añadir un archivo [CLAUDE.md](http://CLAUDE.md) con las instrucciones del repositorio. Por ejemplo, si las pruebas del proyecto se lanzan con un comando específico, puedes escribirlo ahí. También verás las skills, los subagentes, los servidores MCP y los hooks. Al principio es difícil recordar para qué sirve cada cosa. Verlos en un proyecto me ayudó a entender qué problema intenta resolver cada uno.**

### **Claude Code in action**

**Aquí aprendí sobre los hooks, que fue de lo más útil que obtuve del curso. Puedes hacer que algo ocurra cuando pasa un evento específico. Por ejemplo, si quieres que un formateador se ejecute al editar un archivo, puedes configurarlo para que funcione en ese momento. También explican el modo headless, que deja ejecutar Claude Code desde un script sin tener una sesión interactiva abierta. Me pareció práctico para automatizar tareas pequeñas que luego puedes revisar tú mismo.**

**Si quieres probar el formateador en tu proyecto, la [guía de hooks de Claude Code](https://code.claude.com/docs/en/hooks-guide) te muestra cómo enlazar una acción a un evento.**

###   
**Introduction to Model Context Protocol**

**MCP (Model Context Protocol) es un protocolo que conecta aplicaciones de IA con herramientas y fuentes de datos. Por ejemplo, en pedidos, un servidor MCP puede consultar el estado de un envío. Este módulo fue para mí de los más interesantes. Hice una aplicación pequeña con [FastMCP](https://gofastmcp.com/docs/getting-started/welcome) para ver cómo se define una herramienta y qué ocurre con el resultado. No entendía bien cómo se conecta un modelo con una herramienta hasta que lo vi en marcha.**

**M[ontar un servidor MCP que consulta el tiempo es una buena opción para una tarde](https://modelcontextprotocol.io/docs/develop/build-server). El tutorial empieza con la explicación de la herramienta y termina con la primera consulta.**

###   
**Introduction to agent skills**

**Las skills sirven para guardar instrucciones que quieres usar varias veces y compartirlas con el equipo. Si cada semana preparáis un resumen de incidencias, por ejemplo, podéis anotar qué debe llevar, en qué orden y con qué formato. Si para escribir el resumen hay que recuperar las incidencias abiertas, una herramienta puede hacer esa consulta. Pensar en un ejemplo sencillo me ayudó a ver cuándo basta con guardar un procedimiento y cuándo también hace falta dar acceso a datos.**

**Puedes comenzar con una tarea que haces cada semana y usar el [ejemplo para crear tu primera skill](https://code.claude.com/docs/en/skills#create-your-first-skill).**

###   
**Introduction to subagents**

**Los subagentes sirven para repartir una tarea. Si tienes que revisar cómo se clasifican las consultas y también ver qué pruebas ya tiene el proyecto, puedes hacer ambas cosas a la vez. Si una revisión necesita lo que encuentra la otra, conviene hacerlas en orden. También es útil decirle a cada subagente qué resultado esperas. Si cada uno entrega el resultado como quiere, al final tú tienes que juntar todo.**

# **Cómo me preparé para el examen**

**En los primeros módulos pasé más tiempo del que pensaba. Al final de las unidades hay ejercicios donde eliges una tarea tuya, pruebas lo que acabas de leer y apuntas qué pasa. A mí me gustó esa parte de poder comprobarlo. Si eliges algo complicado, el ejercicio puede llevarte mucho más tiempo que el módulo. Si eliges algo pequeño, es mucho más fácil ver qué ha cambiado entre un intento y otro.**

**Si tuviera que preparar el examen en una semana y ya conociera Claude, haría un ejercicio corto y dejaría tiempo para practicar preguntas. Como tuve un mes, me sirvió dedicarle más tiempo a los primeros módulos. Más adelante, cuando llegué a los de implementación, noté que podía relacionar varias cosas que ya había visto por separado.**

![](/media/CCDV-F%20Review/Repaso.png)

**Antes de hacer simulacros, revisaría la guía oficial. La edición vigente desde el 7 de diciembre de 2026 incluye 70 preguntas de opción múltiple basadas en casos y dos horas de examen. Puntúan 60 y las otras 10 no se identifican. Si tienes poco tiempo para repasar, integración de aplicaciones (20 %), agentes y flujos de trabajo (17 %) e ingeniería de prompts y contexto (15 %) suman el 52 % del peso del examen. [Guía oficial del examen de Anthropic](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf)**

**Las preguntas de ejemplo de esa guía ayudan a entender cómo es el examen. Hay [simulacros hechos por otros,](https://preporato.com/certificates/claude-certified-developer-foundations) y puedes pedirle a Claude que te invente algún caso. Con cualquiera de ellos, después de elegir una respuesta, dedicaría un momento a explicar por qué la elegí. A veces aciertas una pregunta solo porque reconoces una palabra. Si después tienes que explicar la elección, se nota rápido si entendiste el problema.**

#   
**Qué me encontré el día del examen**

**Me resultó más fácil de lo que había pensado el día anterior. Igual que en los vídeos que había visto, lo que más me sirvió fue detenerme a ver qué problema quería resolver cada pregunta. Varias respuestas parecían correctas si las leía por separado. Al volver al caso y fijarme en las condiciones, algunas podían ser descartabas rápido.**

**Un ejemplo inventado sería una aplicación que responde muy lento cuando consulta una herramienta. Si el enunciado dice que el retraso está en esa consulta, cambiar las instrucciones de Claude no ayuda. Si la consulta llega a tiempo, pero Claude usa el dato equivocado para responder, entonces revisaría qué información recibe y cómo se le pide que la use. Cuando separas los dos casos, se ve claro. Pero, con prisa, es fácil leer rápido y elegir la primera solución que conoces.**

**Cuando una pregunta se me atascaba, la marcaba y pasaba a la siguiente. Contestaba antes las que sabía bien y luego volvía a las demás. En mi caso realicé la versión anterior al 7 de Diciembre, la cual contiene 53 preguntas en lugar de 70. Las dos horas resultaron ser suficientes para responder todas las preguntas y repasar bien las respuestas. Para 70 preguntas sale a algo más de minuto y medio por pregunta de media. En un simulacro probaría a tomar ese tiempo como guía para todo el examen. Algunas preguntas se resuelven muy rápido y en otras, releer una frase puede cambiar la respuesta.**

#   
**Conclusiones**

**Cuando empecé a preparar el examen, revisé el temario y calculé cuánto tiempo me llevaría repasarlo todo. Ahora veo que lo que más me ayudó fue dedicar tiempo a comprender los fundamentos junto con la aplicación de las herramientas aprendidas en casos reales. Los hooks me resultaron útiles al entender para qué acciones pueden ser útiles.  Entendí mucho mejor MCP después de crear esa aplicación pequeña y ver cómo llegaba el resultado de una consulta.**

**Si hoy lo preparara de nuevo, arrancaría con algunos casos de la guía y escogería una tarea de un proyecto en el que ya esté trabajando. Haría algo pequeño. Una consulta, una herramienta y un par de situaciones donde algo pueda salir mal. Así descubres qué decisiones tienes que tomar para que la aplicación funcione como quieres. Por eso me alegra haber dedicado tiempo a algunos ejercicios, aunque al principio pensé que me llevarían menos.**

**La certificación me pareció una buena introducción al desarrollo con agentes. Al ser tipo test, evalúa sobre todo si sabes interpretar un caso y elegir una solución en el tiempo disponible, y no mide si sabes demostrar cómo sintetizas una idea o la explicas con tus propias palabras.**

**Veo este enfoque como sensato, yaq ue cada vez más la IA se encarga de la parte de implementación, mientras que mi criterio pasa a ser más importante para decidir qué hace cada agente y cómo configurar su entorno. Eso incluye darle acceso únicamente a las herramientas y recursos que necesita para su tarea.**