# Change log

Each DNS, email or billing change, in order. Zone is served by HostGator unless stated.

| Date | Change | Checked by |
|---|---|---|
| Sunday 13 December 2026 | Added MX `@` -> `mx1.improvmx.com` (10) and `mx2.improvmx.com` (20). Deleted MX `@` -> `mail.thegirlsleadershipnetwork.org`. SPF changed to `v=spf1 a include:websitewelcome.com include:spf.improvmx.com ~all`. ImprovMX alias admin@ -> hello@sianrinaldi.com. | Zone Editor listing pasted by Sian. Awaiting ImprovMX status and test email. |
| Sunday 13 December 2026, about 7:15 pm | MX priorities corrected from 0/0 to 10 (`mx1.improvmx.com`) and 20 (`mx2.improvmx.com`). | Checked live via dns.google: MX 10/20, SPF as above. |
| Sunday 13 December 2026, evening | Test: mail to admin@thegirlsleadershipnetwork.org arrived at hello@sianrinaldi.com via ImprovMX. **Email switch confirmed working.** | Sian |
| Sunday 13 December 2026, evening | Vercel project `tgln`: added `www.thegirlsleadershipnetwork.org` (main address) and `thegirlsleadershipnetwork.org` (301 redirect to www). Both show verified. No DNS change yet, so the live site is still HostGator. | Vercel tools |
| Monday 14 December 2026, about 3:40 pm (Canberra) | GoDaddy nameservers changed from HostGator to `ns1.vercel-dns.com` / `ns2.vercel-dns.com`. **Outage:** Vercel never created a DNS zone for the domain (`zone: false`), so its nameservers refused every lookup ("lame delegation"). Website and email both down. | dns.google: REFUSED. Vercel API: `invalid_zone`. |
| Monday 14 December 2026, about 5:10 pm (Canberra) | Tried to switch on the Vercel DNS zone (zone file import, re-adding the domain with zone on). Both refused or ignored by Vercel. Decision: use GoDaddy's free DNS instead. HostGator not used. | Vercel tools |
| Monday 14 December 2026, about 4:30 pm (Canberra) | GoDaddy DNS not needed after all. Sian switched on Vercel DNS for the domain in the Vercel dashboard (Domains, then the domain). Zone now `zone: true`, nameservers verified. Added at Vercel (TTL 3600): A `@` 216.150.1.1, A `@` 216.150.16.1, CNAME `www` f3e7fdc4fd164eff.vercel-dns-016.com, MX `@` mx1.improvmx.com (10), MX `@` mx2.improvmx.com (20), TXT `@` `v=spf1 include:spf.improvmx.com ~all`, TXT `_dmarc` `v=DMARC1; p=none`. Vercel also keeps its own automatic records (CAA, ALIAS). **Outage over.** | dns.google: all 7 records answer from Vercel nameservers. Vercel: www returns 200 over HTTPS; bare domain returns 301 to https://www. Domain config: not misconfigured. Test email to admin@ arrived at hello@sianrinaldi.com (Sian, Tuesday 22 December 2026). |
| Tuesday 22 December 2026 | **Email after the move confirmed working:** test mail to admin@thegirlsleadershipnetwork.org reached hello@sianrinaldi.com through ImprovMX, with DNS at Vercel. | Sian |
