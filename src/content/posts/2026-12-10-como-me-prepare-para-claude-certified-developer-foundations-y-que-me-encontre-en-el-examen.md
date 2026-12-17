---
title: "Claude Certified Developer Foundations: Cómo obtuve el certificado "
description: >-
  La víspera del examen de **Claude Certified Developer Foundations**, acabé
  buscando vídeos de gente que ya lo había hecho. Llevaba un mes estudiando y
  sabía explicar qué era MCP o para qué servía un hook. Me quedaba una duda. Si
  me daban un problema concreto y varias soluciones que sonaban bien, ¿sabría
  cuál elegir? De esa pregunta parte el artículo, donde cuento cómo me preparé y
  qué me encontré en el examen.
author: Marc Pérez Reguero
pubDate: 2026-12-18
updatedDate: 2026-12-10
draft: false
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
# **Claude Certified Developer Foundations: Cómo obtuve el certificado**

![](/media/CCDV-F%20Review/ccdvf-portrait.png)

**El día antes del examen me puse a buscar vídeos en YouTube de gente que ya se había sacado el certificado. Quería ver qué tipo de preguntas saldrían y cómo abordarlas para obtener la certificación.** 

**Lo que me encontré al día siguiente coincidía con lo que había visto en los vídeos. Preguntas basadas en escenarios específicos en los que se plantea un problema concreto y en las que debes elegir la solución entre diferentes alternativas que, a simple vista, pueden parecer viables. La estrategia que utilicé fue escoger la respuesta correcta por eliminación en los casos menos claros y hacer una revisión al final por si era necesario rectificar. Al acabar, recibí el resultado.**

![](</media/CCDV-F Review/Informe de resultados con identificadores difuminados (1).png>)

**Después de dos semanas de preparación, obtuve la certificación Claude Certified Developer Foundations de Anthropic.**

![](/media/CCDV-F%20Review/Captura%20de%20pantalla%202026-12-17%20011557.png)

**En este artículo explico cómo me preparé para el examen, qué aprendí durante el proceso y qué recursos me resultaron útiles para obtener el certificado.**

**¿En qué consiste la certificación?**

**La certificación está orientada a desarrolladores que quieren acreditar sus habilidades para trabajar con Claude en el desarrollo de aplicaciones mediante el uso de sus herramientas y la integración de modelos de inteligencia artificial en soluciones de software.**

**En mi caso éstas fueron las características del examen y la preparación:**  

|  |  |
| ------------------------- | ------------------------------------------------------------ |
| **Certificación** | **Claude Certified Developer - Foundations** |
| **Entidad** | **Anthropic** |
| **Tiempo de preparación** | **2 semanas** |
| **Módulos de formación** | **10** |
| **Número de preguntas** | **53** |
| **Duración del examen** | **2 horas** |
| **Tipo de preguntas** | **Escenarios prácticos con respuestas de elección múltiple** |

> *Los datos del examen corresponden a la versión que realicé, vigente hasta el 7 de diciembre de 2026.*

## ¿Cómo me preparé para el examen?

