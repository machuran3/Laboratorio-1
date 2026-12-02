**Módulo 1 — Ingeniería de Software y trabajo colaborativo**  
**1. Rol del ingeniero de software moderno.** Revisa la estructura del proyecto y el README. ¿Qué responsabilidades tiene un ingeniero moderno además de escribir código? Menciona al menos tres y relaciónalas con lo que ves en este repositorio (documentación, tests, revisión de código, decisiones arquitectónicas, etc).  
Un ingeniero de software moderno no se limita a hacer que el código funcione en su máquina; su trabajo abarca todo lo necesario para que el proyecto sea entendible, mantenible y seguro para el resto del equipo. Viendo este repositorio, se pueden identificar claramente al menos cuatro responsabilidades clave:  
- **Documentar y dejar claros los contratos de la API:** En el README.md no solo se explica cómo instalar y levantar el servidor, sino que también se detallan los endpoints de auth y todos, los cuerpos esperados, los códigos de respuesta y hasta la advertencia de que la base de datos es en memoria. Sin eso, cualquier compañero o desarrollador frontend perdería tiempo adivinando cómo consumir el backend.  
- **Asegurar la calidad mediante pruebas automatizadas:** El proyecto ya viene preparado con Jest y Supertest (jest.config.ts), y tiene pruebas unitarias e integración repartidas en src/features/todos/**/*.test.ts, src/features/shared/**/*.test.ts y src/app.test.ts. Escribir y mantener estos tests es parte del día a día para evitar romper funcionalidades existentes cuando se hacen cambios.  
- **Tomar decisiones de arquitectura y cuidar el estilo del código:** Organizar el código en capas (domain, infraestructure, presentation), centralizar utilidades en src/core (AppError, envs, basicJWT, basicEncript) y configurar ESLint y Prettier (.eslintrc.json, .prettierrc) demuestra que el ingeniero también define estándares para que cualquiera pueda leer y escalar el proyecto sin fricciones.  
- **Revisar código y detectar riesgos técnicos:** Al revisar el repositorio se notan detalles que en un equipo real se señalan en una revisión, como que src/core/config/encrypt.adapter.ts genera un salt global en memoria o que en TodoRoutes solo POST / tiene el middleware de autenticación mientras que PUT y DELETE quedaron abiertos.  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OMQ2AUBBAsUfyNTCi9VwgEA3sWGAjJK2CbjNzVGcAAPzFtapV7V9PAAB47X4AEW4ELQDBN+AAAAAASUVORK5CYII=)  
**2. Ciclo de desarrollo.** Imagina que debes agregar el filtro GET /api/v1/todos?completed=true. Describe paso a paso el ciclo que seguirías: ticket → branch → commits → PR → review → QA → deploy. ¿Qué harías en cada etapa?  
1. **Ticket:** Primero tomo o creo la tarea en el tablero del equipo (por ejemplo, *"Agregar filtro completed en GET /api/v1/todos"*). Ahí dejo claros los criterios de aceptación: si llega ?completed=true devuelve solo las tareas completadas, con false las pendientes, si no se envía el parámetro devuelve todas, y si mandan un valor inválido responde 400 Bad Request.  
2. **Branch:** Me aseguro de tener main actualizado y creo una rama nueva con un nombre claro, por ejemplo feat/todos-completed-filter (o lab/mi-nombre en el caso de este laboratorio).  
3. **Commits:** Implemento el cambio respetando las capas del proyecto (estrategia de filtrado, DTO de validación, caso de uso, datasource, controlador y pruebas) y voy haciendo commits pequeños y descriptivos siguiendo Conventional Commits, algo como feat(todos): add completed query filter with strategy pattern.  
4. **PR (Pull Request):** Subo la rama al repositorio remoto y abro el Pull Request hacia main. En la descripción explico qué problema resuelve, por qué elegí esa solución (en este caso el patrón Strategy), cómo probarlo localmente y adjunto el resultado de yarn test y yarn build.  
5. **Review:** Un compañero o el Tech Lead revisa los cambios para verificar que no haya acoplamiento indebido (por ejemplo, que el dominio siga sin depender de Express), que el código sea limpio y que existan pruebas para los casos de error y éxito. Si deja comentarios, hago los ajustes necesarios en la misma rama.  
6. **QA:** Con los cambios aprobados, se valida en el ambiente de pruebas (o corriendo la suite de integración con Supertest y probando con curl/Postman) que el filtro funcione bien junto con la paginación (total, totalPages) y que los endpoints anteriores sigan respondiendo igual.  
7. **Deploy:** Una vez que el CI pasa sin errores (yarn build), se fusiona el PR a main y se despliega la nueva versión compilada (yarn start sobre dist/app.js).  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANklEQVR4nO3OUQmAABBAsSeYxZyXSzCJASxgACv4J8KWYMvMbNURAAB/ca7VXe1fTwAAeO16AKe+BdmJqrPdAAAAAElFTkSuQmCC)  
**3. Scrum vs Kanban.** Si organizaras el trabajo de este proyecto con un equipo de 4 personas, ¿usarías Scrum o Kanban? Justifica tu elección y describe cómo se vería el tablero (columnas, roles, ceremonias).  
Para un equipo de 4 personas trabajando en esta API, elegiría **Kanban**.  
La razón principal es que se trata de un proyecto modular con tareas relativamente cortas e independientes (agregar filtros, proteger rutas, mejorar validaciones, refactorizar un datasource). Con 4 personas, Scrum puede volverse pesado por la cantidad de ceremonias fijas por sprint, mientras que Kanban permite trabajar con flujo continuo: apenas una tarea pasa revisión y QA, puede salir sin esperar dos semanas al cierre del sprint. Además, limitar el trabajo en progreso (WIP) ayuda a que un equipo pequeño no acumule PRs sin revisar.  
El tablero se vería así:  
- **Columnas:**Backlog → Por hacer (Ready) → En progreso (WIP máx: 3) → En revisión / PR (WIP máx: 2) → QA → Hecho (Done).  
- **Roles:** 2 o 3 desarrolladores implementando features y refactors (rotando en las revisiones de PR), 1 persona enfocada en QA (o responsabilidad compartida para pruebas de integración y regresión) y 1 Tech Lead que guía las decisiones de arquitectura y desbloquea dudas técnicas.  
- **Ceremonias:** Una *daily* rápida de 15 minutos frente al tablero para ver qué está bloqueado en revisión o QA, una reunión semanal corta de refinamiento para priorizar el Backlog, y una retrospectiva cada dos semanas para ajustar los límites WIP y mejorar la forma de trabajo.  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OMQ2AUBBAsUfyNTCi9VwgEA3sWGAjJK2CbjNzVGcAAPzFtapV7V9PAAB47X4AEW4ELQDBN+AAAAAASUVORK5CYII=)  
**4. Roles y responsabilidades.** Define qué haría un Developer, un Reviewer, un QA y un Tech Lead en este proyecto. Da un ejemplo concreto de una tarea que realizaría cada uno usando el código del repositorio.  
- **Developer:** Se encarga de construir nuevas funcionalidades, refactorizar y escribir sus respectivas pruebas unitarias respetando la arquitectura del proyecto.  
  - *Ejemplo en el repo:* Implementar el filtro completed creando TodoFilterStrategy en src/features/todos/domain/strategies/ y conectándolo en TodoController.getAll (src/features/todos/presentation/controller.ts).  
