# Remaining steps

DNS is hosted at Vercel (ns1/ns2.vercel-dns.com, set at GoDaddy, the registrar). Edit records in the Vercel dashboard or with the Vercel tools. Vercel hosts the website. ImprovMX forwards email.

1. Send a test email to admin@thegirlsleadershipnetwork.org and confirm it reaches hello@sianrinaldi.com.
2. After Monday 28 December 2026: download a final copy of the admin@ mailbox from HostGator.
3. Then cancel HostGator hosting (not the domain, which is at GoDaddy). **Blocker found Saturday 19 December 2026:** the same HostGator account hosts `thebarrenspinsters.com` (live, HostGator nameservers, same server 192.185.16.162) and an addon site called `pogr2021` (domain not found). Decide what happens to those before cancelling.
4. Tighten DMARC in Vercel DNS: change TXT `_dmarc` from `v=DMARC1; p=none` to `v=DMARC1; p=quarantine` once reports show mail passing.
5. Log each change in `dns/changes.md`.
