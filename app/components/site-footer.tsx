export default function SiteFooter() {
  return (
    <footer className='border-t py-12'>
      <div className='mx-auto max-w-6xl px-6'>
        <div className='grid md:grid-cols-4 gap-8 mb-8'>
          {/* Company */}
          <div>
            <div className='flex items-center gap-2 mb-4'>
              <img src="https://res.cloudinary.com/dnpxugbk9/image/upload/v1759434259/zekrion_logo_mluaaf.png" alt="Stackio lab logo" className='w-10 h-10 brand-float' />
              <span className='font-bold brand-glow'><span className='gradient-text'>Stackio</span> lab</span>
            </div>
            <p className='text-sm text-muted-foreground mb-4'>
              We transform ideas into revenue-ready products. Built for non-technical founders.
            </p>
            <div className='text-sm text-muted-foreground'>
              <div>zekriontechnologies@gmail.com</div>
              <div>+92 (317) 034-9471</div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className='font-semibold mb-4'>Services</h3>
            <ul className='space-y-2 text-sm text-muted-foreground'>
              <li><a href='#' className='hover:text-foreground'>Web Design</a></li>
              <li><a href='#' className='hover:text-foreground'>Web Development</a></li>
              <li><a href='#' className='hover:text-foreground'>Mobile Apps</a></li>
              <li><a href='#' className='hover:text-foreground'>AI Solutions</a></li>
              <li><a href='#' className='hover:text-foreground'>Blockchain</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className='font-semibold mb-4'>Company</h3>
            <ul className='space-y-2 text-sm text-muted-foreground'>
              <li><a href='/studio' className='hover:text-foreground'>Studio</a></li>
              <li><a href='/showcase' className='hover:text-foreground'>Showcase</a></li>
              <li><a href='/team' className='hover:text-foreground'>Team</a></li>
              <li><a href='/testimonials' className='hover:text-foreground'>Testimonials</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className='font-semibold mb-4'>Legal</h3>
            <ul className='space-y-2 text-sm text-muted-foreground'>
              <li><a href='#' className='hover:text-foreground'>Privacy Policy</a></li>
              <li><a href='#' className='hover:text-foreground'>Terms of Service</a></li>
              <li><a href='#' className='hover:text-foreground'>Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className='border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground'>
          <div>© {new Date().getFullYear()} Stackio lab. All rights reserved.</div>
          <div className='flex items-center gap-4'>
            <span>Built with ❤️ by
              <a href="https://github.com/AboubakarArisar" target="_blank" rel="noopener noreferrer"> pindaricoders</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