**El [curso](https://anthropic-partners.skilljar.com/path/claude-developer) de preparación consta de 10 módulos: 4 básicos (core) y 6 especializados (role courses). En los primeros, lo que me llevó más tiempo fue poner en práctica los conceptos teóricos realizando los ejercicios propuestos al final de cada módulo con Claude, para comprobar las diferentes capacidades y limitaciones de los modelos de inteligencia artificial. El resto son cursos más técnicos en los que aprendí a utilizar herramientas específicas como hooks, MCP, tools, skills y subagentes.**

Los módulos de preparación són los siguientes:

### Formación básica

1. [**AI Capabilities and Limitations**](https://anthropic-partners.skilljar.com/path/claude-developer/ai-capabilities-and-limitations)
2. [**AI Fluency for Builders**](https://anthropic-partners.skilljar.com/path/claude-developer/ai-fluency-for-builders)
3. [**Claude Platform and Model Foundations**](https://anthropic-partners.skilljar.com/path/claude-developer/claude-platform-model-foundations)
4. [**Choosing the right Claude model**](https://academy.claude.com/tutorials/choosing-the-right-claude-model)

### Formación especializada

1. [**Claude Platform 101**](https://anthropic-partners.skilljar.com/path/claude-developer/claude-platform-101)
2. [**Claude Code 101**](https://anthropic-partners.skilljar.com/path/claude-developer/claude-code-101)
3. [**Claude Code in action**](https://anthropic-partners.skilljar.com/path/claude-developer/claude-code-in-action)
4. [**Introduction to Model Context Protocol**](https://anthropic-partners.skilljar.com/path/claude-developer/introduction-to-model-context-protocol)
5. [**Introduction to agent skills**](https://anthropic-partners.skilljar.com/path/claude-developer/introduction-to-agent-skills)
6. [**Introduction to subagents**](https://anthropic-partners.skilljar.com/path/claude-developer/introduction-to-subagents)

## **¿Qué aprendí durante la preparación?**

### Capacidades y limitaciones de la inteligencia artificial

**En el primer módulo, los ejercicios son pequeños experimentos con la ayuda de Claude, como, por ejemplo, preguntarle qué tipo de fallos puede producir la inteligencia artificial generativa utilizando tareas personales como base de análisis:**

![](/media/CCDV-F%20Review/Captura%20de%20pantalla%202026-12-16%20171307.png)

**Los cursos básicos me ayudaron a madurar mi noción sobre la naturaleza indeterminista de los modelos de IA, así como a alinear los resultados con mi intención.**

**Para ello es necesario saber comunicar lo que se necesita, evaluar críticamente los resultados, decidir qué tareas delegar y orientar el proceso hacia el objetivo deseado.**

**Durante la preparación, no solo utilicé Claude, sino también ChatGPT para crear, a partir de especificaciones previemente meditadas, [ClinicNow](https://clinicnow-demo.loyalrhino4096.chatgpt.site), una aplicación en la que el personal médico registra los tiempos estimados de espera de su clínica para que los pacientes puedan consultarlos.**

[![](/media/CCDV-F%20Review/Captura%20de%20pantalla%202026-12-17%20130232.png)](https://clinicnow-demo.loyalrhino4096.chatgpt.site/)

### Elección del modelo y uso de Claude Code

**Durante los siguientes módulos, repasé conceptos que ya conocía, como la predicción de tokens, la ventana de contexto o las alucinaciones.**

**Asimismo, el curso me ayudó a entender qué modelo escoger según la complejidad de la tarea, teniendo en cuenta factores como el coste, la velocidad de respuesta y la capacidad de razonamiento.**

También conocí los diferentes modos de permisos de Claude Code y cuándo utilizar cada uno de ellos, en función del grado de autonomía que queramos conceder al agente.

### Creación de agentes y herramientas

**Este pequeño programa ejecuta un agente que utiliza una herramienta para obtener información meteorológica.**

![](/media/CCDV-F%20Review/Captura%20de%20pantalla%202026-12-17%20012925.png)

Al recibir la pregunta "What should I wear in Austin today", el agente decide utilizar la herramienta para consultar la información meteorológica de Austin en la primera iteración. En la segunda, obtiene el resultado y genera una respuesta. 

Con este sencillo ejemplo entendí cómo proporcionar a un modelo de lenguaje información que no tiene disponible inicialmente.

### Tools, hooks, MCP, skills y subagentes

Uno de los aspectos que me resultó más interesante de la formación fue entender cómo se relacionan las herramientas que tenemos a nuestra disposición y saber distinguir cuándo es conveniente utilizarlas o combinar su uso.

| Herramienta | Utilidad |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Tools** | Permiten al modelo llamar funciones para realizar acciones u obtener información. |
| **Hooks** | Permiten ejecutar acciones o validaciones cuando se producen determinados eventos. |
| **MCP** | Facilita la conexión de aplicaciones de IA con herramientas, recursos y fuentes de información mediante un protocolo estándar. |
| **Skills** | Permiten encapsular instrucciones, conocimientos y recursos reutilizables para realizar tareas específicas. |
| **Subagentes** | Permiten delegar tareas en agentes especializados que trabajan con su propio contexto. |

Personalmente, encuentro especialmente interesante el uso de *hooks* para establecer determinados controles sobre el comportamiento de los agentes.

Otro aspecto interesante fue conocer el funcionamiento del Model Context Protocol (MCP), tanto desde el punto de vista del cliente como del servidor, y entender el flujo de ejecución que se produce cuando un modelo solicita el uso de una herramienta.

Esto permite distinguir qué decisiones toma el modelo, qué operaciones realiza la aplicación y dónde se ejecuta realmente cada una de ellas.

![](/media/CCDV-F%20Review/Captura%20de%20pantalla%202026-12-17%20013131.png)

### ¿Qué me llevo de la formación?

**Además de los conocimientos técnicos, el valor real de la formación reside en entender que lo realmente importante es la capacidad crítica de juzgar si vale la pena aplicar inteligencia artificial en tu aplicación o si realmente no es necesario.**

**Si una tarea se puede resolver mediante un comportamiento determinista, no es necesario integrar un modelo de inteligencia artificial.** 

## **Core Courses**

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

**Desde la primera llamada a la API hasta el trabajo en paralelo con subagentes. Los seis Role Courses muestran cómo usar Claude Code en un repositorio, automatizar comprobaciones con hooks, conectar herramientas y datos con MCP y compartir con el equipo los procedimientos que conviene repetir.**

### **Claude Platform 101**

**Aquí comienza la parte de integración. Ves cómo tu aplicación envía una petición y qué pasa cuando Claude solicita usar una herramienta. Si alguien pregunta por su pedido, Claude puede pedir que se consulte el número. La aplicación busca la información y le devuelve el resultado. Después, el modelo puede responder o pedir otro dato. Al ver cada paso, es más fácil saber dónde buscar si la respuesta no es la correcta. Puede que el número estuviera bien, pero la consulta falló. O la aplicación entregó el dato correcto, pero Claude lo entendió mal.**

**Para ver ese intercambio en detalle, revisa los [ejemplos de cómo se usan las herramientas con la API de Claude](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview).**

### **Claude Code 101**

**Este módulo comienza con la instalación de Claude Code y su uso en un proyecto. Puedes probar a añadir un archivo [CLAUDE.md](http://CLAUDE.md) con las instrucciones del repositorio. Por ejemplo, si las pruebas del proyecto se lanzan con un comando específico, puedes escribirlo ahí. También verás las skills, los subagentes, los servidores MCP y los hooks. Al principio es difícil recordar para qué sirve cada cosa. Verlos en un proyecto me ayudó a entender qué problema intenta resolver cada uno.**

### **Claude Code in action**

**Aquí aprendí sobre los hooks, que fue de lo más útil que obtuve del curso. Puedes hacer que algo ocurra cuando pasa un evento específico. Por ejemplo, si quieres que un formateador se ejecute al editar un archivo, puedes configurarlo para que funcione en ese momento. También explican el modo headless, que deja ejecutar Claude Code desde un script sin tener una sesión interactiva abierta. Me pareció práctico para automatizar tareas pequeñas que luego puedes revisar tú mismo.**

**Si quieres probar el formateador en tu proyecto, la [guía de hooks de Claude Code](https://code.claude.com/docs/en/hooks-guide) te muestra cómo enlazar una acción a un evento.**

**Introduction to Model Context Protocol**

**MCP (Model Context Protocol) es un protocolo que conecta aplicaciones de IA con herramientas y fuentes de datos. Por ejemplo, en pedidos, un servidor MCP puede consultar el estado de un envío. Este módulo fue para mí de los más interesantes. Hice una aplicación pequeña con [FastMCP](https://gofastmcp.com/docs/getting-started/welcome) para ver cómo se define una herramienta y qué ocurre con el resultado. No entendía bien cómo se conecta un modelo con una herramienta hasta que lo vi en marcha.**

**M[ontar un servidor MCP que consulta el tiempo es una buena opción para una tarde](https://modelcontextprotocol.io/docs/develop/build-server). El tutorial empieza con la explicación de la herramienta y termina con la primera consulta.**

**Introduction to agent skills**

**Las skills sirven para guardar instrucciones que quieres usar varias veces y compartirlas con el equipo. Si cada semana preparáis un resumen de incidencias, por ejemplo, podéis anotar qué debe llevar, en qué orden y con qué formato. Si para escribir el resumen hay que recuperar las incidencias abiertas, una herramienta puede hacer esa consulta. Pensar en un ejemplo sencillo me ayudó a ver cuándo basta con guardar un procedimiento y cuándo también hace falta dar acceso a datos.**

**Puedes comenzar con una tarea que haces cada semana y usar el [ejemplo para crear tu primera skill](https://code.claude.com/docs/en/skills#create-your-first-skill).**

**Introduction to subagents**

**Los subagentes sirven para repartir una tarea. Si tienes que revisar cómo se clasifican las consultas y también ver qué pruebas ya tiene el proyecto, puedes hacer ambas cosas a la vez. Si una revisión necesita lo que encuentra la otra, conviene hacerlas en orden. También es útil decirle a cada subagente qué resultado esperas. Si cada uno entrega el resultado como quiere, al final tú tienes que juntar todo.**

# **Cómo me preparé para el examen**

**En los primeros módulos pasé más tiempo del que pensaba. Al final de las unidades hay ejercicios donde eliges una tarea tuya, pruebas lo que acabas de leer y apuntas qué pasa. A mí me gustó esa parte de poder comprobarlo. Si eliges algo complicado, el ejercicio puede llevarte mucho más tiempo que el módulo. Si eliges algo pequeño, es mucho más fácil ver qué ha cambiado entre un intento y otro.**

**Si tuviera que preparar el examen en una semana y ya conociera Claude, haría un ejercicio corto y dejaría tiempo para practicar preguntas. Como tuve un mes, me sirvió dedicarle más tiempo a los primeros módulos. Más adelante, cuando llegué a los de implementación, noté que podía relacionar varias cosas que ya había visto por separado.**

**Antes de hacer simulacros, revisaría la guía oficial. La edición vigente desde el 7 de diciembre de 2026 incluye 70 preguntas de opción múltiple basadas en casos y dos horas de examen. Puntúan 60 y las otras 10 no se identifican. Si tienes poco tiempo para repasar, integración de aplicaciones (20 %), agentes y flujos de trabajo (17 %) e ingeniería de prompts y contexto (15 %) suman el 52 % del peso del examen. [Guía oficial del examen de Anthropic](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf)**

**Las preguntas de ejemplo de esa guía ayudan a entender cómo es el examen. Hay [simulacros hechos por otros,](https://preporato.com/certificates/claude-certified-developer-foundations) y puedes pedirle a Claude que te invente algún caso. Con cualquiera de ellos, después de elegir una respuesta, dedicaría un momento a explicar por qué la elegí. A veces aciertas una pregunta solo porque reconoces una palabra. Si después tienes que explicar la elección, se nota rápido si entendiste el problema.**

**Qué me encontré el día del examen**

**Me resultó más fácil de lo que había pensado el día anterior. Igual que en los vídeos que había visto, lo que más me sirvió fue detenerme a ver qué problema quería resolver cada pregunta. Varias respuestas parecían correctas si las leía por separado. Al volver al caso y fijarme en las condiciones, algunas podían ser descartabas rápido.**

**Un ejemplo inventado sería una aplicación que responde muy lento cuando consulta una herramienta. Si el enunciado dice que el retraso está en esa consulta, cambiar las instrucciones de Claude no ayuda. Si la consulta llega a tiempo, pero Claude usa el dato equivocado para responder, entonces revisaría qué información recibe y cómo se le pide que la use. Cuando separas los dos casos, se ve claro. Pero, con prisa, es fácil leer rápido y elegir la primera solución que conoces.**

**Cuando una pregunta se me atascaba, la marcaba y pasaba a la siguiente. Contestaba antes las que sabía bien y luego volvía a las demás. En mi caso realicé la versión anterior al 7 de Diciembre, la cual contiene 53 preguntas en lugar de 70. Las dos horas resultaron ser suficientes para responder todas las preguntas y repasar bien las respuestas. Para 70 preguntas sale a algo más de minuto y medio por pregunta de media. En un simulacro probaría a tomar ese tiempo como guía para todo el examen. Algunas preguntas se resuelven muy rápido y en otras, releer una frase puede cambiar la respuesta.**

**Conclusiones**

**Cuando empecé a preparar el examen, revisé el temario y calculé cuánto tiempo me llevaría repasarlo todo. Ahora veo que lo que más me ayudó fue dedicar tiempo a comprender los fundamentos junto con la aplicación de las herramientas aprendidas en casos reales. Los hooks me resultaron útiles al entender para qué acciones pueden ser útiles.  Entendí mucho mejor MCP después de crear esa aplicación pequeña y ver cómo llegaba el resultado de una consulta.**

**Si hoy lo preparara de nuevo, arrancaría con algunos casos de la guía y escogería una tarea de un proyecto en el que ya esté trabajando. Haría algo pequeño. Una consulta, una herramienta y un par de situaciones donde algo pueda salir mal. Así descubres qué decisiones tienes que tomar para que la aplicación funcione como quieres. Por eso me alegra haber dedicado tiempo a algunos ejercicios, aunque al principio pensé que me llevarían menos.**

**La certificación me pareció una buena introducción al desarrollo con agentes. Al ser tipo test, evalúa sobre todo si sabes interpretar un caso y elegir una solución en el tiempo disponible, y no mide si sabes demostrar cómo sintetizas una idea o la explicas con tus propias palabras.**

**Veo este enfoque como sensato, ya que cada vez más la IA se encarga de la parte de implementación, mientras que mi criterio pasa a ser más importante para decidir qué hace cada agente y cómo configurar su entorno. Eso incluye darle acceso únicamente a las herramientas y recursos que necesita para su tarea.**