# VFCOS Plugin Test Example

A tiny test plugin that registers `!plugintest` and reads its server-specific
greeting setting. It makes no external network requests and asks only for
`commands.register` and `config.read`.

## Install from GitHub

1. Create a **public** GitHub repository in your browser.
2. Upload the entire `VFCOS-Plugin-Test-Example` folder to the repository root.
   The repository should look like `VFCOS-Plugin-Test-Example/plugin.json`,
   `VFCOS-Plugin-Test-Example/config.json`, and
   `VFCOS-Plugin-Test-Example/README.md`. Do not add a `package.json` or
   `node_modules`.
3. In your Discord server, run `!plugin install owner/repository` (or paste the
   full `https://github.com/owner/repository` URL).
4. Review the requested permissions with `!plugin permissions plugin-test-example`.
   As the server owner, approve the two listed permissions:

   ```text
   !plugin permissions plugin-test-example approve commands.register config.read
   ```

5. Start it with `!plugin run plugin-test-example`.
6. Try `!plugintest`.

Expected response:

```text
Hello, your-discord-username! The plugin is running in this server.
```

You can change the greeting for this server with:

```text
!plugin configure plugin-test-example set greeting "Welcome"
```

Then run `!plugintest` again. Use `!plugin stop plugin-test-example` when
finished.

This package contains only JSON and plain-text documentation. VFCOS does not
execute plugin code.
