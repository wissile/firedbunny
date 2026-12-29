# Emails people ask for

People choose emails on the site; the Worker sends them through Resend and keeps the list in Supabase. Until the settings
below are in place, no offer shows and nothing is sent.

## Switching it on (about 15 minutes)

1. **Database.** Supabase > SQL Editor > New query: paste all of `supabase/schema.sql` and run it. Safe to run again.
2. **Supabase key.** Project Settings > API Keys: create a **secret** key (`sb_secret_...`). It can read the whole database,
   so it goes only into Cloudflare, never into GitHub, a chat or an email.
3. **Resend key.** API Keys > Create, permission **Sending access**, for the firedbunny.com domain.
4. **Cloudflare.** Workers & Pages > firedbunny > Settings > Variables and Secrets:

   | Name | Type | Value |
   |---|---|---|
   | `RESEND_API_KEY` | Secret | from step 3 |
   | `SUPABASE_SECRET_KEY` | Secret | from step 2 |
   | `EMAIL_KEY` | Secret | the output of `openssl rand -base64 48`; keep a copy (changing it breaks the links in sent emails) |
   | `EMAIL_POSTAL` | Text | FluidWeb LLC's mailing address. US law (CAN-SPAM) requires one in marketing email; a PO box or registered mailbox is allowed. It is printed in every email |
   | `EMAIL_FROM` | Text | optional; default `FiredBunny <hello@firedbunny.com>`. Must be on the domain verified in Resend |
   | `EMAIL_DAILY_CAP` | Text | optional; the Resend plan's daily limit (default 100, the free plan). Raise it after upgrading |
   | `EMAIL_BATCH` | Text | optional; people handled per ten-minute run (default 25, up to 100 on Cloudflare's paid plan) |

5. Open https://firedbunny.com/api/health: `email.ready` should be `true`. Then sign up at /emails/ with your own address.

To switch it off again, delete `RESEND_API_KEY`.

## The list

Supabase > Table Editor > `email_list`: people who confirmed and have not stopped. `source` says where they signed up.
How many per place: `select source, count(*) from email_list group by 1 order by 2 desc;`

People agreed to the emails they picked. Writing to the list about something else, such as a product launch, needs its own
opt-in first.

## What goes out

| Email | When |
|---|---|
| Calendar reminders, personal dates and course lessons | one email a day, from 7 am New York time, only when something is due |
| The week ahead | Sunday from 5 pm New York time |
| A company filed its report | within a few hours of the 10-Q, 10-K, 20-F or 40-F |
| A company's full earnings report, with every chart | at once, when someone presses the button |

Three quarters of the daily limit is for these; the rest is kept for confirmations and account emails, which share the same
Resend plan. People over the limit are tried again until 11 am, then the next day.

### The earnings report and the Workers plan

The report email holds everything the lookup page shows; the PDF is the same on about 15 pages. Making one takes far more
computing than any other request (roughly 50 to 100 ms for the email with its PDF, about 10 ms for each chart picture),
and the free Workers plan allows 10 ms per request, with some slack when that happens rarely. A few reports a day may get
through on the free plan; if reports fail ("Something went wrong") or charts are missing, or before promoting the feature,
switch the account to Workers Paid (Cloudflare dashboard > Workers & Pages > Plans). Everything else fits the free plan.

The calendar ends in December 2027: extend `src/mod-x-calendar.js` before then, or reminders run out.
