# Remaining steps

Website and email moved off HostGator on Sunday 13 December 2026 and were confirmed working on Monday 14 December 2026. Rollback window runs to **Monday 28 December 2026**.

## During the rollback window

1. **Move DNS from HostGator to GoDaddy.** HostGator still serves the zone, so this must happen before cancelling. Records to recreate at GoDaddy first:

   | Type | Name | Value | Priority |
   |---|---|---|---|
   | A | @ | 216.150.1.1 | |
   | A | @ | 216.150.16.1 | |
   | CNAME | www | f3e7fdc4fd164eff.vercel-dns-016.com | |
   | MX | @ | mx1.improvmx.com | 10 |
   | MX | @ | mx2.improvmx.com | 20 |
   | TXT | @ | v=spf1 include:spf.improvmx.com ~all | |
   | TXT | _dmarc | v=DMARC1; p=none | |

   Everything else in the HostGator zone (cPanel names, old DKIM keys, SSL checks, pogr2021 and thebarrenspinsters) is not carried across.
2. Check website (both addresses, HTTPS, redirects) and email (test message) again after the move.

## On or after Monday 28 December 2026

3. Take a final mail-only download of the old admin@ mailbox, in case anything arrived before the MX change finished spreading.
4. Cancel HostGator (hosting plan only, not the domain, which is at GoDaddy). Turn off auto-renew first and check the refund terms.
5. Once HostGator is gone, tighten DMARC to `p=quarantine` or `p=reject`, because nothing sends mail as the domain any more.
