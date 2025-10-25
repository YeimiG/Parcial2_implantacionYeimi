# UNIVERSIDAD DE SONSONATE
## Asignatura: Implantación de Sistemas
### Parcial Integrador - Docker y Docker Compose

Este proyecto (`parcial-docker-integrado`) implementa una aplicación Node.js y una base de datos PostgreSQL, orquestadas completamente con Docker y Docker Compose.

---

### Datos del Estudiante

* **Nombre Completo:** Yeimi Garcia
* **Expediente:** 25898
* **Código Estudiantil:** GA22-I04-001
* **Nombre de Repositorio:** https://github.com/YeimiG/Parcial2_implantacionYeimi.git

---

##  Ejercicio 1: Servicio Base con Dockerfile

**Objetivo:** Construir un servicio Node.js funcional y contenerizado con un Dockerfile optimizado.

### Comandos de Ejecución

1.  **Construir la imagen:**
    Se construye la imagen de Docker a partir del `Dockerfile` en el directorio actual.

    ```bash
    docker build -t parcial-api .
    ```

2.  **Ejecutar el contenedor:**
    Se inicia el contenedor en modo *detached* (`-d`) y se mapea el puerto 3000.

    ```bash
    docker run -d -p 3000:3000 --name mi-api parcial-api
    ```

### Validación (Ejercicio 1)

1.  **Verificar contenedor corriendo:**
    ```bash
    docker ps
    ```

2.  **Validar endpoint `/` (Datos Personales):**
    ```bash
    curl http://localhost:3000/
    ```

3.  **Validar endpoint `/health` (Estado):**
    ```bash
    curl http://localhost:3000/health
    ```

---

##  Ejercicio 2: Persistencia con PostgresSQL y Volumen

**Objetivo:** Ampliar el proyecto agregando una base de datos PostgreSQL con persistencia de datos.

### Comandos de Ejecución

1.  **Crear el volumen nombrado:**
    ```bash
    docker volume create db_data
    ```

2.  **Ejecutar el contenedor PostgreSQL:**
    Se corre el contenedor `postgres` con las variables de entorno y se monta el volumen.

    ```bash
    docker run -d --name parcial-db \
      -e POSTGRES_USER=admin \
      -e POSTGRES_PASSWORD=12345 \
      -e POSTGRES_DB=parcial_db \
      -v db_data:/var/lib/postgresql:Z \
      -p 5432:5432 \
      postgres
    ```

3.  **Crear tabla y agregar registros:**
    Nos conectamos al contenedor y ejecutamos SQL.

    ```bash
    docker exec -it parcial-db psql -U admin -d parcial_db
    ```
    
    ```sql
    -- Dentro de psql:
    CREATE TABLE estudiantes (id SERIAL PRIMARY KEY, nombre VARCHAR(100));
    INSERT INTO estudiantes (nombre) VALUES ('Yeimi Garcia');
    SELECT * FROM estudiantes;
    \q
    ```

### Validación de Persistencia (Ejercicio 2)

Se simula un reinicio del contenedor para validar que los datos persisten.

1.  **Detener y eliminar el contenedor:**
    ```bash
    docker stop parcial-db
    docker rm parcial-db
    ```

2.  **Volver a crear el contenedor:**
    (Se usa exactamente el mismo comando `docker run` del paso 2).

    ```bash
    docker run -d --name parcial-db \
      -e POSTGRES_USER=admin \
      -e POSTGRES_PASSWORD=12345 \
      -e POSTGRES_DB=parcial_db \
      -v db_data:/var/lib/postgresql:Z \
      -p 5432:5432 \
      postgres
    ```

3.  **Verificar que los datos siguen allí:**
    ```bash
    docker exec -it parcial-db psql -U admin -d parcial_db
    ```
    
    ```sql
    -- Dentro de psql:
    SELECT * FROM estudiantes;
    ```

---

##  Ejercicio 3: Integración completa con Docker Compose

**Objetivo:** Integrar los servicios `api` y `db` en un único archivo `docker-compose.yml` con red, dependencias y *healthcheck*.

### Comandos de Ejecución

1.  **Limpiar entorno anterior:**
    ```bash
    docker stop mi-api parcial-db
    docker rm mi-api parcial-db
    ```

2.  **Iniciar el servicio de socket de Podman (Solo si se usa Podman):**
    ```bash
    systemctl --user start podman.socket
    systemctl --user enable podman.socket
    ```

3.  **Levantar el stack completo:**
    Se usa Docker Compose para construir y correr todos los servicios en segundo plano.

    ```bash
    docker compose up -d --build
    ```

### Validación (Ejercicio 3)

1.  **Verificar contenedores y *healthcheck*:**
    ```bash
    docker ps
    ```

2.  **Probar la conexión API -> DB:**
    Se prueba el nuevo endpoint `/db-test` que consulta la base de datos.

    ```bash
    curl http://localhost:3000/db-test
    ```

---

##  Evidencias

Todas las capturas de pantalla de validación para cada ejercicio se encuentran en el directorio:

`/docs/EVIDENCIAS DE LOS EJERCICIOS.pdf`
