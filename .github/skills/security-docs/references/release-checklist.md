# Release Security Checklist

> Run before every release. Any "no" blocks the release unless a risk
> acceptance is recorded.
> **Owner:** security-lead · **Release:** <version> · **Date:** <date>

- [ ] All CI security gates pass (SAST, SCA, secrets, container).
- [ ] No open Critical/High findings (or accepted with owner + expiry).
- [ ] Authentication and authorization tests pass; no IDOR.
- [ ] No secrets in the image, bundle, or config.
- [ ] Dependencies current; no known High/Critical CVEs.
- [ ] Security-relevant changes have updated tests.
- [ ] Relevant security docs updated (threat model, architecture, risk register).
- [ ] Logging/monitoring covers new behaviour.
- [ ] Migrations are reversible and reviewed.
- [ ] `security-reviewer` verified any High/Critical fix.
- [ ] Rollback plan documented.

**Sign-off:** __________________ (security-lead)
