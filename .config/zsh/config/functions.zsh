# Personal shell helpers: tool integrations and small command-line utilities.

# COLORS
# Plain escape codes: nothing to autoload at startup
typeset -g C_RED=$'\e[31m' C_GREEN=$'\e[32m' C_YELLOW=$'\e[33m' C_CYAN=$'\e[36m' C_NC=$'\e[0m'


# SSH AGENT / KEYCHAIN
# NOTE: nothing in this file calls it; call it from wherever you used it before.
_ssh_agent_lazy() {
	emulate -L zsh

	if [[ -S $SSH_AUTH_SOCK ]] && ssh-add -l &>/dev/null; then
		print -r -- "${C_GREEN}SSH agent already active${C_NC}"
		return 0
	fi

	(( $+commands[keychain] )) || {
		print -u2 -r -- "${C_RED}keychain not found${C_NC}"
		return 1
	}

	[[ -r $HOME/.keychain/${HOST}-sh ]] && source "$HOME/.keychain/${HOST}-sh"
	eval "$(keychain --eval --quiet --nogui --timeout 480 "$HOME/.ssh/id_ed25519")" &&
		print -r -- "${C_GREEN}SSH agent started${C_NC}"
}

# ZOXIDE
# Lazy-loaded on first use of `z`
z() {
	unset -f z
	eval "$(zoxide init zsh)"
	z "$@"
}
 
# FNM (NODE VERSION MANAGER)
# fnm lazy load
_fnm_lazy_load() {
	if [[ -f package.json ]]; then
		eval "$(fnm env)" 2>/dev/null || return
		add-zsh-hook -d chpwd _fnm_lazy_load
	fi
}
_fnm_lazy_load
add-zsh-hook -d chpwd _fnm_lazy_load 2>/dev/null
add-zsh-hook chpwd _fnm_lazy_load
 
# fnm manual activation
fnm-on() {
	if (( ! $+commands[fnm] )); then
		echo "${C_RED}fnm is required but not installed${C_NC}" >&2
		return 1
	fi
 
	eval "$(fnm env)" 2>/dev/null
	echo "${C_GREEN}Node activated${C_NC}"
}
