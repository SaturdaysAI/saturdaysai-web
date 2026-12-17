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
# **Claude Certified Developer Foundations: cómo obtuve el certificado**

![](/media/CCDV-F%20Review/ccdvf-portrait.png)

El día antes del examen me puse a buscar vídeos en YouTube de gente que ya se había sacado el certificado. 

Quería ver qué tipo de preguntas saldrían y cómo abordarlas para obtener la certificación. 

Lo que me encontré al día siguiente coincidía con lo que había visto en los vídeos. Preguntas basadas en escenarios específicos en los que se plantea un problema concreto y en las que debes elegir la solución entre diferentes alternativas que, a simple vista, pueden parecer viables. 

La estrategia que utilicé en los casos menos claros fue escoger la respuesta por eliminación y hacer una revisión al final por si era necesario rectificar.

Al acabar, recibí el resultado:

![](</media/CCDV-F Review/Informe de resultados con identificadores difuminados (1).png>)

Después de dos semanas de preparación, obtuve la insignia de Claude Certified Developer Foundations de Anthropic.

En este artículo explico cómo me preparé para el examen, qué aprendí durante el proceso y qué recursos me resultaron útiles para obtener el certificado.

**¿En qué consiste la certificación?**

La certificación está orientada a desarrolladores que quieren acreditar sus conocimientos y habilidades para crear aplicaciones y agentes de inteligencia artificial utilizando la API de Claude, Claude Code, herramientas personalizadas y servidores MCP.

En mi caso, éstas fueron las características del examen y la preparación:  

|  |  |
| ------------------------- | -------------------------------------------------------- |
| **Certificación** | Claude Certified Developer - Foundations |
| **Entidad** | Anthropic |
| **Tiempo de preparación** | 2 semanas |
| **Módulos de formación** | 10 |
| **Número de preguntas** | 53 |
| **Duración del examen** | 2 horas |
| **Tipo de preguntas** | Escenarios prácticos con respuestas de elección múltiple |

> *Los datos del examen corresponden a la versión que realicé, vigente hasta el 7 de diciembre de 2026.*

### El curso de preparación

