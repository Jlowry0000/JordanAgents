# Data Classification & Handling

> **Purpose:** define data sensitivity and the handling rules for each class.
> **Owner:** security-lead · **Last reviewed:** <date>

## Classification levels
| Level | Definition | Examples |
| --- | --- | --- |
| Public | Safe to disclose | docs, marketing |
| Internal | Business data | configs, inventory |
| Confidential | Sensitive business/PII | user data, secrets |
| Restricted | Highest impact | credentials, keys, regulated data |

## Handling rules
| Level | At rest | In transit | Access | Retention | Logging |
| --- | --- | --- | --- | --- | --- |
| Public | | | | | |
| Internal | | | | | |
| Confidential | encrypt | TLS | need-to-know | <period> | redact |
| Restricted | encrypt + KMS | TLS | least privilege | <period> | never log |

## Data inventory
| Data | Class | Store | Owner | Retention |
| --- | --- | --- | --- | --- |
| | | | | |

## Privacy
<Regulatory obligations (e.g. privacy act), lawful basis, data-subject handling.>
