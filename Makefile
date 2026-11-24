# Secrets: plaintext .env files are gitignored; their .enc copies are committed.
# sops finds the age key through SOPS_AGE_KEY_FILE (or ~/.config/sops/age/keys.txt).
SOPS_FILES := .env .dev.vars .env.prod

.PHONY: sops-decrypt sops-encrypt
sops-decrypt: ## write .env, .dev.vars and .env.prod from their .enc copies
	@set -e; umask 077; for f in $(SOPS_FILES); do \
	  sops -d --input-type dotenv --output-type dotenv $$f.enc > $$f.tmp && mv $$f.tmp $$f && echo "decrypted $$f"; \
	done

sops-encrypt: ## re-encrypt .env, .dev.vars and .env.prod into their .enc copies
	@set -e; for f in $(SOPS_FILES); do \
	  sops -e --filename-override $$f --input-type dotenv --output-type dotenv $$f > $$f.enc && echo "encrypted $$f"; \
	done
