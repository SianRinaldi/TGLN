# Change log

Each DNS, email or billing change, in order. Zone is served by HostGator unless stated.

| Date | Change | Checked by |
|---|---|---|
| Sunday 13 December 2026 | Added MX `@` -> `mx1.improvmx.com` (10) and `mx2.improvmx.com` (20). Deleted MX `@` -> `mail.thegirlsleadershipnetwork.org`. SPF changed to `v=spf1 a include:websitewelcome.com include:spf.improvmx.com ~all`. ImprovMX alias admin@ -> hello@sianrinaldi.com. | Zone Editor listing pasted by Sian. Awaiting ImprovMX status and test email. |
| Sunday 13 December 2026, about 7:15 pm | MX priorities corrected from 0/0 to 10 (`mx1.improvmx.com`) and 20 (`mx2.improvmx.com`). | Checked live via dns.google: MX 10/20, SPF as above. |
| Sunday 13 December 2026, evening | Test: mail to admin@thegirlsleadershipnetwork.org arrived at hello@sianrinaldi.com via ImprovMX. **Email switch confirmed working.** | Sian |
| Sunday 13 December 2026, evening | Vercel project `tgln`: added `www.thegirlsleadershipnetwork.org` (main address) and `thegirlsleadershipnetwork.org` (301 redirect to www). Both show verified. No DNS change yet, so the live site is still HostGator. | Vercel tools |
| Sunday 13 December 2026, about 9:15 pm | CNAME `www` changed from `thegirlsleadershipnetwork.org` to `f3e7fdc4fd164eff.vercel-dns-016.com`. | dns.google shows the new CNAME. Vercel reports www configured by CNAME, not misconfigured, HTTP challenge accepted. Sian sees the coming-soon page. |
| Sunday 13 December 2026, about 10:30 pm | A `@` changed from `192.185.16.162` to `216.150.1.1`, and A `@` `216.150.16.1` added. | dns.google shows both. Vercel reports the bare domain configured by A records, not misconfigured. MX and `mail` unchanged. **Website and email both now off HostGator.** |
| Sunday 13 December 2026, about 11:15 pm | HTTPS failed on www (connection closed): Vercel had not issued a certificate. No CAA record blocks it. Issued certificate `cert_72SobzuBmAeUX4wBGZPeJbk3` for `thegirlsleadershipnetwork.org` and `www.thegirlsleadershipnetwork.org` (auto-renew on, expires December 2027). | Vercel tools. Awaiting browser check. |
| Monday 14 December 2026 | Browser check (Incognito): bare domain redirects to www and serves the coming-soon page over HTTPS. **Website switch confirmed.** | Sian, screenshot |
