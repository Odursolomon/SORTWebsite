# Savannah Organisation for Research and Technology Limited (SORT Ltd)

Static site for www.sort.co.ug. Serve this directory with python -m http.server 8000 and open http://localhost:8000/ for a local review. No build is required for the company pages.

The separate Green Flame application lives under projects/greenflame and retains its own build workflow. The root green-flame.html page introduces that project. Keep faeslims.html for incoming legacy links.

Update shared navigation, footer and sitemap.xml when adding a page. The company profile is SORT-profile.pdf. Keep inquiry_type option values in contact.html in sync with the topic mapping in assets/js/main.js. The contact form uses the existing Formspree endpoint. Submitting from a preview can send a real message.

Before publication, review the proposed mission, vision, contact details and privacy text, and confirm the correct legal rights holder for LICENSE.txt. Verify the configured form delivery and redirect with a controlled test.
