<p align="center">
  <a href="https://www.vanchi.pro"><img src="./docs/readme/portada.webp" width="100%" alt="Empleados digitales para tu empresa. El logo de Vanchi, un sol con una luna que sonríe, se arma y guiña un ojo."></a>
</p>

<p align="center">
  El código de <a href="https://www.vanchi.pro"><b>vanchi.pro</b></a>, la web de Vanchi Corporation.<br>
  Empresa peruana de tecnología e inteligencia artificial.
</p>

<p align="center">
  <a href="https://www.vanchi.pro"><b>Ver la web</b></a> ·
  <a href="https://www.vanchi.pro/chat"><b>Probar el chat</b></a> ·
  <a href="./docs/README.md"><b>Documentación</b></a>
</p>

<h2 align="center">Un chat que dibuja tu plan</h2>

<p align="center">Cuéntale a qué te dedicas y te muestra cómo trabajaría un asistente en tu negocio.</p>

<p align="center">
  <a href="https://www.vanchi.pro/chat"><img src="./docs/readme/chat.webp" width="100%" alt="Una persona escribe que tiene una pollería y toma pedidos por WhatsApp. El chat responde con un plan en tres pasos, el tiempo y el precio."></a>
</p>

<h2 align="center">La web</h2>

<table align="center">
  <tr>
    <td width="33%"><a href="https://www.vanchi.pro"><img src="./docs/readme/inicio.webp" alt="Página de inicio"></a></td>
    <td width="33%"><a href="https://www.vanchi.pro/metodologia"><img src="./docs/readme/metodo.webp" alt="Página del método de trabajo"></a></td>
    <td width="33%"><a href="https://www.vanchi.pro/precios"><img src="./docs/readme/precios.webp" alt="Página de precios"></a></td>
  </tr>
  <tr>
    <td align="center"><b>Inicio</b></td>
    <td align="center"><b>Método</b></td>
    <td align="center"><b>Precios</b></td>
  </tr>
</table>

<h2 align="center">Cómo responde el chat</h2>

```mermaid
flowchart LR
    X[" "] ~~~ A([Tu pregunta]) --> B[Web<br/>SvelteKit]
    B --> C[Servidor<br/>Convex]
    C --> D[(Documentos<br/>de Vanchi)]
    C --> E[Modelo de IA<br/>OpenCode Go]
    D --> F([Respuesta<br/>con gráfico])
    E --> F
    F ~~~ Y[" "]
    classDef aire fill:none,stroke:none
    class X,Y aire
    classDef papel fill:#f7f2ea,stroke:#5e7a65,color:#17130f
    classDef tinta fill:#5e7a65,stroke:#5e7a65,color:#ffffff
    class B,C,D,E papel
    class A,F tinta
    linkStyle default stroke:#5e7a65
```

<p align="center">
  La IA elige el gráfico. Los precios y los plazos los pone la web, para que no se inventen.
</p>

<h2 align="center">Tecnología</h2>

<div align="center">

|     Parte      |        Con qué         |
| :------------: | :--------------------: |
|      Web       | SvelteKit 2 y Svelte 5 |
|     Diseño     |     Tailwind CSS 4     |
| Datos y agente |         Convex         |
|  Modelo de IA  |      OpenCode Go       |
|  Herramientas  |    TypeScript y Bun    |
|  Publicación   |         Vercel         |

</div>

<h2 align="center">Probarlo en tu computadora</h2>

<p align="center">Necesitas <a href="https://bun.sh">Bun</a> y una cuenta gratuita de <a href="https://convex.dev">Convex</a>.</p>

```bash
git clone https://github.com/IvanGabrielYarupaitanRivera/Vanchi.git
cd Vanchi
bun install
npx convex dev
```

<p align="center">Deja esa ventana abierta. En otra, inicia la web:</p>

```bash
bun dev
```

<p align="center">Convex pide dos claves: la del modelo de IA y la del panel. <a href="./docs/05-SETUP/ENV.md">Cómo configurarlas</a>.</p>

<details>
<summary><b>Más comandos</b></summary>

| Comando          | Para qué sirve             |
| ---------------- | -------------------------- |
| `bun run build`  | Prepara la web para subir  |
| `bun run check`  | Revisa los tipos           |
| `bun run lint`   | Revisa el formato y estilo |
| `bun run format` | Ordena el formato          |

</details>

<details>
<summary><b>Antes de tocar el código</b></summary>

- [`AGENTS.md`](./AGENTS.md): reglas para personas y agentes.
- [`CONTEXT.md`](./docs/00-GUIDE/CONTEXT.md): estructura del proyecto.
- [`DESIGN.md`](./DESIGN.md): colores, letras y espacios.
- [`POSICIONAMIENTO.md`](./docs/01-PROJECT/POSICIONAMIENTO.md): qué ofrece Vanchi.

</details>

<p align="center">
  Hecho en Huancayo, Perú, por <a href="https://github.com/IvanGabrielYarupaitanRivera"><b>Ivan Yarupaitan Rivera</b></a>.
</p>
