# Cherry Art

Landing page de Ana Vitória, designer gráfica. O projeto usa React, Vite, JavaScript, HTML e CSS. A cereja procedural usa Three.js, React Three Fiber e Drei. As transições usam GSAP e ScrollTrigger, a galeria usa Swiper e os ícones vêm do Lucide React. League Spartan e Poppins são carregadas pelo Google Fonts.

## Desenvolvimento

Use Node.js 22.12 ou superior.

```bash
npm install
npm run dev
```

Abra a URL indicada pelo Vite. Para compilar e conferir a versão estática localmente:

```bash
npm run build
npm run preview
```

## Atualização de conteúdo

- Os projetos estão em `src/data/projects.js`. Importe a capa e adicione uma entrada com `id` e `slug` únicos, `title`, `category`, `description`, `cover`, `alt` e `images`. Imagens extras são objetos `{ src, alt }` e aparecem na visualização expandida. A galeria segue a ordem do array.
- As imagens originais ficam em `style/images/`. Para substituir um arquivo mantendo seu nome, troque o arquivo e gere um novo build. Caso mude o caminho da arte, atualize seu import em `src/data/projects.js`. Para retrato e logo, confira os imports em `src/components/` e o favicon em `index.html`.
- Os endereços de contato e links de navegação ficam em `src/data/site.js`. As cores e fontes estão nas variáveis de `src/styles/site.css`.

## Hospedagem estática

Rode `npm install` e `npm run build`, depois publique o conteúdo de `dist/` na hospedagem estática de sua escolha. Se a plataforma compila a partir do repositório, configure `npm run build` como comando e `dist` como diretório de saída. O Vite gera caminhos relativos para permitir publicação na raiz ou em subdiretório.
