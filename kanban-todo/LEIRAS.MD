# Kanban TODO alkalmazás – Rövid magyarázat

Ez az alkalmazás egy **Kanban jellegű TODO rendszer**, amely Angular keretrendszerrel készült, **standalone komponensek** használatával.

## Az alkalmazás fő részei

### 1. Modell (Task)
A `Task` modell (`models/task.ts`) írja le egy feladat felépítését.  
Tartalmazza a feladat címét, státuszát (`todo`, `in-progress`, `done`), prioritását (`low`, `medium`, `high`) és az azonosítóját.  
Ez biztosítja az egységes és típusos adatkezelést az alkalmazásban.

---

### 2. Service (TasksService)
A `TasksService` felel a feladatok kezeléséért és tárolásáért.

Feladatai:
- új feladat hozzáadása
- feladat státuszának módosítása
- feladat törlése
- adatok mentése és betöltése `localStorage` segítségével

A service `singleton`, így az egész alkalmazás ugyanazt az adatállapotot használja.

---

### 3. LocalStorage használata
Az alkalmazás a feladatokat **localStorage-ben** tárolja, ezért az oldal frissítése után is megmaradnak az adatok.

- Az alkalmazás indulásakor a `TasksService` betölti a mentett adatokat.
- Minden módosítás (hozzáadás, státuszváltás, törlés) után az aktuális állapot visszamentésre kerül.
- Ez egyszerű kliensoldali perzisztenciát biztosít külső adatbázis nélkül.

---

### 4. TaskFormComponent
A `TaskFormComponent` egy űrlap, amely új feladatok létrehozására szolgál.

Funkciói:
- cím és prioritás megadása
- új feladat hozzáadása a `TasksService`-en keresztül
- kétirányú adatbinding (`ngModel`) használata

---

### 5. BoardComponent
A `BoardComponent` jeleníti meg a Kanban táblát.

Feladatai:
- feladatok megjelenítése státusz szerint (TODO / IN PROGRESS / DONE)
- feladatok mozgatása gombokkal
- feladatok törlése a DONE oszlopban
- cím szerinti keresés

A komponens a `TasksService` adatait használja, és getterekkel szűri azokat.

---

### 6. Pipe (TitleFilterPipe)
A `TitleFilterPipe` a feladatokat cím alapján szűri.  
A keresőmező értéke alapján csak azok a feladatok jelennek meg, amelyek címe tartalmazza a keresett szöveget.

---

### 7. Direktíva (PriorityBadgeDirective)
A `PriorityBadgeDirective` egy attribútum direktíva, amely a feladat prioritása alapján CSS osztályokat ad az elemhez.

- low → zöld
- medium → narancs
- high → piros

A direktíva a DOM módosítását Angular-barát módon, `Renderer2` segítségével végzi.

---

### 8. Megjelenés és reszponzivitás
Az alkalmazás megjelenése CSS Grid segítségével reszponzív:
- kisebb képernyőn az oszlopok egymás alatt jelennek meg
- nagyobb képernyőn egymás mellett

---

## Összegzés
Az alkalmazás bemutatja az Angular alapvető fogalmait:
- standalone komponensek
- service és dependency injection
- pipe és direktíva használata
- eseménykezelés
- kétirányú adatbinding
- kliensoldali adatperzisztencia

A projekt egy jól strukturált, működő Kanban TODO alkalmazás.
