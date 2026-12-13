interface Todo { title: string; completed: boolean }

function isTodo(x: unknown): x is Todo {
 return typeof x === "object" && x !== null &&
  "title" in x && typeof x.title === "string" &&
  "completed" in x && typeof x.completed === "boolean";
}

async function laadTodo(): Promise<void> {
 const url = "https://jsonplaceholder.typicode.com/todos/1";
 const response = await fetch(url, {
  signal: AbortSignal.timeout(10000)
 });
 if (!response.ok) throw new Error(`HTTP ${response.status}`);
 const data: unknown = await response.json();
 if (!isTodo(data)) throw new Error("Ongeldig antwoord");
 console.log(data.title, data.completed);
}

try {
 await laadTodo();
} catch (fout: unknown) {
 console.error(fout instanceof Error ? fout.message : "Netwerkfout");
}