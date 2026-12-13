---@type vim.lsp.Config
return {
  before_init = function(_, config)
    local nvim_config = vim.uv.fs_realpath(vim.fn.stdpath 'config')
    if not nvim_config or not config.root_dir or vim.uv.fs_realpath(config.root_dir) ~= nvim_config then
      return
    end

    config.settings = vim.tbl_deep_extend('force', config.settings or {}, {
      Lua = {
        completion = { callSnippet = 'Replace' },
        runtime = { version = 'LuaJIT', path = { 'lua/?.lua', 'lua/?/init.lua' } },
        workspace = { checkThirdParty = false, library = { vim.env.VIMRUNTIME } },
        diagnostics = { globals = { 'vim' }, disable = { 'missing-fields' } },
      },
    })
  end,
}