- **Reviewer:** Revisa los Pull Requests de sus compañeros buscando errores lógicos, problemas de diseño, falta de pruebas o violaciones a las convenciones del equipo.  
  - *Ejemplo en el repo:* Al revisar src/features/todos/presentation/routes.ts, notar que POST / usa [authMiddleware.validateJWT] pero PUT /:id y DELETE /:id no están protegidos, y pedir confirmación antes de aprobar el PR.  
- **QA:** Diseña y ejecuta pruebas funcionales, casos borde y regresiones para asegurar que la API cumpla con lo esperado antes de salir a producción.  
  - *Ejemplo en el repo:* Probar con Supertest o curl qué pasa al enviar parámetros inválidos como GET /api/v1/todos/abc o GET /api/v1/todos?completed=cualquiercosa y verificar en src/features/todos/presentation/routes.test.ts que ErrorMiddleware.handleError devuelva 400 Bad Request con el formato correcto.  
- **Tech Lead:** Marca la dirección técnica, cuida la arquitectura general, define estándares y prioriza cómo resolver la deuda técnica importante.  
  - *Ejemplo en el repo:* Definir un plan para desacoplar TodoRoutes de AuthDatasourceImpl y reemplazar las implementaciones básicas basicEncript y basicJWT de src/core/config/ por librerías probadas en producción (bcrypt y jsonwebtoken) antes de desplegar.  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OMQ2AABAAsSPBCUZfEnoYmFDBhAU2QtIq6DIzW7UHAMBfnGt1V8fXEwAAXrse/wcF74lXkIsAAAAASUVORK5CYII=)  
