# Photo cost planning (illustrative, not live quote)
Assume 10 posts/active user/month, 2 photos/post, 350 KB combined variants, no deletions, ₹90/USD planning FX. 7 MB/user/month. R2 assumed standard rates $0.015/GB-month, $4.50/million Class A, $0.36/million Class B, free 10 GB/1M A/10M B, internet egress free; verify current pricing before deployment. End-month storage proxy, actual time-weighted billing and operation rounding differ. 3 writes/photo (temporary + 2 variants), 300 uncached reads/user/month; deletes and other operations may differ.
| MAU | New GB/month | Month 12 GB | Month 12 storage ₹ | Photo infrastructure budget ₹/month | Total infra budget ₹/month |
|---:|---:|---:|---:|---:|---:|
| 1,000 | 7 | 84 | 100 | 100–1,000 | 1,100–9,000 |
| 10,000 | 70 | 840 | 1,121 | 1,200–3,500 | 6,200–18,500 |
| 50,000 | 350 | 4,200 | 5,657 | 6,000–12,000 | 21,000–57,000 |
| 100,000 | 700 | 8,400 | 11,327 | 12,000–25,000 | 42,000–115,000 |
Formula storage INR = max(0, MAU*posts*photos*KB/1e6*months-10)*.015*90. Add operation charges, processing compute, temporary storage, private delivery, monitoring and backups. Budgets exclude SMS, taxes, human moderation/support, developer cost; not load-tested. SMS depends on signups/recovery/risk, not MAU alone. Track actual bytes/photo, upload rate, cache misses, worker CPU and deletion rate. Alert on budget thresholds; no video in MVP.
