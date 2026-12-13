# Domain and email migration records

Records for moving thegirlsleadershipnetwork.org off HostGator.

## Snapshot: Sunday 13 December 2026 (before any change)

- **Registrar:** GoDaddy.
- **DNS served by:** HostGator (`ns8121.hostgator.com`, `ns8122.hostgator.com`). GoDaddy only points to these.
- **Hosting server:** `gator4061.hostgator.com`, IP `192.185.16.162`.
- **Full zone:** [`hostgator-zone-2026-12-13.zone`](hostgator-zone-2026-12-13.zone).

### Mail

| Mailbox | Stored | Decision |
|---|---|---|
| admin@ | 315.43 MB | In use. Migrate. |
| sydney@ | 418.01 MB | Not in use |
| gabrielle@ | 214.04 MB | Not in use |
| asha@ | 170.95 MB | Not in use |
| sian@ | 54.73 MB | Not in use |
| georgia@ | 37.6 MB | Not in use |
| ritu@ | 37.42 MB | Not in use |
| ella@ | 1.04 MB | Not in use |
| louise@ | 85.98 KB | Not in use |
| tgln (cPanel system account) | 8.43 MB | System mailbox |

- MX: `mail.thegirlsleadershipnetwork.org` (HostGator).
- SPF: `v=spf1 a mx include:websitewelcome.com ~all`.
- DKIM: `default._domainkey` (HostGator key).
- DMARC: none.
- Forwarders: none. Default (catch-all) address: none.

Decision (Sunday 13 December 2026): only admin@ moves. The other mailboxes have not been used in about 10 years and will not be backed up or migrated.

### Other things on the same HostGator account

- Subdomains `pogr2021` and `thebarrenspinsters`, each with its own DKIM key. These look like other sites (possibly addon domains). Confirm before cancelling HostGator.

## Decisions

- **Sunday 13 December 2026, new email host:** add thegirlsleadershipnetwork.org as a secondary domain in the existing sianrinaldi.com Google Workspace (interim). admin@ will be a Google Group delivering to a mailbox in that Workspace. Old admin@ mail is kept as a downloaded backup, not imported. Review this set-up later.
