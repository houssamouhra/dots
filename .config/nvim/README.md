# Neovim

My Neovim setup for web development and general-purpose programming, with
[lazy.nvim](https://github.com/folke/lazy.nvim), a transparent
[Tokyo Night](https://github.com/folke/tokyonight.nvim) theme, and shared pane
navigation with tmux.

## Features

- **Plugin manager** — [lazy.nvim](https://github.com/folke/lazy.nvim)
- **Theme** — [Tokyo Night](https://github.com/folke/tokyonight.nvim) (transparent)
- **File explorer** — [Neo-tree](https://github.com/nvim-neo-tree/neo-tree.nvim) + [Oil.nvim](https://github.com/stevearc/oil.nvim)
- **Fuzzy finder** — [Telescope](https://github.com/nvim-telescope/telescope.nvim) + [fzf-native](https://github.com/nvim-telescope/telescope-fzf-native.nvim)
- **LSP** — [Mason](https://github.com/mason-org/mason.nvim) + [nvim-lspconfig](https://github.com/neovim/nvim-lspconfig)
- **Completion** — [nvim-cmp](https://github.com/hrsh7th/nvim-cmp) + [LuaSnip](https://github.com/L3MON4D3/LuaSnip) + [friendly-snippets](https://github.com/rafamadriz/friendly-snippets)
- **Formatting** — [conform.nvim](https://github.com/stevearc/conform.nvim)
- **Linting** — [nvim-lint](https://github.com/mfussenegger/nvim-lint)
- **Git** — [Gitsigns](https://github.com/lewis6991/gitsigns.nvim) + [Diffview](https://github.com/sindrets/diffview.nvim) + [Lazygit](https://github.com/jesseduffield/lazygit)
- **Syntax** — [Treesitter](https://github.com/nvim-treesitter/nvim-treesitter)
- **Debugging** — [nvim-dap](https://github.com/mfussenegger/nvim-dap)
- **UI** — [Lualine](https://github.com/nvim-lualine/lualine.nvim), [bufferline](https://github.com/akinsho/bufferline.nvim), [Noice](https://github.com/folke/noice.nvim), [Which-Key](https://github.com/folke/which-key.nvim), [Snacks](https://github.com/folke/snacks.nvim), [Dashboard](https://github.com/nvimdev/dashboard-nvim), [mini.icons](https://github.com/nvim-mini/mini.icons)
- **Editing** — [Comment.nvim](https://github.com/numToStr/Comment.nvim), [Undotree](https://github.com/jiaoshijie/undotree), [Colorizer](https://github.com/catgoose/nvim-colorizer.lua), [indent-blankline](https://github.com/lukas-reineke/indent-blankline.nvim), and Zen mode and scratch buffers from Snacks
- **Web stack** — JavaScript, TypeScript, HTML, CSS, Vue, Tailwind, JSON, etc.
- **Other** — Lua, Python, Docker, Prisma, YAML, and more

## Requirements

### Required

- [Neovim](https://neovim.io/) ≥ 0.12
- Git, `curl`, and `tar`
- `make` for Telescope's native fzf extension and a C compiler for the extension and Treesitter parsers
- `tree-sitter-cli` ≥ 0.26.1 for the pinned Treesitter version

### Recommended

- [ripgrep](https://github.com/BurntSushi/ripgrep)
- [fd](https://github.com/sharkdp/fd)
- [lazygit](https://github.com/jesseduffield/lazygit)
- Clipboard provider (`wl-clipboard`, `xclip`, or `xsel`)
- A [Nerd Font](https://www.nerdfonts.com/) for icons

Mason manages most language servers and development tools. Install the runtimes
needed by the tools you use, such as Node.js and npm for the TypeScript language
server.

## Installation

The Neovim config lives directly in `.config/nvim/` in my
[dotfiles repo](https://github.com/houssamouhra/dots).
If you already have a Neovim config, move it aside before linking this one.

### With the rest of the dotfiles

From the root of your `dots` checkout, use [GNU Stow](https://www.gnu.org/software/stow/):

```sh
stow -nv -t "$HOME" .
stow -t "$HOME" .
```

The first command previews the changes and reports conflicts. This installs the
config at `~/.config/nvim`.

### Neovim only

On Linux, clone the dotfiles and link just the Neovim directory:

```sh
git clone https://github.com/houssamouhra/dots.git "$HOME/dots"
config_home="${XDG_CONFIG_HOME:-$HOME/.config}"
mkdir -p "$config_home"
ln -sT "$HOME/dots/.config/nvim" "$config_home/nvim"
```

If you already have a checkout, skip the clone and use its path in the `ln` command.

### First launch

Open an existing project file with `nvim`. `lazy.nvim` installs plugins on first
launch, and opening a file triggers the LSP setup. Use `:Mason` to check tool
installation and `:LspInfo` to see which servers are attached to the current buffer.

## Layout

- [`init.lua`](init.lua) bootstraps `lazy.nvim` and loads the config.
- [`lua/core/`](lua/core/) contains editor options, keymaps, and diagnostic settings.
- [`lua/plugins/`](lua/plugins/) contains plugin specs.
- [`lua/theme/`](lua/theme/) contains theme overrides.
- [`after/lsp/`](after/lsp/) contains language-server settings.
- [`lazy-lock.json`](lazy-lock.json) records plugin revisions.

## Keybindings

**Leader key:** `Space`

### General

| Key           | Action                  |
| ------------- | ----------------------- |
| `Ctrl + s`    | Save file               |
| `Ctrl + q`    | Quit                    |
| `<leader>sn`  | Save without formatting |
| `<leader>x`   | Force-close buffer      |
| `<leader>b`   | New buffer              |
| `Tab`         | Next buffer             |
| `Shift + Tab` | Previous buffer         |

### Windows & Tabs

| Key              | Action                 |
| ---------------- | ---------------------- |
| `<leader>v`      | Vertical split         |
| `<leader>h`      | Horizontal split       |
| `<leader>se`     | Equalize splits        |
| `<leader>m`      | Close all other splits |
| `<leader>xs`     | Close split            |
| `Ctrl + h/j/k/l` | Navigate windows       |
| `<leader>to`     | New tab                |
| `<leader>tx`     | Close tab              |
| `<leader>tn`     | Next tab               |
| `<leader>tp`     | Previous tab           |

### File Navigation

| Key                | Action                          |
| ------------------ | ------------------------------- |
| `Ctrl + n`         | Toggle Neo-tree                 |
| `\`                | Reveal current file in Neo-tree |
| `-`                | Open Oil                        |
| `<leader>sf`       | Find files                      |
| `<leader>sg`       | Live grep                       |
| `<leader>sw`       | Grep word under cursor          |
| `<leader><leader>` | Find buffers                    |
| `<leader>s.`       | Recent files                    |
| `<leader>/`        | Search current buffer           |

### LSP

| Key          | Action               |
| ------------ | -------------------- |
| `gd`         | Go to definition     |
| `gr`         | Find references      |
| `gI`         | Go to implementation |
| `K`          | Hover                |
| `<leader>rn` | Rename               |
| `<leader>ca` | Code action          |
| `<leader>ds` | Document symbols     |
| `<leader>ws` | Workspace symbols    |
| `<leader>th` | Toggle inlay hints   |

### Git

| Key          | Action                                       |
| ------------ | -------------------------------------------- |
| `<leader>gg` | Lazygit                                      |
| `<leader>gp` | Preview hunk                                 |
| `<leader>gt` | Toggle line blame                            |
| `<leader>dd` | Diffview                                     |
| `<leader>ds` | Diffview (staged), unless an LSP is attached |
| `<leader>dc` | Close Diffview                               |

### Editing & Utilities

| Key          | Action                           |
| ------------ | -------------------------------- |
| `Ctrl + /`   | Toggle comment                   |
| `<leader>f`  | Format buffer                    |
| `<leader>u`  | Toggle Undotree                  |
| `<leader>xx` | Trouble diagnostics              |
| `<leader>z`  | Zen Mode                         |
| `<leader>s`  | Scratch buffer                   |
| `<leader>o`  | Open current file in Zen Browser |

## Plugin Management

- `:Lazy` opens the plugin manager.
- `:Lazy update` updates plugins and rewrites `lazy-lock.json`.
- `:Lazy restore` restores plugin revisions from `lazy-lock.json`.
- `:Mason` shows language servers and tools.
- `:ConformInfo` shows formatters available for the current buffer.
