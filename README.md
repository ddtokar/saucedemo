### Observations

**Inconsistent punctuation in login error messages**

During login validation, I noticed that error messages use inconsistent punctuation:

- Locked-out user: the message ends with a period.
- Invalid password: the message has no trailing period.
- Empty username: the message has no trailing period.

The automated tests intentionally validate the application's current behavior and pass.

This inconsistency should be reviewed with the Product Owner or UX team to determine the expected punctuation standard. Once the requirement is clarified, the assertions can be updated accordingly.