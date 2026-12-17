# Hörprobe: Alex' eigene Überarbeitung (Code Factory, Teil 1)

Stand 16.12.2026 (Issue #102). Claude hatte einen Entwurf geschrieben, Alex hat ihn selbst
überarbeitet und Schreibfehler sowie KI-Slop entfernt. Das hier ist **seine** Fassung im
Wortlaut. Sie zeigt Ton, Satzfluss und was er streicht. Die daraus gelernten Regeln stehen in
[`schreibstil.md`](schreibstil.md) unter „Gelernt aus Alex' Überarbeitung“.

Nicht nachahmen: die Tippfehler im Original („so viele Aufträge das die CPU“ statt „dass“,
„eine unabhängiger Prüfer(in) die“). Die Zahl „max. 80 %“ stimmt nicht mit dem Factory-Repo
überein, dort sind es 70 %. Format und Überschriftenebenen richten sich nach `SKILL.md`.

---

Meine eigene Code Factory: "Durch Entscheidungen zum Produkt"

Warum ich eine Factory wollte

Ich habe mehr Ideen als Zeit. Wenn man mehr Ideen als Zeit hat, bekommt man nichts auf den Boden. Eine Idee soll Leute Future Ready machen, eine andere soll Unternehmen helfen, Standards zu etablieren, und eine dritte hat mit Security (siehe den vorherigen Artikel) zu tun. Dazu kommt ein ganz eigenes Projekt, eine Fitness-App, die nur aus den Funktionen besteht, die ich wirklich brauche.

Wie ich das alles weiterbringen sollte, wusste ich lange nicht. Es waren einfach zu viele Ideen auf einmal. Genau in dieser Phase gab mir ein Freund den Tipp, mich über Code Factories schlau zu machen. Das Potenzial habe ich schon beim ersten Lauf gemerkt, obwohl der Prozess vor ein paar Wochen noch längst nicht so durchdacht war wie heute. Alle Komponenten spielten zusammen, und plötzlich war möglich, was vorher an meiner Zeit gescheitert ist.

Für die Factory hatte ich von Anfang an einen einfachen Maßstab. Ich will nur dort eingreifen müssen, wo ich Entscheidungen treffen, oder eine Abnahme abnicken muss. Alles andere soll ohne mich laufen, und zwar so, dass ich jeden Schritt später nachvollziehen kann.

Vierzehn Schritte, feste Rollen

Die Ailex Code Factory ist ein Ablauf aus vierzehn Schritten. Fünf davon sind einfache Skripte. Die Skripte haben den Vorteil, dass sie fixen Regeln folgen und keine Token verbrennen. In den übrigen Steps arbeitet je ein Agent mit fester Rolle und LLM, vom Erstellen der Spec zum Prüfen der Spec, über das Zerlegen in Tickets und den Bau bis zu mehreren Prüfern. Die Agenten laufen in Paseo, einer Umgebung für Coding-Agenten auf meinem Server, Issues, Code, Pull Requests und CI liegen auf GitHub. Weil die CPU meines Servers nicht mehr hergibt, nimmt sich die Factory immer nur so viele Aufträge das die CPU max. 80% ausgelastet ist.

Ein Auftrag, fünf Entscheidungen

Es beginnt immer mit meiner ersten Entscheidung, nämlich was gebaut wird. Ein neues Feature kläre ich vorher mit einem Agenten, der mich mit dem Skill /grill-with-docs von Matt Pocock so lange ausfragt, bis die Anforderung steht. Danach macht /to-spec daraus ein Spec-Issue. Für einen kleinen Fehler reicht ein normales Issue, in dem steht, was falsch ist und was stattdessen passieren soll. In beiden Fällen ist dieser Text der Vertrag, und kein Agent darf ihn ändern.

Für die zweite Entscheidung meldet sich die Factory nur, wenn sie nicht weiterkommt. Das passiert, wenn ein Agent eine Rückfrage hat oder Root (Hermes Agent), eine unabhängiger Prüfer(in) die auf Security trainiert wurde, noch vor dem Bau fehlende Sicherheitsanforderungen in der Spec findet. Dann steht die Frage im Issue, und der Lauf wartet, bis ich antworte.

Danach wird gebaut und geprüft. Fällt der Code bei einer Prüfung durch, bessert der Entwickler-Agent nach. Im neuen Playbook hat er dafür fünf Runden pro Prüfung. Danach hält der Lauf an, und ich entscheide, ob weitere Runden Sinn machen.

Die vierte Entscheidung ist die wichtigste. Ist alles grün, landet der Pull Request bei mir, und mergen darf nur ich. Auch Auto-Merge ist für die Agenten tabu.

Nach dem Lauf schaut ein Agent mit dem /Retro-Skill zurück und sammelt welche Agentfiles, Skills oder Prozessschritte verbessert werden könnten. Jeder Vorschlag landet als eigenes Issue in Github.

Die Verwaltung drumherum läuft ohne mich. Die Agenten setzen Labels, kommentieren und schließen Issues, und eine GitHub Action pflegt das Board. Zugewiesen wird mir ein Issue nur, wenn ich etwas entscheiden oder liefern muss.

Entscheiden heißt nicht abnicken

Fünf Entscheidungen klingen nach wenig Arbeit. Gefährlich wird es, sobald das Freigeben zur Gewohnheit wird und ich nur noch nicke. Deshalb liegen bei jedem Pull Request, der bei mir ankommt, alle Nachweise schon bereit.

Lint, Typecheck, Tests und Build müssen grün sein, damit ein Pull Request seine eigenen Prüfungen nicht aufweichen kann. Ein Reviewer-Agent hat den Diff gelesen, und die Abnahme hat jedes Akzeptanzkriterium im Code, in den Tests und im Browser nachgeprüft. Konflikte mit Main hat die Factory vorher selbst gelöst.

Beim Mergen lese ich die Beschreibung des Pull Requests und prüfe, ob die Requirements eingehalten wurden. Gibt es Screenshots, schaue ich sie mir an, sonst merge ich. Das klingt mutig, ist aber abgesichert, denn jeder Merge landet zuerst auf einer Devstage und erst danach in der Produktion. Geht auf der Devstage etwas schief, lasse ich es ändern.

Überzeugt mich ein Ergebnis gar nicht, schließe ich den Pull Request ohne Merge, und der Lauf endet dort.

Leitplanken: Drei Regeln ohne Ausnahme

Damit die Nachweise etwas wert sind, gelten in der Factory drei Regeln ohne Ausnahme.

- Nur ich merge.
- Genauso streng trenne ich Bau und Prüfung. Prüfende Agenten schreiben keinen Code, committen nichts und pushen nichts.
- Außerdem laufen Review-, Prüfer Agents und Hermes Agent standardmäßig auf einer anderen Modellfamilie als der Entwickler-Agent, damit kein Modell seine eigene Arbeit absegnet.

Rückfragen an mich werden in einem entsprechend gelabelten Issue gestellt.

Auf Regeln allein verlasse ich mich aber nicht, deshalb begrenze ich über GitHub-Token zusätzlich was die Agenten dürfen. Erlaubt ist Code, Issues und Pull Requests bearbeiten. Jedoch dürfen sie weder an die Repo-Verwaltung noch an die Workflow-Dateien heran. Den Schutz von Main und die CI kann also kein Agent verändern.

Skripte: Warten ohne Tokens

Nicht jeder Schritt braucht KI. Die fünf Skripte kümmern sich etwa um die Übernahme eines Issues, die Checks und das Warten auf meinen Merge. Sie verbrauchen keine Tokens, verhalten sich jedes Mal gleich, und kein Text in einem Issue kann den Auftrag ändern.

Das Skript schaut 20 Tage, ob gemergt wurde. Ein Agent würde dafür jedes Mal Tokens verbrauchen.

Vom Shell-Skript zur Karte

Bisher steuert ein Shell-Skript die Factory. Angestoßen von einem Poller, der regelmäßig nach Issues mit dem Label "factory" sucht. Welcher Schritt gerade läuft, warum ein Lauf zurückspringt oder wo er wartet, müsste ich mir aus Labels, Kommentaren und Logs zusammensuchen. Wenn ich nur noch entscheiden soll, muss ich aber auf einen Blick sehen, wo ich gebraucht werde.

Deshalb setze ich noch Playbook für Paseo ein. Das Plugin paseo-playbooks zeigt den ganzen Ablauf als Karte, mit jedem Schritt und jedem Haltepunkt, an dem ich gefragt bin. Ich gebe eine Issue-Nummer ein, starte den Lauf und sehe live, wo er steht.

Das Playbook ist außerdem strenger als das alte Skript. Nach jeder Nacharbeit laufen die Checks und alle folgenden Prüfungen noch einmal. Nach fünf Runden folgt das alte Skript einer festen Regel. Je nach Prüfung läuft der Lauf ungelöst weiter, endet oder landet als „nicht bestanden“ bei mir. Im Playbook öffnet sich dort ein Haltepunkt, und ich entscheide selbst.

Mit der Factory arbeite ich schon seit mehreren Wochen und habe sie in dieser Zeit Lauf für Lauf perfektioniert. Das Playbook ist jünger. Die Grundversion gibt es seit dem 12. Dezember, einen Tag später kam das Qualitygate für Merge-Konflikte dazu, und seitdem laufen die Issues darüber. Playbook und altes Skript arbeiten nebeneinander, mit denselben Regeln und Labels.

Was das für die Zukunft bedeutet

Ich glaube 100%ig daran, dass sich die Arbeit von Developern fundamental ändert. Sie schreiben weniger Code und werden mehr Entscheidungen über Requirement, Quality und Ergebnis treffen.

Für Product Owner, oder Requirements Engineers wird die Spec damit zum wichtigsten Werkzeug, denn die Factory baut genau das, was drinsteht, und eine schwache Spec führt direkt zu einem schwachen Ergebnis. Developer werden dabei aber nicht überflüssig. Bei meinen eigenen Projekten reichen mir Nachweise, Screenshots und eine Devstage. Je größer und kritischer ein System, eine Infrastruktur ist, desto mehr Developer und architekturelles Wissen wird gebraucht.

Wenn du selbst mit Agenten arbeiten willst, fang deshalb nicht beim Werkzeug an. Leg zuerst fest, an welchen Stellen du entscheiden willst und bau den Ablauf erst danach drumherum.

In den nächsten sechs Teilen nehme ich die Factory Stück für Stück auseinander. Es geht um die Skripte, die Architektur und die Spec als Vertrag, im Finale um eine Factory im Unternehmen.

Egal, wie viel die Agenten bis dahin noch übernehmen, am Ende jedes Laufs wartet ein Skript geduldig auf einen einzigen Klick. Der bleibt bei mir.