El [**curso de preparación**](https://anthropic-partners.skilljar.com/path/claude-developer) consta de diez módulos: cuatro básicos (*core*) y seis especializados (*role courses*). 

En los primeros, lo que me llevó más tiempo fue realizar los ejercicios propuestos al final de cada módulo. Estos me permitieron poner en práctica los conceptos teóricos y comprobar las capacidades y limitaciones de los modelos de inteligencia artificial.

Los seis módulos restantes tienen un carácter más técnico. En ellos aprendí a utilizar herramientas y funcionalidades específicas como *hooks*, MCP, *tools*, *skills* y subagentes.

Cabe decir que todos los contenidos están en inglés.

### Formación básica

- [**AI Capabilities and Limitations**](https://anthropic-partners.skilljar.com/path/claude-developer/ai-capabilities-and-limitations)
- [**AI Fluency for Builders**](https://anthropic-partners.skilljar.com/path/claude-developer/ai-fluency-for-builders)
- [**Claude Platform and Model Foundations**](https://anthropic-partners.skilljar.com/path/claude-developer/claude-platform-model-foundations)
- [**Choosing the right Claude model**](https://academy.claude.com/tutorials/choosing-the-right-claude-model)

### Formación especializada

- [**Claude Platform 101**](https://anthropic-partners.skilljar.com/path/claude-developer/claude-platform-101)
- [**Claude Code 101**](https://anthropic-partners.skilljar.com/path/claude-developer/claude-code-101)
- [**Claude Code in action**](https://anthropic-partners.skilljar.com/path/claude-developer/claude-code-in-action)
- [**Introduction to Model Context Protocol**](https://anthropic-partners.skilljar.com/path/claude-developer/introduction-to-model-context-protocol)
- [**Introduction to agent skills**](https://anthropic-partners.skilljar.com/path/claude-developer/introduction-to-agent-skills)
- [**Introduction to subagents**](https://anthropic-partners.skilljar.com/path/claude-developer/introduction-to-subagents)

## **¿Qué aprendí durante la preparación?**

### Capacidades y limitaciones de la inteligencia artificial

En el primer módulo, los ejercicios son pequeños experimentos con la ayuda de Claude, como, por ejemplo, preguntarle qué tipo de fallos puede producir la inteligencia artificial generativa utilizando tareas personales como base de análisis:

![](/media/CCDV-F%20Review/Captura%20de%20pantalla%202026-12-16%20171307.png)

Los cursos básicos me ayudaron a entender mejor la naturaleza no determinista de los modelos de IA y a identificar cómo alinear los resultados con mi intención.

Para ello es necesario saber comunicar lo que se necesita, evaluar críticamente los resultados, decidir qué tareas delegar y orientar el proceso hacia el objetivo deseado.

Durante la preparación también utilicé ChatGPT para crear, a partir de unas especificaciones que había definido previamente, [ClinicNow](https://clinicnow-demo.loyalrhino4096.chatgpt.site), una aplicación web en la que el personal médico registra los tiempos estimados de espera de su clínica para que los pacientes puedan consultarlos.

![](/media/CCDV-F%20Review/Captura%20de%20pantalla%202026-12-17%20130232.png)

### Elección del modelo y uso de Claude Code

Durante los siguientes módulos, repasé conceptos que ya conocía, como la predicción de tokens, la ventana de contexto o las alucinaciones.

Asimismo, el curso me ayudó a entender qué modelo escoger según la complejidad de la tarea, teniendo en cuenta factores como el coste, la velocidad de respuesta y la capacidad de razonamiento.

También conocí los diferentes modos de permisos de Claude Code y cuándo utilizar cada uno de ellos, en función del grado de autonomía que queramos conceder al agente.

### Creación de agentes y herramientas

Una forma sencilla de entender un agente es pensar en un modelo de lenguaje que, dentro de un bucle de ejecución, puede decidir qué acciones realizar, utilizar herramientas y evaluar los resultados obtenidos hasta alcanzar un objetivo o una condición de finalización.

Este pequeño programa ejecuta un agente que utiliza una herramienta para obtener información meteorológica.

![](/media/CCDV-F%20Review/Captura%20de%20pantalla%202026-12-17%20012925.png)

Al recibir la pregunta "*What should I wear in Austin today?* ", el agente identifica que necesita conocer las condiciones meteorológicas de Austin y solicita la ejecución de la herramienta. Una vez recibido el resultado, genera una respuesta recomendando qué ropa ponerse.

Con este sencillo ejemplo entendí cómo proporcionar a un modelo de lenguaje acceso a información que no tiene disponible inicialmente.

### Tools, hooks, MCP, skills y subagentes

Uno de los aspectos que me resultó más interesante de la formación fue entender cómo se relacionan las herramientas que tenemos a nuestra disposición y saber distinguir cuándo es conveniente utilizarlas o combinar su uso.

| Herramienta | Utilidad |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Tools** | Permiten al modelo llamar a funciones para realizar acciones u obtener información. |
| **Hooks** | Permiten ejecutar acciones o validaciones cuando se producen determinados eventos. |
| **MCP** | Facilita la conexión de aplicaciones de IA con herramientas, recursos y fuentes de información mediante un protocolo estándar. |
| **Skills** | Permiten encapsular instrucciones, conocimientos y recursos reutilizables para realizar tareas específicas. |
| **Subagentes** | Permiten delegar tareas en agentes especializados que trabajan con su propio contexto. |

Personalmente, encuentro especialmente interesante el uso de *hooks* para establecer determinados controles sobre el comportamiento de los agentes.

Por ejemplo, si queremos impedir que un agente modifique determinados archivos de un proyecto, podemos indicárselo mediante instrucciones. También podemos configurar un *hook* que compruebe qué archivo intenta modificar y bloquee la operación si no está permitida.

De esta manera, podemos aplicar determinadas restricciones sin depender exclusivamente de que el modelo siga las instrucciones proporcionadas.

Otro aspecto interesante fue conocer el funcionamiento del Model Context Protocol (MCP), tanto desde el punto de vista del cliente como del servidor, y entender el flujo de ejecución que se produce cuando un modelo solicita el uso de una herramienta.

Esto permite distinguir qué decisiones toma el modelo, qué operaciones realiza la aplicación y dónde se ejecuta realmente cada una de ellas.

![](/media/CCDV-F%20Review/Captura%20de%20pantalla%202026-12-17%20013131.png)

> Fuente: [Anthropic Partner Academy](https://anthropic-partners.skilljar.com/)

### Lo que me aportó la formación

Además de los conocimientos técnicos adquiridos, uno de los aspectos que más valoro de la formación es haber desarrollado un mayor criterio para decidir cuándo merece la pena incorporar inteligencia artificial a una aplicación.

Si una tarea se puede resolver mediante un conjunto de reglas previamente definidas, probablemente sea suficiente implementar una función convencional.

Si necesitamos interpretar información no estructurada, como el contenido de un documento, puede ser suficiente realizar una llamada a un modelo de lenguaje.

En cambio, si necesitamos que el modelo decida qué acciones realizar, qué herramientas utilizar y cómo proceder en función de los resultados obtenidos, puede tener sentido implementar un agente.

Creo que saber distinguir estos escenarios es especialmente importante para evitar añadir complejidad y costes innecesarios a una aplicación.

## Cómo preparé el examen

En mi caso, fui completando los módulos del curso a lo largo de dos semanas, tiempo que me resultó suficiente para la preparación.

Al acabar, realicé diferentes pruebas que encontré en la web, como las de [Preporato](https://preporato.com/certificates/claude-certified-developer-foundations?utm_source=chatgpt.com).

También encontré un [examen de práctica](https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8) generado con Claude por un creador de contenido, que me permitió simular el examen de forma bastante realista.

![](/media/CCDV-F%20Review/Captura%20de%20pantalla%202026-12-17%20172308.png)

> Enlace al vídeo de origen: [I Passed the Claude Certified Developer Exam (Free Mock Tests)](https://www.youtube.com/watch?v=k5FYbKhfnyY)

Gracias a este simulacro pude comprobar que disponía de tiempo suficiente para responder y revisar las 53 preguntas del examen en dos horas.

## Recomendaciones

Si tuviera que dar un consejo a alguien que esté preparando la certificación, le recomendaría dedicar tiempo a los ejercicios prácticos y aprovechar algún proyecto en el que ya esté trabajando para aplicar los conceptos del curso.

No hace falta desarrollar una aplicación completa. Una consulta, una herramienta y un par de situaciones en las que algo pueda salir mal pueden ser suficientes para entender qué decisiones hay que tomar para que la aplicación se comporte como esperamos.

En mi caso, los ejercicios de los primeros módulos me llevaron más tiempo del que había previsto, pero me alegro de haberlo dedicado a experimentar con los modelos y comprobar sus limitaciones.

También recomendaría realizar algún simulacro antes del examen para familiarizarse con el tipo de preguntas y detectar qué conceptos conviene repasar.

## ¿Merece la pena?

Si tienes la oportunidad de presentarte a la certificación de Claude Certified Developer Foundations, mi recomendación es que lo hagas. 

En mi caso, la preparación me ha permitido ampliar los conocimientos que tenía sobre inteligencia artificial generativa y adquirir competencias técnicas que puedo aplicar directamente en mis proyectos de desarrollo de software.

![](/media/CCDV-F%20Review/Captura%20de%20pantalla%202026-12-17%20011557.png)

La certificación me pareció una buena introducción al desarrollo con agentes. En un contexto en el que cada vez es más habitual delegar tareas a la inteligencia artificial, es especialmente importante conocer sus capacidades y limitaciones, saber qué tareas podemos delegar, qué mecanismos de control debemos implementar y cómo evaluar los resultados obtenidos.

Una de las conclusiones que extraigo después de realizar el examen es que conocer las herramientas disponibles es solo una parte del aprendizaje. Lo que realmente se pone a prueba es la capacidad de identificar el origen de un problema, valorar las diferentes alternativas y escoger la solución más adecuada para cada situación.

Este enfoque me parece acertado, ya que a medida que la IA se encarga de más tareas de implementación, el criterio de los desarrolladores adquiere mayor importancia a la hora de decidir qué responsabilidades delegar en cada agente y cómo configurar su entorno. Eso incluye darle acceso únicamente a las herramientas y recursos que necesita para realizar su tarea. 

Al fin y al cabo, delegar la implementación de una solución no implica delegar la responsabilidad sobre su funcionamiento.