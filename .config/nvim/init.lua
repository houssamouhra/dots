vim.loader.enable()

vim.g.mapleader = ' '

-- options
vim.o.number = true
vim.o.relativenumber = true
vim.o.signcolumn = 'yes'
vim.o.showmode = false
vim.o.mouse = ""
vim.o.scrolloff = 4
vim.o.wrap = false
vim.o.tabstop = 4
vim.o.shiftwidth = 4
vim.o.expandtab = true
vim.o.ignorecase = true
vim.o.smartcase = true
vim.o.undofile = true
vim.o.backup = false
vim.o.swapfile = false
vim.o.termguicolors = true
vim.o.winborder = 'rounded'
vim.o.clipboard = 'unnamedplus'
vim.o.completeopt = 'menuone,noselect,popup'

local map = vim.keymap.set
local group = vim.api.nvim_create_augroup('user', { clear = true })

-- plugins
vim.pack.add({
    'https://github.com/folke/tokyonight.nvim',
    'https://github.com/nvim-mini/mini.statusline',
    'https://github.com/nvim-mini/mini.pick',
    'https://github.com/nvim-mini/mini.surround',
    'https://github.com/nvim-mini/mini.pairs',
    'https://github.com/nvim-mini/mini.hipatterns',
    'https://github.com/stevearc/oil.nvim',
    'https://github.com/neovim/nvim-lspconfig',
    'https://github.com/christoomey/vim-tmux-navigator',
})
vim.pack.add({ 'https://github.com/nvim-mini/mini.diff' }, { load = function() end })

require('tokyonight').setup({ transparent = true })
vim.cmd.colorscheme('tokyonight-night')

require('oil').setup()
require('mini.statusline').setup()
require('mini.pick').setup()
require('mini.pairs').setup()
require('mini.surround').setup()
require('mini.hipatterns').setup({
  highlighters = {
    hex_color = require('mini.hipatterns').gen_highlighter.hex_color(),
  },
})

-- git (mini.diff loads after the first file is drawn)
vim.api.nvim_create_autocmd({ 'BufReadPost', 'BufNewFile' }, {
    group = group,
    once = true,
    callback = function()
        vim.schedule(function()
            vim.cmd.packadd('mini.diff')
            require('mini.diff').setup({
                view = { style = 'sign', signs = { add = '▐', change = '▐', delete = '▐' } },
            })
            MiniDiff.enable(0)
        end)
    end,
})

local function preview_hunk()
    if not MiniDiff then return end
    local data = MiniDiff.get_buf_data(0)
    if not data or not data.ref_text then return end

    local line = vim.fn.line('.')
    local ref = vim.split(data.ref_text, '\n', { plain = true })

    for _, h in ipairs(data.hunks) do
        local first = math.max(h.buf_start, 1)
        local last = first + math.max(h.buf_count, 1) - 1
        if line >= first and line <= last then
            local out = {}
            for i = h.ref_start, h.ref_start + h.ref_count - 1 do
                out[#out + 1] = '-' .. ref[i]
            end
            if h.buf_count > 0 then
                local new = vim.api.nvim_buf_get_lines(0, h.buf_start - 1, h.buf_start - 1 + h.buf_count, false)
                for _, l in ipairs(new) do out[#out + 1] = '+' .. l end
            end
            vim.lsp.util.open_floating_preview(out, 'diff')
            return
        end
    end
end

-- lsp
vim.lsp.config('lua_ls', {
    settings = {
        Lua = {
            runtime = { version = 'LuaJIT' },
            workspace = { library = { vim.env.VIMRUNTIME } },
        },
    },
})
vim.lsp.enable({ 'lua_ls', 'ts_ls', 'texlab' })

vim.api.nvim_create_autocmd('LspAttach', {
    group = group,
    callback = function(ev)
        local client = vim.lsp.get_client_by_id(ev.data.client_id)
        if client and client:supports_method('textDocument/completion') then
            vim.lsp.completion.enable(true, client.id, ev.buf, { autotrigger = true })
        end
    end,
})

-- keymaps
map('n', '<leader>o', function()
    vim.cmd.update()
    if vim.bo.filetype == 'lua' or vim.bo.filetype == 'vim' then
        vim.cmd.source('%')
    end
end, { desc = 'Save and source file' })
map('n', '<leader>w', '<cmd>write<CR>', { desc = 'Write' })
map('n', '<leader>q', '<cmd>quit<CR>', { desc = 'Quit' })
map('n', '<leader>e', '<cmd>Oil<CR>', { desc = 'File explorer' })
map('n', '<leader>ff', '<cmd>Pick files<CR>', { desc = 'Find files' })
map('n', '<leader>fg', '<cmd>Pick grep_live<CR>', { desc = 'Live grep' })
map('n', '<leader>fb', '<cmd>Pick buffers<CR>', { desc = 'Find buffers' })
map('n', '<leader>fh', '<cmd>Pick help<CR>', { desc = 'Help tags' })
map('n', '<leader>gp', preview_hunk, { desc = 'Preview hunk' })
map('n', '<leader>lf', function() vim.lsp.buf.format() end, { desc = 'Format buffer' })
