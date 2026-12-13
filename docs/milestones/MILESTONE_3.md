# Milestone 3 — Association Admin Authentication and Permissions

- **Status:** Not Started (Awaiting Approval)
- **Objective:** Implement secure Association Admin authentication and backend permission enforcement strictly matching the Website Admin Permission Table.
- **Scope:** Admin login/session/JWT handling, protected API middleware, granular permission checks (`One`, `Many`, `Sent by visitors`, `Navbar menu`, `Look and settings` restriction blocking `look.edit` for Association Admins).
- **Dependencies:** Milestone 2 completed and approved.

## Task Checklist

- [ ] Implement authentication & password hashing (`bcryptjs`)
- [ ] Enforce role & permission matrix on all admin routes
- [ ] Verify Association Admins cannot alter `look.edit` or add/delete navbar pages
- [ ] Verify visitor-submitted questions/enquiries cannot be edited by admins

## Deliverables & Acceptance Criteria

- Verified backend RBAC/permission enforcement tests passing for every role in the Permission Table.

## Testing Requirements

- Automated authorisation boundary tests for allowed and forbidden actions per role.

## Known Issues

- Not started.
