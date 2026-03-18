# Internal-Only Deployment Guide

This fork is permanently configured for confidential internal networks.
It blocks outbound HTTP(S) access to public endpoints and only permits intranet addresses such as:

- `localhost` / `127.0.0.1` / `::1`
- RFC1918 private IPv4 ranges such as `10.x.x.x`, `172.16.x.x-172.31.x.x`, `192.168.x.x`
- internal hostnames such as `inference`, `model-gateway.internal`, `corp-llm.local`

## 1. Endpoint configuration

This build no longer uses an external/public mode switch.
You configure internal addresses directly in the plugin settings or config files.

Example `config.json`:

```json
{
  "allowAnonymousTelemetry": false,
  "models": [
    {
      "title": "Internal Chat Model",
      "provider": "openai",
      "model": "gpt-4o-mini",
      "apiKey": "internal-token",
      "apiBase": "http://10.0.0.30:8000/v1/"
    }
  ],
  "tabAutocompleteModel": {
    "title": "Internal Autocomplete Model",
    "provider": "openai",
    "model": "qwen2.5-coder-7b-instruct",
    "apiKey": "internal-token",
    "apiBase": "http://10.0.0.30:8000/v1/"
  }
}
```

## 2. Supported provider

This build only allows the `openai` provider, and it is intended exclusively for an internally deployed OpenAI-compatible gateway or model service.

## 3. Recommended private deployment topology

1. `continue-control-plane`
   - internal API for assistants, config distribution, user metadata, and policy
   - deploy behind the company reverse proxy or ingress
2. `continue-model-gateway`
   - internal OpenAI-compatible `/v1/*` endpoint
   - forwards only to approved internal backends such as vLLM, TGI, or llama.cpp
3. `continue-frontend`
   - optional internal UI for administrator and user operations
4. Internal data services
   - PostgreSQL for metadata
   - internal secret manager for model credentials and service tokens

## 4. IDE and CLI usage

- VS Code: set `continue.remoteConfigServerUrl` to your internal control-plane URL.
- CLI: point `CONTINUE_API_BASE` at your internal control-plane URL if you use CLI token auth.
- Browser/device sign-in through third-party identity providers is disabled.

## 5. Enforced restrictions in this fork

- no public telemetry
- no public error reporting
- no browser login through external identity services
- no non-OpenAI model providers
- no outbound access to public HTTP(S) endpoints

