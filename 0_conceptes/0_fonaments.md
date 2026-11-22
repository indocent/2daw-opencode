# 0. Fonaments

### Agents, models i harness (arnès)

El model és el LLM. L'agent és un perfil que combina un model, un system prompt, permisos i eines. L'arnès és el programa que executa el bucle de l'agent i aplica els permisos. Tria el model per capacitat i cost, i l'agent per comportament i barreres de seguretat. La seguretat no s'ha de basar tan sols en el text del prompt.

### Bucle de l'agent, crides d'eines i context

L'agent alterna entre el raonament del model i les crides d'eines (read, grep, edit, shell). Els resultats s'afegeixen al context i el bucle es repeteix fins que la tasca acaba o s'assoleix el límit de passos configurat (`steps`), si n'hi ha. Cada resultat consumeix context, de manera que les sessions llargues es degraden i finalment es compacten. Intenta definir una única tasca per sessió, assenyala els fitxers exactes i reinicia quan l'agent es repeteixi o oblidi instruccions anteriors. Mentre l'agent treballa, `Esc` interromp la sessió. `Enter` redirigeix la sessió activa; `Ctrl+X` i tot seguit `Enter` encua el prompt per al següent pas.

### Instal·lar i iniciar OpenCode

Instal·la amb `curl -fsSL https://opencode.ai/v2/install | bash` o amb el gestor de paquets que prefereixis. Inicia'l a l'arrel del repositori amb `opencode`. L'arnès treballa sobre el teu directori de treball real, així que fes commit o stash abans. Comprova amb `git status` que no hi ha canvis pendents abans de deixar l'agent editar.

### Escriure el prompt d'una tasca

Indica l'objectiu, les restriccions i els criteris d'acceptació; anomena els fitxers rellevants i l'ordre que demostra l'èxit. Fes servir `@path` per adjuntar context i `Shift+Enter` per als salts de línia. Demana primer un pla en canvis de diversos fitxers, i exigeix tests o la sortida del linter (eina que revisa el codi) com a evidència en lloc d'acceptar un «fet».

### Revisar els diffs i aprovar permisos

Cada edició i cada ordre de shell és una crida d'eina que pots inspeccionar, i els diffs són la prova real: llegeix-los abans de continuar. Atenció: per defecte, OpenCode permet gairebé tot (shell, edicions i accés fora del projecte); l'única petició de sèrie és la lectura de `.env`. Si vols que les accions sensibles demanin aprovació, configura-ho explícitament amb `permissions` (`shell: "*"` → `ask`, `external_directory: "*"` → `ask`, i `read: "*.env"` → `deny`, per exemple). No ho aprovis tot indiscriminadament: denega l'accés a secrets, revisa l'accés a fitxers fora del repositori i executa `git diff` després de cada pas substancial.

### Sessions, desfer, instantànies i worktrees

Les sessions mantenen contextos de conversa separats; `/new` n'inicia una i `/sessions` en reobre una. `/undo` reverteix l'últim missatge d'usuari i la feina que el va seguir, i torna el prompt al compositor; `/redo` cancel·la la reversió. Les instantànies requereixen un repositori Git, cobreixen només el directori actiu de la sessió i es fan amb el millor esforç possible; sense Git, `/undo` encara pot revertir la conversa, però no els fitxers. Fes commit abans de canvis de risc: les instantànies són una comoditat, no una còpia de seguretat.

Per treballar en paral·lel sobre el mateix repositori, OpenCode V2 pot crear worktrees: cada sessió treballa en el seu propi directori i la seva pròpia branca, de manera que diverses instàncies no es trepitgen. També ho pots fer manualment amb `git worktree`.

### Referències @ a fitxers i ordres de barra

`@` permet adjuntar un fitxer concret (i fins i tot un rang de línies, `@src/auth.ts#20-45`). `/` mostra les ordres integrades (`/new`, `/sessions`, `/models`, `/agents`, `/undo`, `/redo`, `/btw`); `!` a l'inici d'un prompt buit entra en mode shell i executa l'ordre en la sessió. Adjunta fitxers exactes en lloc de descriure'ls, i fes servir `/btw` per a preguntes laterals: la resposta no s'afegeix a la conversa i no contamina el context de la tasca.

### Els agents Build i Plan

**Build** és l'agent per defecte i pot editar fitxers i executar ordres de shell, subjectes als permisos configurats. **Plan** explora i dissenya sense editar els fitxers normals del projecte; si li ho demanes, pot escriure fitxers de pla a `~/.opencode/plan`. Canvia amb `/agents` o `Shift+Tab`. Fes servir **Plan** per a canvis desconeguts o d'alt risc, revisa'n el pla i després canvia a **Build** per executar-lo.
