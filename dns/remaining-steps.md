# Remaining steps

DNS is hosted at Vercel (ns1/ns2.vercel-dns.com, set at GoDaddy, the registrar). Edit records in the Vercel dashboard or with the Vercel tools. Vercel hosts the website. ImprovMX forwards email.

1. Send a test email to admin@thegirlsleadershipnetwork.org and confirm it reaches hello@sianrinaldi.com.
2. After Monday 28 December 2026: download a final copy of the admin@ mailbox from HostGator.
3. Then cancel HostGator hosting (not the domain, which is at GoDaddy). Other sites on the account (checked Saturday 19 December 2026): `thebarrenspinsters.com` is live there but **not needed** (Sian, Tuesday 22 December 2026), so it can go when hosting is cancelled. Download anything wanted from it first. `pogr2021` has no domain found; check in HostGator.
4. Tighten DMARC in Vercel DNS: change TXT `_dmarc` from `v=DMARC1; p=none` to `v=DMARC1; p=quarantine` once reports show mail passing.
5. Log each change in `dns/changes.md`.
