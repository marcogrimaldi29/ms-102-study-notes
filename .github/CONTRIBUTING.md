# Contributing to MS-102 Study Notes

Thanks for helping keep these notes accurate. They cover **Microsoft Exam MS-102: Microsoft 365 Administrator**, and Microsoft 365 changes fast: products get renamed, settings move between admin centers, and features change licence plans. Reports from people studying with the notes are the best way to catch that.

> [!IMPORTANT]
> **This repo accepts issues, not pull requests.** Pull requests are turned off for visitors: I write every change myself and check it against the official documentation, so the notes keep one voice and stay consistent from page to page. If you know exactly how something should read, put your proposed wording in the issue. It's just as useful.

---

## Contents

- [Ways to Help](#-ways-to-help)
- [Before You Open an Issue](#-before-you-open-an-issue)
- [Opening an Issue](#-opening-an-issue)
- [Out of Scope](#-out-of-scope)
- [What Happens Next](#-what-happens-next)
- [Code of Conduct](#-code-of-conduct)
- [Security](#-security)

## 🙌 Ways to Help

Every report fits one of the six types in the issue template:

| Type | What it covers | For example |
| --- | --- | --- |
| **Content error** | Text, a table, a callout, a diagram or a code sample is wrong | A PowerShell sample uses a parameter the cmdlet doesn't have, or a table puts a Defender for Office 365 feature in the wrong plan |
| **Outdated content** | Microsoft 365, a product name or the exam has changed since the page was written | An Entra, Defender XDR or Purview feature was renamed or moved, or a row in the AB-650 comparison table no longer matches its study guide |
| **Exam coverage** | The notes don't match the official study guide | The study guide shows a revision after April 28, 2026, or it lists a skill the notes don't cover |
| **Site bug** | Navigation, the theme switcher, diagrams, a broken link or accessibility | A Mermaid diagram doesn't redraw in dark mode, a link returns 404, or a control can't be reached with the keyboard |
| **Device issue** | Something looks wrong or doesn't work on a specific device, browser or screen size | A table overflows on a phone in portrait, or the menu won't close on a tablet |
| **Suggestion** | Something could be clearer or easier to study | A topic that would read better as a comparison table, a diagram, or another exam caveat |

## 🔎 Before You Open an Issue

- **Search the existing issues**, [open and closed](https://github.com/marcogrimaldi29/ms-102-study-notes/issues?q=is%3Aissue). If yours is already there, add a 👍 reaction or a comment with anything new rather than opening a duplicate.
- **Check the date.** The notes are written against the **skills measured as of April 28, 2026**. MS-102 retired on November 30, 2026, so that should be the last revision, but if the "Skills measured as of" heading in the [study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ms-102) shows a newer date, say so in the issue. It tells me which revision to compare against.
- **Check the current docs.** A quick look at the [Microsoft 365 documentation](https://learn.microsoft.com/en-us/microsoft-365/) usually confirms whether something has changed, and gives you the link the issue asks for.
- **One problem per issue.** Separate issues are easier to track, fix and close. Several typos on the same page can go in one issue.
- **For a site bug, hard-refresh first** (Ctrl+F5, or Cmd+Shift+R on a Mac) in case your browser is showing an older copy of the page.

## 📝 Opening an Issue

1. Open a new issue with the [🐞 Report an Issue](https://github.com/marcogrimaldi29/ms-102-study-notes/issues/new?template=ISSUE_TEMPLATE.md) template.
2. Give it a title that names the page and the problem, for example *"Domain 3: Safe Attachments actions list an old option"* rather than *"Mistake on page"*.
3. Fill in the template's sections. Leave out any that don't apply.

> [!TIP]
> To link straight to a section, click it in **On this page** (shown beside the notes on wider screens), then copy the address from your browser.

### What Makes a Report Easy to Fix

- **A link to the exact section**, not just the page
- **The text as the notes have it**, quoted, so it can be found even if the page has moved on
- **An official source** for any content change. Microsoft Learn is best. A report without one may take longer, because every change has to be checked against the documentation before it goes in
- **For bugs and device issues:** the steps to reproduce it, what you expected and what happened instead, the device, operating system and browser, and a screenshot if it shows the problem
- **For an accessibility barrier:** any assistive technology you use, too. The [accessibility statement](https://github.com/marcogrimaldi29/ms-102-study-notes/blob/main/.github/ACCESSIBILITY.md) lists what helps most
- **Your proposed wording**, if you have it. With pull requests turned off, this is the closest thing to suggesting an edit directly

## 🚫 Out of Scope

To keep the notes accurate and the issue tracker useful, please don't open issues for:

- **Live exam content.** Questions, answers or topics remembered from a real exam break [Microsoft's exam security policy](https://learn.microsoft.com/en-us/credentials/support/exam-and-assessment-lab-security-policies). Issues or comments that include them will be closed and the content removed.
- **Exam booking, scores, retakes or your certification.** [Microsoft Credentials support](https://learn.microsoft.com/en-us/credentials/support/help) can help with those, including questions about the MS-102 retirement.
- **Help with your own tenant.** For troubleshooting your own Microsoft 365 tenant, licences or policies, ask on [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/) or open a support request from the Microsoft 365 admin center.
- **Anything private.** Issues are public, so leave out tenant IDs, domain names, user names, email addresses and customer details, including in screenshots of an admin center.
- **Unofficial sources.** Practice-test sites, exam dump sites and AI chat answers aren't accepted as the source for a content change.
- **Promotion.** Links to courses, products or services, affiliate links and paid placements won't be added.
- **Security vulnerabilities.** Please [report these privately](https://github.com/marcogrimaldi29/ms-102-study-notes/security/advisories/new), as described in the [security policy](https://github.com/marcogrimaldi29/ms-102-study-notes/blob/main/.github/SECURITY.md), not in a public issue.

## 🔄 What Happens Next

- I maintain the notes on my own, in my spare time, so replies are best effort and there's no fixed response time.
- I check each report against the official documentation. If something needs clarifying, I'll ask on the issue, so keep an eye on your GitHub notifications.
- When a fix goes in, the issue is closed with a note or a link to the change. The live site updates shortly after.
- If nothing changes, the issue is closed with the reason, such as out of scope, can't be verified, or working as intended.
- An issue waiting on a reply may be closed after a while. Comment with the missing details and it can be reopened.

## 🤝 Code of Conduct

By opening, commenting on or reacting to issues here, you agree to follow the [Code of Conduct](https://github.com/marcogrimaldi29/ms-102-study-notes/blob/main/.github/CODE_OF_CONDUCT.md). Comments that are abusive, spam or share live exam content may be hidden, edited or locked.

## 🔒 Security

Found a security problem with the site or this repo? Please don't report it in a public issue. Use [Report a vulnerability](https://github.com/marcogrimaldi29/ms-102-study-notes/security/advisories/new) instead, so only you and I can see it. The [security policy](https://github.com/marcogrimaldi29/ms-102-study-notes/blob/main/.github/SECURITY.md) has the details.

---

If the notes helped you, the README's [💚 Support](https://github.com/marcogrimaldi29/ms-102-study-notes#-support) section has a couple of ways to show it. Thanks for helping make them better for everyone studying Microsoft 365 administration.
