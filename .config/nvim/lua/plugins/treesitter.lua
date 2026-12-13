return {
  'nvim-treesitter/nvim-treesitter',
  branch = 'main',
  lazy = false,
  build = ':TSUpdate',

  config = function()
    local parsers = {
      'bash',
      'zsh',
      'css',
      'dockerfile',
      'gitignore',
      'html',
      'javascript',
      'jsdoc',
      'json',
      'lua',
      'markdown',
      'markdown_inline',
      'prisma',
      'python',
      'query',
      'regex',
      'sql',
      'toml',
      'tsx',
      'typescript',
      'vim',
      'vimdoc',
      'yaml',
    }
    local filetypes = {
      'html',
      'css',
      'javascript',
      'javascriptreact',
      'typescript',
      'typescriptreact',
      'dockerfile',
      'markdown',
      'prisma',
      'python',
      'sh',
      'zsh',
      'sql',
      'yaml',
      'yml',
    }

    local function start_highlighting(buf)
      if not vim.treesitter.highlighter.active[buf] then
        pcall(vim.treesitter.start, buf)
      end
    end

    vim.api.nvim_create_autocmd('FileType', {
      group = vim.api.nvim_create_augroup('UserTreesitter', { clear = true }),
      pattern = filetypes,
      callback = function(args)
        start_highlighting(args.buf)
      end,
    })

    require('nvim-treesitter').install(parsers):await(vim.schedule_wrap(function(err)
      if err then
        vim.notify('Treesitter parser installation failed: ' .. tostring(err), vim.log.levels.ERROR)
      end

      -- A file can be opened before its parser finishes installing.
      for _, buf in ipairs(vim.api.nvim_list_bufs()) do
        if vim.api.nvim_buf_is_loaded(buf) and vim.tbl_contains(filetypes, vim.bo[buf].filetype) then
          start_highlighting(buf)
        end
      end
    end))
  end,
}
