# Multistack

A programming reference that compares the same concept side by side in **Java, Kotlin, TypeScript, Dart, Swift and Python**, from variables to design patterns and concurrency.

Live site: <https://multistack.fadiwilliam.com>

## Topics

- **Basics**: variables, types, comments, operators, control flow, functions
- **Object-Oriented Programming**: classes, inheritance, interfaces, polymorphism, equality
- **Data Structures & Algorithms**: Big O, collections, trees, graphs, recursion, sorting, searching
- **Design Patterns**: creational, structural and behavioral patterns
- **Concurrency**: threads, synchronization, concurrent collections, async programming

## Features

- **Synced language tabs**: pick a language once and every example on the site follows; the choice is remembered.
- **Compare two**: read two languages side by side.
- **Search** across every page, code included (<kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>K</kbd>).
- **Export as Agent Skill**: download a page, a track or the whole site as a `SKILL.md` folder for Claude and other AI agents, limited to the languages you choose.
- `llms.txt`, `llms-full.txt` and per-page Markdown for AI tools.
- Light and dark themes, responsive down to phone width.

## Local development

Requires Node.js 22+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm start          # serve ./out locally
npm run types:check
```

## Writing content

Pages live in `content/docs/<track>/<page>.mdx`. A track can group pages in a subfolder with an `index.mdx` overview, as Design Patterns does (`design-patterns/creational/singleton.mdx`). Each folder's `meta.json` sets its title and page order.

Show the same code in several languages with `<CodeTabs>`. Leave a blank line around the code fence:

````mdx
<CodeTabs>
<CodeTab lang="java">

```java
final var name = "Fadi";
```

</CodeTab>
<CodeTab lang="kotlin">

```kotlin
val name = "Fadi"
```

</CodeTab>
</CodeTabs>
````

Supported `lang` values: `java`, `kotlin`, `typescript`, `dart`, `swift`, `python`.

Diagrams use Mermaid:

```mdx
<Mermaid chart={"graph TD\n  A[Start] --> B[End]"} />
```

## Stack

[Next.js](https://nextjs.org) (static export) with [Fumadocs](https://fumadocs.dev), deployed to GitHub Pages by `.github/workflows/deploy.yml`. Old MkDocs URLs such as `/1_basics/variable_declaration/` redirect to their new pages.

## License

Content is licensed under [CC BY 4.0](LICENSE): you're free to share and adapt it with attribution.
