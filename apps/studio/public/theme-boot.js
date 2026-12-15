// Applies a stored theme choice before the first paint, so the page never flashes the other
// theme. Kept tiny and classic: the content security policy allows no inline scripts.
// The studio keeps it in step afterwards (src/design/theme.ts).
try {
  var choice = localStorage.getItem("tramaloom.theme");
  if (choice === "light" || choice === "dark") document.documentElement.dataset.theme = choice;
} catch (e) {
  // Blocked storage: follow the system.
}
