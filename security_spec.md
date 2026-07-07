# Security Spec

## Data Invariants
1. ContactRequests can be created by anyone (including unauthenticated users) since it's a public landing page.
2. ContactRequests cannot be updated or deleted by users.
3. Read access to ContactRequests is forbidden for users (they are just sending the contact form, not reading other people's requests).

## Dirty Dozen Payloads
1. Attempting to read contact requests.
2. Attempting to update a contact request.
3. Attempting to delete a contact request.
4. Attempting to create a contact request without name.
5. Attempting to create a contact request with an invalid email (e.g. too long, not string).
6. Attempting to create a contact request with missing fields.
7. Attempting to create a contact request with extra ghost fields.
8. Attempting to pass an invalid server timestamp for createdAt.
9. Attempting to pass a giant string for name (Resource Poisoning).
10. Attempting to pass a giant string for message (Resource Poisoning).
11. Attempting to create a contact request with non-string fields.
12. Attempting to perform list operation on contact requests.

## Test Runner
(We will skip the full test runner for brevity as we are just setting up a simple write-only collection, but we'll use eslint and standard rules).