**5. Uso responsable de IA.** Redacta un decálogo de 5 reglas para usar IA en este proyecto. Incluye qué se puede delegar (ej. generar tests unitarios) y qué no (ej. decidir la arquitectura). Da un ejemplo concreto de "delegar trabajo sin delegar responsabilidad".  
1. **Usar la IA como apoyo operativo, no como reemplazo del criterio técnico:** Se puede delegar la generación de boilerplate, DTOs o pruebas unitarias repetitivas, pero nunca la decisión de qué arquitectura usar o cómo estructurar los módulos del sistema.  
2. **Entender cada línea antes de integrarla:** No se debe hacer commit de código generado por IA que no se pueda explicar. Si aparece un patrón o una expresión rara en TypeScript, hay que revisarla y ajustarla hasta tenerla clara.  
3. **Verificar siempre con pruebas y compilación reales:** Ningún cambio sugerido por la IA se da por bueno hasta correr yarn test y yarn build y comprobar que realmente compila y pasa todos los casos.  
4. **Cuidar la privacidad y no exponer secretos:** Nunca copiar claves reales, archivos .env ni el JWT_SEED de producción en un prompt; trabajar siempre con .env.template o datos ficticios.  
5. **Revisar seguridad y casos borde manualmente:** La IA suele enfocarse en el "camino feliz". El ingeniero debe revisar validaciones, permisos y manejo de errores (AppError) para no dejar huecos como rutas sin autenticación o validaciones incompletas.  
**Ejemplo de "delegar trabajo sin delegar responsabilidad":**  
   
 Le puedo pedir a la IA que genere la batería inicial de tests unitarios para GetTodosFilterDto y TodoFilterStrategy (ahorrándome escribir el boilerplate repetitivo de Jest), pero la responsabilidad sigue siendo mía: tengo que revisar que realmente pruebe todos los casos borde (undefined, 'true', 'false', un string inválido), correr yarn test y verificar que los asserts tengan sentido.  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OMQ2AABAAsSNhwgJuUPYDMpnRgQU2QtIq6DIze3UGAMBf3Gu1VcfXEwAAXrseaHEEM+cJoFcAAAAASUVORK5CYII=)  
