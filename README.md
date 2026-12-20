# YggBlox

AI-assisted Roblox development desktop workspace with custom World Tree visual identity, dual Light/Dark Obsidian theme, Yggdrasil Explorer hierarchy, and isolated local workspace management.

**[Download Windows Installer (.exe)](https://github.com/bmttmcbl/YggBlox/releases/latest)**

## Features

- **Roblox Studio MCP Integration:** Connects directly to Roblox Studio's built-in MCP server (no external plugin required) to inspect instances, read/edit Luau scripts, and run automated playtests.
- **Yggdrasil Explorer & Execution Timeline:** Depth-guided hierarchy connectors in Explorer, unified dark/light scrollbars, and World Tree execution status nodes (`Thinking`, `Thought`, `Ran code`).
- **Multi-Provider Support:** Works with OpenCode free models, API keys, or OAuth providers.
- **3D Pipeline:** Isolated Blender tools integration with interactive GLB/FBX preview and Roblox Open Cloud upload.
- **Isolated Local Workspace:** Stores workspace files and exports separately under `~/YggBloxWorkspace` and `%LOCALAPPDATA%\yggblox`.

## Installation

### Option 1: Windows Installer (Recommended)
1. Download `YggBlox-Setup-0.16.0.exe` from the [Latest Release](https://github.com/bmttmcbl/YggBlox/releases/latest).
2. Run the installer and launch **YggBlox** from the Start Menu.
3. In Roblox Studio, enable **Assistant settings → MCP Servers → Studio as MCP server**.

### Option 2: Build from Source
Requires **Node.js 22+** and **pnpm 10+**:

```bash
git clone https://github.com/bmttmcbl/YggBlox.git
cd YggBlox
pnpm install
pnpm typecheck
pnpm package
```

## License

Licensed under the [MIT License](./LICENSE).