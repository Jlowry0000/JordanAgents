# OWASP ASVS Quick Map

Reference for mapping findings to OWASP ASVS 4.0 and the OWASP Top 10 (2021).

## Top 10 (2021) → common CWEs
| Risk | Typical CWEs |
| --- | --- |
| A01 Broken Access Control | CWE-22, 284, 285, 639, 352 |
| A02 Cryptographic Failures | CWE-327, 328, 330, 759 |
| A03 Injection | CWE-79, 89, 78, 94, 917 |
| A04 Insecure Design | CWE-209, 256, 501, 522 |
| A05 Security Misconfiguration | CWE-16, 611, 1004 |
| A06 Vulnerable Components | CWE-1035, 1104 |
| A07 Auth Failures | CWE-287, 384, 613, 798 |
| A08 Data Integrity Failures | CWE-345, 353, 494, 502 |
| A09 Logging Failures | CWE-117, 223, 532, 778 |
| A10 SSRF | CWE-918 |

## ASVS 4.0 chapter index
| Chapter | Topic |
| --- | --- |
| V1 | Architecture, Design and Threat Modeling |
| V2 | Authentication |
| V3 | Session Management |
| V4 | Access Control |
| V5 | Validation, Sanitization and Encoding |
| V6 | Stored Cryptography |
| V7 | Error Handling and Logging |
| V8 | Data Protection |
| V9 | Communications |
| V10 | Malicious Code |
| V11 | Business Logic |
| V12 | Files and Resources |
| V13 | API and Web Service |
| V14 | Configuration |

Use ASVS level 2 as the default target unless the project's risk profile
requires level 3.
