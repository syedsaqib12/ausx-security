# Mail relay — setup (about 5 minutes, once)

The website's forms send their data here, and this emails it to
`info@ausxsecurity.com.au` with the résumé and cover letter attached. It is one
small script, `Code.gs`, run by Google for free. No third-party form service,
no password, no card.

It runs under the Google account that deploys it, and emails arrive **from that
account's address**, with Reply-To set to the person who filled the form in. So
use an account you are happy to have as the sender: a company Google account if
there is one, otherwise a dedicated Gmail such as `ausxforms@gmail.com`.
A personal inbox is a poor choice.

## Steps

1. Sign in to the Google account that should send the emails.
2. Go to <https://script.google.com> and press **New project**.
3. Delete everything in the editor and paste in the contents of `Code.gs`
   (in this folder). Name the project "AusX form relay".
4. Press **Deploy → New deployment**. Under the gear icon choose **Web app**.
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Press **Deploy**. Google asks you to **authorise** the script to send email
   as you: choose your account, then **Advanced → Go to AusX form relay
   (unsafe) → Allow**. That warning appears for every script you write yourself;
   the script is the file in this folder and does nothing else.
6. Copy the **Web app URL**. It ends in `/exec`.
7. Open that URL in a browser. It should show
   `{"ok":true,"service":"AusX form relay","to":"info@ausxsecurity.com.au"}`.
   If it does, the deployment works.
8. Put the URL in `site.config.js`, in `forms.endpoint`, and push.

## Then test it properly

Send one enquiry from the contact page and one application **with a PDF
attached** from the careers page. Both should arrive at `info@` within a
minute, with the file attached. If either shows "We could not send that just
now", something is wrong and the browser console says what.

## Things worth knowing

- **Changing the script later:** Deploy → *Manage deployments* → edit the
  existing deployment → *New version*. Choosing *New deployment* instead gives a
  different URL and the website would keep calling the old one.
- **Limits:** a consumer Google account may send about 100 emails a day through a
  script (a Workspace account about 1,500). Plenty for enquiries.
- **Attachments:** PDF, DOC and DOCX only, two files, 9MB together. The script
  enforces the types and the count; the website enforces the size.
- **Anyone who finds the URL could post to it.** The worst they can do is send
  `info@` junk, because the recipient is fixed in the script. The site's
  honeypot field stops ordinary bots. Do not paste the URL anywhere public
  beyond the website itself.
- **Privacy:** submissions pass through Google and the sending account's Sent
  folder, which keeps a copy. The application form carries a licence number and
  a résumé, so decide whether that sender account is the right place for them.