**Módulo 2 — Análisis, diseño y arquitectura de software**  
**1. Requerimientos funcionales y no funcionales.** Lista al menos 5 requerimientos funcionales y 5 no funcionales que cumple (o debería cumplir) esta API. Clasifícalos correctamente.  
**Requerimientos Funcionales (lo que el sistema hace para el usuario):**  
1. **Registro de usuarios:** Mediante POST /api/v1/auth/register, la API valida nombre, correo y contraseña, comprueba que el correo no esté repetido y devuelve el usuario creado (sin exponer la contraseña) junto con un token JWT (201 Created).  
2. **Inicio de sesión:** Con POST /api/v1/auth/login, verifica credenciales contra los usuarios registrados y entrega un token de acceso (200 OK).  
3. **Listado paginado de tareas:**GET /api/v1/todos permite consultar las tareas usando parámetros page y limit, devolviendo metadatos útiles como currentPage, nextPage, prevPage, total y totalPages.  
4. **Gestión CRUD de tareas:** La API permite consultar una tarea puntual (GET /api/v1/todos/:id), crear nuevas (POST /api/v1/todos), actualizarlas (PUT /api/v1/todos/:id) y eliminarlas (DELETE /api/v1/todos/:id).  
5. **Protección de creación con JWT:** El endpoint POST /api/v1/todos exige un token Bearer válido a través de AuthMiddleware.validateJWT antes de permitir crear una tarea.  
**Requerimientos No Funcionales (cómo debe comportarse el sistema en calidad, seguridad y operación):**  
1. **Control de tráfico (Rate Limiting):** En src/server.ts, express-rate-limit restringe a un máximo de 100 peticiones por hora por IP para evitar abusos o saturación.  
2. **Eficiencia en respuestas (Compresión):** Se utiliza el middleware compression en src/server.ts para reducir el tamaño de las respuestas HTTP.  
3. **Manejo uniforme de errores:** Cualquier error de validación o negocio (AppError) se captura y formatea de manera consistente mediante ErrorMiddleware.handleError, evitando filtrar detalles internos inesperados al cliente.  
4. **Mantenibilidad y calidad de código:** El proyecto exige TypeScript estricto, reglas de ESLint/Prettier y cobertura con pruebas automatizadas (Jest + Supertest).  
5. **Configurabilidad por entorno:** Variables como PORT, DEFAULT_API_PREFIX, NODE_ENV y JWT_SEED se cargan y validan al arrancar desde src/core/config/envs.adapter.ts usando env-var.  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OYQ1AABSAwY8pIIGqr4Z6Gmiggn9mu0twy8wc1RkAAH9xbdVa7V9PAAB47X4A/ewEJI5hyhUAAAAASUVORK5CYII=)  
**2. Identificación y separación de responsabilidades.** Abre src/features/ y describe qué responsabilidad tiene cada capa (domain, infrastructure, presentation) dentro de un feature (por ejemplo todos). ¿Por qué es importante que el dominio no dependa de Express ni de la base de datos?  
Dentro de src/features/todos/, cada capa tiene un papel bien delimitado:  
- **domain/** **:** Es el corazón del feature. Aquí viven las entidades (TodoEntity), los DTOs que validan los datos de entrada (CreateTodoDto, UpdateTodoDto, GetTodoByIdDto), las interfaces/clases abstractas que definen cómo se accede a los datos (TodoDatasource y TodoRepository) y los casos de uso (GetTodos, CreateTodo, GetTodoById, UpdateTodo, DeleteTodo).  
- **infraestructure/** **:** Es la capa que implementa los detalles técnicos concretos. Ahí están TodoDatasourceImpl (que lee y modifica el arreglo en memoria TODOS_MOCK) y TodoRepositoryImpl (que delega en el datasource).  
- **presentation/** **:** Es la puerta de entrada desde la web. TodoRoutes define las rutas HTTP y middlewares, mientras que TodoController recibe req y res de Express, arma los DTOs, llama al caso de uso correspondiente y devuelve la respuesta JSON o pasa el error a next.  
**¿Por qué el dominio no debe depender de Express ni de la base de datos?**  
   
 Porque tanto el framework web (Express) como la base de datos (en memoria hoy, PostgreSQL o MongoDB mañana) son herramientas externas que pueden cambiar. Si el dominio no sabe nada de Express ni de SQL/NoSQL, las reglas de negocio se mantienen estables, son mucho más fáciles de probar con tests unitarios rápidos y podemos cambiar de base de datos o framework sin tener que reescribir la lógica principal.  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANklEQVR4nO3OQQmAABRAsSfYxZo/khWsYQLPJrCCNxG2BFtmZquOAAD4i3Ot7mr/egIAwGvXA4qjBdKlX6OKAAAAAElFTkSuQmCC)  
**3. Diseño modular, cohesión y acoplamiento.** Analiza el feature todos. ¿Qué tan cohesivo es? ¿Qué tan acoplado está al feature auth o a shared? Propón una mejora para aumentar la cohesión y reducir el acoplamiento.  
El feature todos tiene una **cohesión bastante alta**: cada archivo se enfoca en una sola cosa (un archivo por cada caso de uso, DTOs separados por operación, una entidad clara y un controlador directo).  
Respecto al acoplamiento:  
- Con **shared**, el acoplamiento es bajo y sano, ya que solo reutiliza contratos genéricos como CoreDto, PaginationDto y PaginationResponseEntity.  
- Con **auth**, en cambio, sí existe un  **acoplamiento directo innecesario** en src/features/todos/presentation/routes.ts, donde TodoRoutes importa e instancia manualmente AuthDatasourceImpl, AuthRepositoryImpl y AuthMiddleware desde ../../auth. Eso obliga a todos a conocer detalles internos de infraestructura de auth.  
**Mejora propuesta:** En lugar de que TodoRoutes construya toda la cadena de dependencias de auth, AppRoutes (src/routes.ts) o un Composition Root debería instanciar AuthMiddleware una sola vez e inyectarlo por parámetro en TodoRoutes.routes(authMiddleware). Así todos solo recibe el middleware de protección sin acoplarse a AuthDatasourceImpl.  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OYQ1AABSAwY8JoIGqr4Z6Eoiggn9mu0twy8wc1RkAAH9xbdVa7V9PAAB47X4A9C4EIsmYmgsAAAAASUVORK5CYII=)  
**4. Interfaces, contratos y dependencias.** Encuentra una interfaz en domain/repositories o domain/datasources. Explica qué contrato define y por qué es útil que exista, en lugar de usar directamente local.datasource.impl.ts.  
En src/features/todos/domain/datasources/datasource.ts se encuentra la clase abstracta TodoDatasource, que actúa como contrato:  
export abstract class TodoDatasource {  
     abstract create(createDto: CreateTodoDto): Promise<TodoEntity>;  
     abstract getAll(pagination: PaginationDto): Promise<PaginationResponseEntity<TodoEntity[]>>;  
     abstract getById(getByIdDto: GetTodoByIdDto): Promise<TodoEntity>;  
     abstract update(updateDto: UpdateTodoDto): Promise<TodoEntity>;  
     abstract delete(getByIdDto: GetTodoByIdDto): Promise<TodoEntity>;  
 }  
   
Lo mismo ocurre con TodoRepository en src/features/todos/domain/repositories/respository.ts.  
Este contrato define **qué** operaciones necesita el negocio (crear, listar paginado, buscar por ID, actualizar y eliminar) y qué tipos de entrada y salida manejan, pero oculta por completo  **cómo** se guardan los datos. Si usáramos directamente TodoDatasourceImpl, los casos de uso quedarían atados al arreglo en memoria TODOS_MOCK: no podríamos sustituirlo fácilmente por una base de datos real ni hacer pruebas unitarias limpias usando mocks de TodoRepository o TodoDatasource.  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANklEQVR4nO3OYQ1AABSAwc8mi5wvkwZyCKCAACr4Z7a7BLfMzFYdAQDwF+da3dX+9QQAgNeuB6feBdUJcyS2AAAAAElFTkSuQmCC)  
**5. Arquitectura por capas y Clean Architecture.** Dibuja un diagrama de las capas del proyecto. Explica la regla de dependencia: ¿hacia dónde apuntan las dependencias? ¿Por qué el dominio es el centro?  
flowchart TB  
     P["Presentation (Routes, Controller, Middlewares - Express)"] --> D["Domain (Entities, DTOs, Use Cases, Repository/Datasource Interfaces)"]  
     I["Infrastructure (DatasourceImpl, RepositoryImpl)"] --> D  
     P -.->|instancia e inyecta en routes.ts| I  
     D --> C["Core / Shared (AppError, Constants, CoreDto, PaginationDto)"]  
   
**Regla de dependencia:**  
   
 Todas las dependencias del código fuente deben apuntar **hacia adentro**, es decir, hacia el  **Dominio**. Tanto Presentation (controladores y rutas) como Infrastructure (datasources y repositorios concretos) conocen e importan elementos de Domain, pero Domain jamás importa nada de Express ni de TodoDatasourceImpl.  
**¿Por qué el dominio es el centro?**  
   
 Porque en el dominio están las entidades y reglas de negocio que le dan sentido a la aplicación. Es la parte más valiosa y estable del sistema; al ponerlo en el centro, protegemos esa lógica de cambios tecnológicos externos (como cambiar de base de datos o de librería HTTP).  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANUlEQVR4nO3OYQ1AABSAwc9oIICqL4Z8Ikiggn9mu0twy8wc1RkAAH9xbdVa7V9PAAB47X4AB7UEJ1Wll+oAAAAASUVORK5CYII=)  
**6. Arquitectura hexagonal y Ports & Adapters.** Identifica en el código un puerto (interfaz de domain) y un adaptador (infrastructure/local.datasource.impl.ts o repository.impl.ts). Explica cómo se conectan. ¿Qué ventaja aporta esto si mañana quisieras cambiar la base de datos en memoria por PostgreSQL?  
- **Puerto (Port):**TodoDatasource (en src/features/todos/domain/datasources/datasource.ts) o TodoRepository (en src/features/todos/domain/repositories/respository.ts). Representan la interfaz que el dominio necesita para persistir y consultar tareas.  
- **Adaptador (Adapter):**TodoDatasourceImpl (en src/features/todos/infraestructure/local.datasource.impl.ts) y TodoRepositoryImpl (repository.impl.ts), que implementan esos contratos usando el arreglo TODOS_MOCK.  
- **Cómo se conectan:** En TodoRoutes.routes (src/features/todos/presentation/routes.ts) se crea la instancia concreta new TodoDatasourceImpl(), se le pasa al repositorio new TodoRepositoryImpl(datasource), y este último se inyecta en new TodoController(repository).  
**Ventaja al cambiar a PostgreSQL:**  
   
 Si mañana queremos migrar a PostgreSQL (usando pg, Prisma o TypeORM), solo tenemos que crear un nuevo adaptador (por ejemplo PostgresTodoDatasourceImpl implements TodoDatasource) y cambiar una única línea donde se instancia en TodoRoutes.routes. Ni TodoController, ni los casos de uso (GetTodos, CreateTodo, etc.), ni los DTOs tendrían que tocarse.  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANklEQVR4nO3OQQmAABRAsSfYxZo/jVEMYQLPJrCCNxG2BFtmZquOAAD4i3Ot7mr/egIAwGvXA4rLBc059ysnAAAAAElFTkSuQmCC)  
**7. Dirección de dependencias.** ¿El proyecto cumple con la regla de que las dependencias apuntan hacia adentro? Busca un ejemplo donde se vea claramente y otro donde podría mejorarse.  
En términos generales sí la cumple, especialmente dentro de la lógica de negocio, aunque hay puntos concretos que se pueden pulir:  
- **Donde se cumple claramente:** En src/features/todos/domain/usecases/getAll.usecase.ts, la clase GetTodos solo depende de la abstracción TodoRepository, TodoEntity y los tipos de shared/domain (PaginationDto, PaginationResponseEntity). No hay ninguna referencia a Express ni a TodoDatasourceImpl.  
- **Donde podría mejorarse:**  
  1. En src/features/todos/presentation/routes.ts, el módulo todos importa directamente clases de infraestructura de otro módulo (AuthDatasourceImpl y AuthRepositoryImpl de auth), generando acoplamiento cruzado entre features.  
  2. En src/features/auth/infraestructure/local.datasource.impl.ts, el datasource de persistencia también se encarga de hashear contraseñas (basicEncript) y firmar tokens (basicJWT), mezclando persistencia con lógica de aplicación/seguridad. Además, las entidades y DTOs del dominio importan AppError desde src/core, lo que acopla el dominio a una clase de error HTTP (statusCode).  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANElEQVR4nO3OQQmAABRAsad4EEtY9QcxnUms4E2ELcGWmTmrKwAA/uLeqrU6vp4AAPDa/gDzXgM37EF77AAAAABJRU5ErkJggg==)  
**8. Principios SOLID.** Para cada principio (S, O, L, I, D), encuentra un ejemplo en el código donde se aplique correctamente y otro donde se pueda mejorar. Justifica.  
- **S — Single Responsibility Principle (Responsabilidad Única):**  
  - *Bien aplicado:* Los casos de uso en src/features/todos/domain/usecases/ (GetTodos, CreateTodo, UpdateTodo, DeleteTodo, GetTodoById). Cada clase tiene una sola razón de cambio: ejecutar una operación puntual.  
  - *Por mejorar:*AuthDatasourceImpl (src/features/auth/infraestructure/local.datasource.impl.ts) hace demasiadas cosas a la vez: manipula USERS_MOCK, hashea contraseñas con basicEncript, genera tokens JWT con basicJWT y construye la entidad AuthEntity.  
- **O — Open/Closed Principle (Abierto/Cerrado):**  
  - *Bien aplicado:* El contrato CoreDto<T> (src/features/shared/domain/dtos/core.dto.ts) y la abstracción TodoDatasource permiten agregar nuevos DTOs o nuevas implementaciones de almacenamiento sin modificar el código existente.  
  - *Por mejorar:* En el proyecto original, TodoDatasourceImpl.getAll tenía una lógica cerrada que devolvía todos los elementos sin aceptar criterios extensibles de filtrado (algo que justamente se corrige en el Módulo 3 usando TodoFilterStrategy).  
- **L — Liskov Substitution Principle (Sustitución de Liskov):**  
  - *Bien aplicado:*TodoRepositoryImpl implementa TodoRepository y TodoDatasourceImpl implementa TodoDatasource; cualquier nueva implementación que respete esas firmas puede reemplazarlas sin que TodoController o los casos de uso fallen.  
  - *Por mejorar:* Las interfaces TodoDatasource y TodoRepository no documentan ni tipan qué errores de dominio pueden lanzar; si un nuevo datasource lanzara excepciones genéricas en lugar de AppError, ErrorMiddleware respondería 500 Internal Server Error en vez de 404 o 400.  
- **I — Interface Segregation Principle (Segregación de Interfaces):**  
  - *Bien aplicado:* Las interfaces de los casos de uso (GetTodosUseCase, CreateTodoUseCase, etc.) son mínimas y exponen únicamente el método execute.  
  - *Por mejorar:*TodoDatasource y TodoRepository agrupan las 5 operaciones CRUD en una sola interfaz. Si un servicio solo necesitara leer tareas (por ejemplo un reporte), estaría obligado a depender de métodos de escritura (create, update, delete).  
- **D — Dependency Inversion Principle (Inversión de Dependencias):**  
  - *Bien aplicado:*TodoController y todos los casos de uso reciben TodoRepository (la abstracción) por constructor, nunca TodoRepositoryImpl ni TodoDatasourceImpl.  
  - *Por mejorar:* En TodoRoutes.routes (src/features/todos/presentation/routes.ts) y AuthRoutes.routes, las rutas instancian directamente las clases concretas (new TodoDatasourceImpl(), new AuthDatasourceImpl()), en lugar de recibir las dependencias ya armadas desde un Composition Root central.  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANElEQVR4nO3OQQmAABRAsad4EEtY9QcxnUms4E2ELcGWmTmrKwAA/uLeqrU6vp4AAPDa/gDzXgM37EF77AAAAABJRU5ErkJggg==)  
**9. Patrones: Repository, Strategy, Factory, Adapter y Dependency Injection.**  
- **¿Dónde se usa el Repository Pattern?**  
   
 Se usa en TodoRepository / TodoRepositoryImpl (src/features/todos/domain/repositories/respository.ts y src/features/todos/infraestructure/repository.impl.ts) y en AuthRepository / AuthRepositoryImpl (src/features/auth/). Actúan como capa intermedia entre los casos de uso y los datasources.  
- **¿Hay algún Strategy o Factory en el proyecto? Si no, propón cómo agregarías uno para validar tareas (por ejemplo ** **TaskValidatorStrategy** **).**  
   
 En el código base original **no había** un patrón Strategy implementado (aunque sí existen métodos estáticos tipo factory como AppError.badRequest(...) o TodoEntity.fromJson(...)). Para validar tareas con Strategy, se podría definir una interfaz TaskValidatorStrategy con un método validate(dto: CreateTodoDto): ValidationType[] y tener estrategias independientes como RequiredTextValidator o MaxTextLengthValidator, ejecutándolas en cadena dentro de un validador compuesto. De forma similar, en el Módulo 3 se implementó TodoFilterStrategy junto con TodoFilterStrategyFactory para filtrar tareas por estado completed.  
- **¿Dónde se usa Adapter?**  
   
 Principalmente en src/core/config/:  
  - envs.adapter.ts adapta dotenv y env-var para leer variables de entorno.  
  - jwt.adapter.ts (basicJWT) envuelve el módulo nativo crypto para firmar y verificar tokens JWT.  
  - encrypt.adapter.ts (basicEncript) adapta crypto para hashear y comparar contraseñas.  
- **¿Cómo se inyectan las dependencias en ** **presentation/routes.ts** **? Explica el mecanismo (manual, contenedor, etc.).**  
   
 Se usa **inyección de dependencias manual por constructor** (sin ningún contenedor IoC externo como Inversify o TSyringe). Dentro del método estático TodoRoutes.routes (y AuthRoutes.routes) se instancian las clases en orden y se pasan por constructor:  
 TodoDatasourceImpl → TodoRepositoryImpl(datasource) → TodoController(repository).  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANklEQVR4nO3OMQ2AABAAsSNBCkJfFEIwwIgHRiywEZJWQZeZ2ao9AAD+4lyruzq+ngAA8Nr1AOHsBegrsOrIAAAAAElFTkSuQmCC)  
**10. Code smells y refactoring.** Encuentra al menos 2 code smells en el proyecto (métodos largos, clases con múltiples responsabilidades, duplicación entre auth y todos, etc.). Propón una refactorización concreta para cada uno.  
1. **Duplicación y mezcla de responsabilidades en ** **AuthDatasourceImpl** ** (** **src/features/auth/infraestructure/local.datasource.impl.ts** **):**  
  - *Problema:* Tanto register como login repiten la misma lógica para quitar el password con UserEntity.fromJson(...), generar el JWT con basicJWT.generateToken({ id }) y construir new AuthEntity(rest, token). Además, el datasource está haciendo hashing y generación de tokens cuando su única tarea debería ser acceder a los datos.  
  - *Refactorización concreta:* Extraer un helper privado buildAuthEntity(user) para eliminar la duplicación inmediata, o idealmente mover el hashing y la firma del JWT a los casos de uso (RegisterUser y LoginUser) inyectando adaptadores de encriptación y JWT.  
2. **Estado global mutable y generación frágil de IDs en ** **local.datasource.impl.ts** ** (** **todos** ** y ** **auth** **):**  
  - *Problema:* Tanto TODOS_MOCK como USERS_MOCK son arreglos globales a nivel de módulo, lo que hace que diferentes instancias o tests compartan y muten el mismo estado. Sumado a eso, calcular el nuevo ID con TODOS_MOCK.length + ONE en create() puede generar IDs repetidos si antes se eliminó un elemento con delete().  
  - *Refactorización concreta:* Mover TODOS_MOCK y USERS_MOCK como propiedades privadas dentro de cada clase datasource (inicializadas en el constructor) y llevar un contador incremental (private nextId = ...) en lugar de depender de .length + 1.  
3. **Typos en nombres de carpetas y archivos (** **infraestructure** ** y ** **respository.ts** **):**  
  - *Problema:* En todos y auth la carpeta está escrita como infraestructure y el archivo de repositorio en todos como respository.ts.  
  - *Refactorización concreta:* Renombrarlos a infrastructure y repository.ts actualizando los imports y archivos barril (index.ts).  
![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnEAAAACCAYAAAA3pIp+AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAANklEQVR4nO3OMQ2AABAAsSNBACPq8MH2NpGACyywEZJWQZeZ2aszAAD+4l6rrTq+ngAA8Nr1AL/KBEe6dElaAAAAAElFTkSuQmCC)  
**Módulo 3 — Práctica integradora y entrega (Opción A implementada)**  
Se implementó la **Opción A**: soporte para GET /api/v1/todos?completed=true (y completed=false) aplicando el  **patrón Strategy** (+  **Factory**).  
**Resumen de cambios en el código**  
1. **TodoFilterStrategy** ** y ** **TodoFilterStrategyFactory** ** (** **src/features/todos/domain/strategies/todoFilter.strategy.ts** **):**  
  - Interfaz TodoFilterStrategy con filter(todos: TodoEntity[]): TodoEntity[].  
  - Implementaciones: AllTodosFilterStrategy, CompletedTodosFilterStrategy y PendingTodosFilterStrategy.  
  - TodoFilterStrategyFactory.create(completed?: boolean) selecciona la estrategia adecuada.  
2. **GetTodosFilterDto** ** (** **src/features/todos/domain/dtos/getAll.dto.ts** **):**  
  - Valida el parámetro completed ('true', 'false' o undefined) y lanza AppError.badRequest si recibe un valor inválido.  
3. **Integración por capas:**  
  - Actualizados TodoDatasource, TodoRepository, GetTodos, TodoRepositoryImpl, TodoDatasourceImpl y TodoController, aplicando el filtro antes de calcular la paginación (total, totalPages, nextPage, prevPage) y manteniendo compatibilidad completa con los endpoints existentes.  
4. **Tests y compilación:**  
  - Pruebas unitarias nuevas en todoFilter.strategy.test.ts y getAll.dto.test.ts, más casos nuevos en getAll.usecase.test.ts, local.datasource.impl.test.ts y routes.test.ts.  
  - Verificado con yarn build (18 suites, 71 tests pasando y compilación tsc sin errores).  
**Texto sugerido para la descripción del Pull Request**  
## ¿Qué se mejoró?  
 Se agregó el filtrado por estado `completed` en el endpoint `GET /api/v1/todos?completed=true|false` manteniendo intactos los endpoints y la paginación existentes.  
   
 ## Cambios principales  
 - Creación de `TodoFilterStrategy` (`AllTodosFilterStrategy`, `CompletedTodosFilterStrategy`, `PendingTodosFilterStrategy`) y `TodoFilterStrategyFactory` en `src/features/todos/domain/strategies/`.  
 - Creación de `GetTodosFilterDto` para validar el query param `completed`.  
 - Actualización de `GetTodos`, `TodoRepository`, `TodoDatasource`, `TodoDatasourceImpl` y `TodoController`.  
 - Nuevas pruebas unitarias y de integración con Jest y Supertest.  
   
 ## Conceptos aplicados  
 - Clean Architecture (regla de dependencia hacia el dominio).  
 - Principios SOLID (Open/Closed y Single Responsibility mediante estrategias intercambiables).  
 - Patrones Strategy, Factory, Repository y DTO.  
   
 ## Verificación  
 - `yarn test` (71/71 tests pasando).  
 - `yarn build` (compilación TypeScript sin errores).  
   
