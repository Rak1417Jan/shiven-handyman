export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm md:grid-cols-4">
        <div>
          <h3 className="mb-3 font-semibold">Quick Links</h3>
          <ul className="space-y-1 text-muted-foreground">
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Terms &amp; Conditions</li>
            <li>Privacy Policy</li>
            <li>Refund Policy</li>
            <li>FAQ</li>
            <li>Safety Guidelines</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Services</h3>
          <ul className="space-y-1 text-muted-foreground">
            <li>Plumbing</li>
            <li>Electrical</li>
            <li>Carpentry</li>
            <li>Painting</li>
            <li>Appliance Repair</li>
            <li>Home Cleaning</li>
            <li>Moving &amp; Shifting</li>
            <li>Pest Control</li>
            <li>Gardening</li>
            <li>Home Inspection</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Resources</h3>
          <ul className="space-y-1 text-muted-foreground">
            <li>Blogs</li>
            <li>Articles</li>
            <li>DIY Guides</li>
            <li>Case Studies</li>
            <li>Gallery</li>
            <li>Success Stories</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Connect With Us</h3>
          <ul className="space-y-1 text-muted-foreground">
            <li>Facebook</li>
            <li>Instagram</li>
            <li>YouTube</li>
            <li>Twitter</li>
            <li>LinkedIn</li>
          </ul>
        </div>
      </div>
      <div className="border-t bg-muted/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <span>Language:</span>
            <select className="rounded-md border bg-background px-2 py-1 text-xs">
              <option>English</option>
              <option>Hindi</option>
              <option>Tamil</option>
              <option>Telugu</option>
              <option>Gujarati</option>
              <option>Marathi</option>
              <option>Bengali</option>
            </select>
          </div>
          <p>© 2024 Handyman Platform. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Download App:</span>
            <span className="rounded-md bg-black px-2 py-1 text-white">Google Play</span>
            <span className="rounded-md bg-black px-2 py-1 text-white">App Store</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

