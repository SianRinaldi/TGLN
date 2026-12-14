# Remaining steps

DNS is hosted at GoDaddy (default nameservers). Vercel hosts the website. ImprovMX forwards email.

1. After Monday 28 December 2026: download a final copy of the admin@ mailbox from HostGator.
2. Then cancel HostGator hosting (not the domain, which is at GoDaddy). Check nothing still points to HostGator first.
3. Tighten DMARC at GoDaddy: change TXT `_dmarc` from `v=DMARC1; p=none` to `v=DMARC1; p=quarantine` once reports show mail passing.
4. Log each change in `dns/changes.md`.
