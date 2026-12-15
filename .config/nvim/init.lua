-- options
vim.o.number = true
vim.o.relativenumber = true
vim.o.signcolumn = 'yes'
vim.o.showmode = false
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
vim.o.winborder = 'rounded'
vim.o.clipboard = 'unnamedplus'
vim.o.completeopt = 'menu,popup,noselect'

vim.g.mapleader = ' '

local map = vim.keymap.set
local group = vim.api.nvim_create_augroup('user', { clear = true })

-- plugins
vim.pack.add({
    'https://github.com/folke/tokyonight.nvim',
    'https://github.com/nvim-mini/mini.statusline',
    'https://github.com/nvim-mini/mini.pick',
    'https://github.com/stevearc/oil.nvim',
    'https://github.com/neovim/nvim-lspconfig',
    'https://github.com/christoomey/vim-tmux-navigator',
})
vim.pack.add({ 'https://github.com/nvim-mini/mini.diff' }, { load = function() end })

require('tokyonight').setup({ transparent = true })
vim.cmd.colorscheme('tokyonight-night')

require('mini.statusline').setup()
require('mini.pick').setup()
require('oil').setup()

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
    if not data then return end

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
            vim.lsp.util.open_floating_preview(out, 'diff', { border = 'single' })
            return
        end
    end
end

-- lsp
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
map('n', '<leader>o', '<cmd>update<CR><cmd>source<CR>')
map('n', '<leader>w', '<cmd>write<CR>')
map('n', '<leader>q', '<cmd>quit<CR>')
map('n', '<leader>e', '<cmd>Oil<CR>')
map('n', '<leader>f', '<cmd>Pick files<CR>')
map('n', '<leader>h', '<cmd>Pick help<CR>')
map('n', '<leader>gp', preview_hunk)
map('n', '<leader>lf', function() vim.lsp.buf.format() end)
