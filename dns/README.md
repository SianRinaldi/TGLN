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

- **Sunday 13 December 2026, email:** no new mailbox for now. admin@ will forward to hello@sianrinaldi.com. (Superseded the earlier plan to add the domain to the sianrinaldi.com Google Workspace.) Old admin@ mail is kept in the downloaded backup, not imported.
- **Sunday 13 December 2026, addon domains:** pogr2021.com and thebarrenspinsters.com can go when HostGator is cancelled. No action needed.
- **Sunday 13 December 2026, backup:** full account backup downloaded by Sian.

## Backups

- **Full cPanel account backup, Sunday 13 December 2026 (14:46 AEDT):** `backup-12.12.2026_21-46-07_tgln.tar.gz` (server time is US Central).
  - Size 2,628,607,950 bytes (about 2.6 GB). MD5 `43f758e1d4b8a840dcc58c3e5a72f386`.
  - Includes all mail, the home directory (5.2 GB, 124,683 files), DNS zones and 4 WordPress databases (`tgln_wrdp1` to `tgln_wrdp4`, 21.6 MB).
  - 15 files were not copied because of permissions: 13 old database dumps in the home directory (2021 to 2025) and 2 temporary `.htaccess` files. The live databases were dumped fresh, so nothing current is missing.
  - The file was created on the HostGator server at `/home4/tgln/`. It must be downloaded before cancellation.
  - Take a final, mail-only backup just before cancelling, to catch mail received after this date.

## Other sites on the account (confirmed by the backup)

- **pogr2021.com** and **thebarrenspinsters.com** are addon domains on this HostGator account, each with a WordPress site in its own folder and its own DNS zone. Cancelling HostGator takes these down too. Decide what happens to them before step 6.
