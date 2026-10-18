# 1. Fonaments

### Agents, models i harness (arnès)

El model és el LLM. L'agent és un perfil que combina un model, un system prompt, permisos i eines. L'arnès és el programa que executa el bucle de l'agent i aplica els permisos. Tria el model per capacitat i cost, i l'agent per comportament i barreres de seguretat. No confiïs mai només en el text del prompt per a la seguretat.

### Bucle de l'agent, crides d'eines i context

L'agent alterna entre el raonament del model i les crides d'eines (read, grep, edit, shell). Els resultats s'afegeixen al context i el bucle es repeteix fins que la tasca acaba o s'assoleix el límit de passos. Cada resultat consumeix context, de manera que les sessions llargues es degraden i finalment es compacten. Mantén una tasca per sessió, assenyala els fitxers exactes i reinicia quan l'agent es repeteixi o oblidi instruccions anteriors.

### Instal·lar i iniciar OpenCode

Instal·la amb `curl -fsSL https://opencode.ai/v2/install | bash` o amb el teu gestor de paquets si el vols instal·lar al sistema. Inicia'l a l'arrel del repositori amb `opencode`. El harness treballa sobre el teu directori de treball real, així que fes commit o stash abans. Mantén un `git status` net abans de deixar-lo editar.

### Escriure el prompt d'una tasca

Indica l'objectiu, les restriccions i els criteris d'acceptació; anomena els fitxers rellevants i l'ordre que demostra l'èxit. Fes servir `@path` per adjuntar context i `Shift+Enter` per als salts de línia. Demana primer un pla en canvis de diversos fitxers, i exigeix tests o la sortida del linter (eina que revisa el codi) com a evidència en lloc d'acceptar un «fet».

### Revisar els diffs i aprovar permisos

Cada edició i cada ordre de shell és una crida d'eina que pots inspeccionar, i les accions sensibles demanen aprovació. Els diffs són la sortida real: llegeix-los abans de continuar. No aprovis de manera indiscriminada, denega qualsevol cosa que toqui arxius secrets (`.env` o similars) o fitxers fora del repositori, i executa `git diff` després de cada pas substancial.

### Sessions, desfer i instantànies

Les sessions mantenen contextos de conversa separats; `/new` n'inicia una i `/sessions` en reobre una. `/undo` reverteix l'últim missatge i els seus canvis de fitxers i restaura el prompt; `/redo` cancel·la la reversió. Les instantànies requereixen un repositori Git, només cobreixen el directori de la sessió i són d'esforç millor possible. Fes commit abans de treball de risc: les instantànies són una comoditat, no una còpia de seguretat.

### Referències @ a fitxers i ordres de barra

`@` permet fe referència a un fitxer concret. `/` obre les ordres integrades (`/new`, `/models`, `/agents`, `/undo`, `/btw`); `!` a l'inici d'un prompt buit executa una ordre de shell a la sessió. Adjunta fitxers exactes en lloc de descriure'ls, i fes servir `/btw` per a preguntes laterals que no haurien de contaminar el context de la tasca.

### Els agents Build i Plan

**Build** és l'agent per defecte i pot editar fitxers i executar ordres aprovades. **Plan** explora i dissenya sense editar els fitxers normals del projecte. Canvia amb `/agents` o `Shift+Tab`. Fes servir **Plan** per a canvis desconeguts o d'alt risc, revisa'n el pla i després canvia a **Build** per executar-lo. Els subagents `general` i `explore` fan recerca delegada sense embullar la sessió principal.
