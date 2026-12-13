return {
  'neovim/nvim-lspconfig',
  event = { 'BufReadPre', 'BufNewFile' },
  dependencies = {
    {
      'mason-org/mason.nvim',
      config = true,
    },
    'mason-org/mason-lspconfig.nvim',
    'WhoIsSethDaniel/mason-tool-installer.nvim',
    {
      'j-hui/fidget.nvim',
      opts = {
        notification = {
          window = {
            winblend = 0,
          },
        },
      },
    },
    'hrsh7th/cmp-nvim-lsp',
  },

  config = function()
    local highlight_method = vim.lsp.protocol.Methods.textDocument_documentHighlight
    local highlight_group = vim.api.nvim_create_augroup('user-lsp-highlight', { clear = true })
    local attach_group = vim.api.nvim_create_augroup('user-lsp-attach', { clear = true })

    vim.api.nvim_create_autocmd('LspAttach', {
      group = attach_group,
      callback = function(event)
        local map = function(keys, func, desc, mode)
          mode = mode or 'n'
          vim.keymap.set(mode, keys, func, { buffer = event.buf, desc = 'LSP: ' .. desc })
        end
        map('gd', require('telescope.builtin').lsp_definitions, '[G]oto [D]efinition')
        map('gr', require('telescope.builtin').lsp_references, '[G]oto [R]eferences')
        map('gI', require('telescope.builtin').lsp_implementations, '[G]oto [I]mplementation')
        map('<leader>D', require('telescope.builtin').lsp_type_definitions, 'Type [D]efinition')
        map('<leader>ls', require('telescope.builtin').lsp_document_symbols, 'Document [S]ymbols')
        map('<leader>ws', require('telescope.builtin').lsp_dynamic_workspace_symbols, '[W]orkspace [S]ymbols')
        map('<leader>rn', vim.lsp.buf.rename, '[R]e[n]ame')
        map('K', vim.lsp.buf.hover, 'Hover')
        map('<leader>ca', vim.lsp.buf.code_action, '[C]ode [A]ction', { 'n', 'x' })
        map('gD', vim.lsp.buf.declaration, '[G]oto [D]eclaration')

        local client = vim.lsp.get_client_by_id(event.data.client_id)

        -- Conform handles formatting.
        if client then
          client.server_capabilities.documentFormattingProvider = false
          client.server_capabilities.documentRangeFormattingProvider = false
        end

        -- Document highlight
        if client and client:supports_method(highlight_method, event.buf) then
          vim.api.nvim_clear_autocmds { group = highlight_group, buffer = event.buf }
          vim.api.nvim_create_autocmd({ 'CursorHold', 'CursorHoldI' }, {
            buffer = event.buf,
            group = highlight_group,
            callback = vim.lsp.buf.document_highlight,
          })
          vim.api.nvim_create_autocmd({ 'CursorMoved', 'CursorMovedI' }, {
            buffer = event.buf,
            group = highlight_group,
            callback = vim.lsp.buf.clear_references,
          })
        end

        -- Inlay hints toggle
        if client and client:supports_method(vim.lsp.protocol.Methods.textDocument_inlayHint, event.buf) then
          map('<leader>th', function()
            local filter = { bufnr = event.buf }
            vim.lsp.inlay_hint.enable(not vim.lsp.inlay_hint.is_enabled(filter), filter)
          end, '[T]oggle Inlay [H]ints')
        end
      end,
    })

    vim.api.nvim_create_autocmd('LspDetach', {
      group = attach_group,
      callback = function(event)
        for _, client in ipairs(vim.lsp.get_clients { bufnr = event.buf, method = highlight_method }) do
          -- Neovim fires LspDetach before removing this client from the buffer.
          if client.id ~= event.data.client_id then
            return
          end
        end

        vim.api.nvim_clear_autocmds { group = highlight_group, buffer = event.buf }
        vim.lsp.util.buf_clear_references(event.buf)
      end,
    })

    if vim.fn.exists ':LspInfo' == 0 then
      vim.api.nvim_create_user_command('LspInfo', 'checkhealth vim.lsp', { desc = 'LSP health' })
    end

    -- Setup mason + mason-lspconfig
    require('mason-lspconfig').setup {
      ensure_installed = {
        'emmet_language_server',
        'html',
        'cssls',
        'ts_ls',
        'tailwindcss',
        'ty',
        'dockerls',
        'sqlls',
        'jsonls',
        'yamlls',
        'lua_ls',
        'prismals',
        'texlab',
      },
    }

    require('mason-tool-installer').setup {
      ensure_installed = {
        'stylua',
        'oxfmt',
        'oxlint',
        'hadolint',
        'ruff',
        'shfmt',
        'sqruff',
        'tex-fmt',
      },
    }

    vim.lsp.enable 'emmet_language_server'
  end,
}
