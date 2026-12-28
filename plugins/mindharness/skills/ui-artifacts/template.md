# HTML template

Copy this into a new `.html` file, keep the `:root` token block, and build inside `<main>`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Untitled</title>
<style>
  :root {
    color-scheme: light dark;
    --background: #ffffff; --card: #ffffff; --sidebar: #f6f8fc;
    --border: #e3e3e3; --card-border: #dadce0;
    --foreground: #1f1f1f; --muted-foreground: #5f6368; --placeholder: #80868b; --code-foreground: #a8326b;
    --primary: #1a73e8; --primary-foreground: #ffffff;
    --secondary: #e8f0fe; --secondary-foreground: #174ea6;
    --accent: #9334e6; --link: #1a73e8;
    --success: #188038; --warning: #b06000; --error: #d93025;
    --chart-1: #1a73e8; --chart-2: #e8710a; --chart-3: #188038; --chart-4: #d01884; --chart-5: #9334e6; --chart-6: #007b83;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --background: #131314; --card: #1e1f20; --sidebar: #1b1c1d;
      --border: #3c4043; --card-border: #5f6368;
      --foreground: #e3e3e3; --muted-foreground: #9aa0a6; --placeholder: #80868b; --code-foreground: #f6aea9;
      --primary: #8ab4f8; --primary-foreground: #062e6f;
      --secondary: #283142; --secondary-foreground: #d2e3fc;
      --accent: #c58af9; --link: #8ab4f8;
      --success: #81c995; --warning: #fdd663; --error: #f28b82;
      --chart-1: #8ab4f8; --chart-2: #fcad70; --chart-3: #81c995; --chart-4: #ff8bcb; --chart-5: #c58af9; --chart-6: #78d9ec;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 16px;
    background: var(--background); color: var(--foreground);
    font: 14px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  }
  a { color: var(--link); }
  .controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  .muted { color: var(--muted-foreground); font-size: 12px; }
  .divider { border: 0; border-top: 1px solid var(--border); margin: 12px 0; }
  .card { background: var(--card); border: 1px solid var(--card-border); border-radius: 12px; padding: 16px; }
  button {
    font: inherit; border-radius: 8px; padding: 6px 12px; cursor: pointer;
    background: var(--primary); color: var(--primary-foreground); border: 1px solid var(--primary);
  }
  button.secondary { background: var(--secondary); color: var(--secondary-foreground); border-color: var(--border); }
  #chart { min-height: 240px; }
</style>
</head>
<body>
<main>
  <div class="controls">
    <strong>Title</strong>
    <span class="muted">Subtitle or last updated</span>
    <span style="flex:1"></span>
    <button class="secondary" type="button">Filter</button>
    <button type="button">Action</button>
  </div>
  <hr class="divider">
  <div id="chart" class="card"></div>
</main>
</body>
</html>
```
